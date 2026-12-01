import type { Metadata } from "next";
import Editor from "./Editor";
import { SignIn } from "@/site-editor/components/SignIn";
import { authConfigured, currentEditor } from "@/site-editor/auth";
import { editorSettings } from "@/site-editor/settings";
import { loadPage, storageMode } from "@/site-editor/store";
import { homeDefault } from "@/lib/editor/home-default";
import "@/site-editor/editor.css";

export const metadata: Metadata = {
  title: "Edit your website",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ link?: string }> };

export default async function EditPage({ searchParams }: Props) {
  const editor = await currentEditor();
  if (!editor) {
    const { link } = await searchParams;
    return <SignIn siteName={editorSettings.siteName} expired={link === "expired"} configured={authConfigured()} />;
  }
  const page = "home";
  const { label, path } = editorSettings.pages[page];
  const data = await loadPage(page, homeDefault);
  return (
    <Editor
      data={data}
      page={page}
      pageLabel={label}
      pagePath={path}
      siteName={editorSettings.siteName}
      editor={editor}
      storage={storageMode()}
    />
  );
}
