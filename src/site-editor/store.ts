import { promises as fs } from "node:fs";
import path from "node:path";
import { list, put } from "@vercel/blob";
import type { Data } from "@puckeditor/core";

/**
 * Published pages are versioned JSON files. With a Vercel Blob store connected
 * (BLOB_READ_WRITE_TOKEN) each publish writes a new file and nothing is ever overwritten,
 * so the list of files is the change log: when, who, and a copy to restore.
 * Without a store, local dev writes to ./.content and a deployment stays read-only.
 */

export type Version = {
  id: string;
  url: string;
  publishedAt: string;
  publishedBy: string;
  /** Set when this version was made by restoring an older one. */
  restoredFrom?: string;
};

type Stored = { data: Data; publishedAt: string; publishedBy: string; restoredFrom?: string };

const ROOT = "site-editor";
const localDir = path.join(process.cwd(), ".content");

export function storageMode(): "blob" | "local" | "none" {
  if (process.env.BLOB_READ_WRITE_TOKEN) return "blob";
  return process.env.VERCEL ? "none" : "local";
}

const pagePrefix = (page: string) => `${ROOT}/pages/${page}/`;

// File names carry the metadata so the history list needs no extra reads:
// <ms>__<editor email, base64url>[__r<restored version id>].json
function fileName(publishedBy: string, restoredFrom?: string) {
  const who = Buffer.from(publishedBy).toString("base64url");
  return `${Date.now()}__${who}${restoredFrom ? `__r${restoredFrom}` : ""}.json`;
}

function parseName(name: string, url: string): Version | null {
  const match = /^(\d+)__([A-Za-z0-9_-]+?)(?:__r(\d+))?\.json$/.exec(name);
  if (!match) return null;
  return {
    id: match[1],
    url,
    publishedAt: new Date(Number(match[1])).toISOString(),
    publishedBy: Buffer.from(match[2], "base64url").toString(),
    restoredFrom: match[3],
  };
}

export async function listVersions(page: string): Promise<Version[]> {
  const mode = storageMode();
  let versions: (Version | null)[] = [];
  if (mode === "blob") {
    const found: { pathname: string; url: string }[] = [];
    let cursor: string | undefined;
    do {
      const result = await list({ prefix: pagePrefix(page), limit: 1000, cursor });
      found.push(...result.blobs);
      cursor = result.hasMore ? result.cursor : undefined;
    } while (cursor);
    versions = found.map((blob) => parseName(blob.pathname.split("/").pop() ?? "", blob.url));
  } else if (mode === "local") {
    const dir = path.join(localDir, page);
    const files = await fs.readdir(dir).catch(() => [] as string[]);
    versions = files.map((file) => parseName(file, path.join(dir, file)));
  }
  return versions.filter((v): v is Version => v !== null).sort((a, b) => Number(b.id) - Number(a.id));
}

async function readStored(version: Version): Promise<Stored> {
  if (storageMode() === "blob") {
    const response = await fetch(version.url, { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not read ${version.url}`);
    return (await response.json()) as Stored;
  }
  return JSON.parse(await fs.readFile(version.url, "utf8")) as Stored;
}

/** The latest published page, or the built-in page when nothing has been published. */
export async function loadPage(page: string, fallback: Data): Promise<Data> {
  try {
    const [latest] = await listVersions(page);
    return latest ? (await readStored(latest)).data : fallback;
  } catch (error) {
    console.error("[site-editor] published content unavailable, showing the built-in page", error);
    return fallback;
  }
}

export async function savePage(page: string, data: Data, publishedBy: string, restoredFrom?: string): Promise<Version> {
  const name = fileName(publishedBy, restoredFrom);
  const stored: Stored = { data, publishedAt: new Date().toISOString(), publishedBy, restoredFrom };
  const body = JSON.stringify(stored);
  const mode = storageMode();
  if (mode === "blob") {
    const blob = await put(pagePrefix(page) + name, body, {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
    });
    return parseName(name, blob.url)!;
  }
  if (mode === "local") {
    const dir = path.join(localDir, page);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), body);
    return parseName(name, path.join(dir, name))!;
  }
  throw new Error("No storage connected");
}

/** Restoring never deletes anything: the old version is published again as a new one. */
export async function restoreVersion(page: string, id: string, publishedBy: string): Promise<Version> {
  const version = (await listVersions(page)).find((v) => v.id === id);
  if (!version) throw new Error("That version no longer exists.");
  const { data } = await readStored(version);
  return savePage(page, data, publishedBy, id);
}

/** Photos uploaded through the editor, newest first. */
export async function listUploads(): Promise<string[]> {
  if (storageMode() !== "blob") return [];
  const { blobs } = await list({ prefix: `${ROOT}/uploads/`, limit: 500 });
  return blobs
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
    .map((blob) => blob.url);
}

export async function saveUpload(file: File): Promise<string> {
  const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  const mode = storageMode();
  if (mode === "blob") {
    const blob = await put(`${ROOT}/uploads/${safe}`, file, { access: "public", addRandomSuffix: true });
    return blob.url;
  }
  if (mode === "local") {
    const dir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(dir, { recursive: true });
    const name = `${Date.now()}-${safe}`;
    await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
    return `/uploads/${name}`;
  }
  throw new Error("No storage connected");
}
