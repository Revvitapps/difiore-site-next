import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import type { Data } from "@puckeditor/core";
import {
  authConfigured,
  createSignInToken,
  currentEditor,
  endSession,
  isAllowedEmail,
  readSignInToken,
  startSession,
} from "./auth";
import { sendSignInEmail } from "./email";
import { editorSettings } from "./settings";
import library from "./library.json";
import { listUploads, listVersions, restoreVersion, savePage, saveUpload, storageMode } from "./store";

/**
 * Every editor API call goes through here: /api/site-editor/<action>.
 * Mounted by src/app/api/site-editor/[action]/route.ts.
 */

const json = (body: unknown, status = 200) => NextResponse.json(body, { status });
const MAX_UPLOAD = 4 * 1024 * 1024; // Vercel functions accept bodies up to 4.5 MB.

function pageFrom(url: URL): string | null {
  const page = url.searchParams.get("page") ?? "home";
  return page in editorSettings.pages ? page : null;
}

async function requireEditor() {
  const email = await currentEditor();
  return email ? { email } : { error: json({ error: "Your editing session has ended. Sign in again." }, 401) };
}

export async function handleGet(request: Request, action: string) {
  const url = new URL(request.url);

  if (action === "verify") {
    const email = readSignInToken(url.searchParams.get("token") ?? undefined);
    if (!email) return NextResponse.redirect(new URL("/edit?link=expired", url.origin));
    await startSession(email);
    return NextResponse.redirect(new URL("/edit", url.origin));
  }

  if (action === "versions") {
    const auth = await requireEditor();
    if ("error" in auth) return auth.error;
    const page = pageFrom(url);
    if (!page) return json({ error: "Unknown page." }, 404);
    return json({ versions: (await listVersions(page)).slice(0, 100) });
  }

  if (action === "library") {
    const auth = await requireEditor();
    if ("error" in auth) return auth.error;
    const uploads = await listUploads().catch(() => [] as string[]);
    return json({ uploads, photos: library });
  }

  return json({ error: "Not found." }, 404);
}

export async function handlePost(request: Request, action: string) {
  const url = new URL(request.url);

  if (action === "login") {
    if (!authConfigured()) return json({ error: "Editing isn't switched on for this site yet." }, 503);
    const { email } = (await request.json().catch(() => ({}))) as { email?: string };
    const clean = String(email ?? "").trim().toLowerCase();
    // Same answer either way, so the form can't be used to discover who has access.
    if (clean && isAllowedEmail(clean)) {
      const link = new URL("/api/site-editor/verify", url.origin);
      link.searchParams.set("token", createSignInToken(clean));
      try {
        await sendSignInEmail(clean, link.toString());
      } catch (error) {
        console.error("[site-editor] sign-in email failed", error);
        return json({ error: "We couldn't send the email. Try again in a minute." }, 502);
      }
    }
    return json({ ok: true });
  }

  if (action === "logout") {
    await endSession();
    return json({ ok: true });
  }

  const auth = await requireEditor();
  if ("error" in auth) return auth.error;
  if (storageMode() === "none") {
    return json({ error: "Publishing isn't switched on yet: connect a Blob store to this Vercel project." }, 503);
  }

  if (action === "publish" || action === "restore") {
    const page = pageFrom(url);
    if (!page) return json({ error: "Unknown page." }, 404);
    let version;
    if (action === "publish") {
      const data = (await request.json().catch(() => null)) as Data | null;
      if (!data || !Array.isArray(data.content)) return json({ error: "That page data looks broken." }, 400);
      version = await savePage(page, data, auth.email);
    } else {
      const { id } = (await request.json().catch(() => ({}))) as { id?: string };
      if (!id) return json({ error: "Pick a version to restore." }, 400);
      version = await restoreVersion(page, id, auth.email);
    }
    revalidatePath(editorSettings.pages[page].path);
    return json({ ok: true, version });
  }

  if (action === "upload") {
    const file = (await request.formData()).get("file");
    if (!(file instanceof File) || !/^image\/(jpeg|png|webp)$/.test(file.type)) {
      return json({ error: "Choose a JPG, PNG or WebP photo." }, 400);
    }
    if (file.size > MAX_UPLOAD) return json({ error: "That photo is over 4 MB. Try a smaller copy." }, 413);
    return json({ url: await saveUpload(file) });
  }

  return json({ error: "Not found." }, 404);
}
