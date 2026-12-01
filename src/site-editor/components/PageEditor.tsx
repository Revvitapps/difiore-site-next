"use client";

import { Puck, type Config, type Data } from "@puckeditor/core";
import "@puckeditor/core/puck.css";
import { useState } from "react";
import { History } from "./History";

type Props = {
  config: Config;
  data: Data;
  page: string;
  pageLabel: string;
  pagePath: string;
  siteName: string;
  editor: string;
  storage: "blob" | "local" | "none";
};

type Toast = { tone: "ok" | "error"; text: string } | null;

export function PageEditor({ config, data, page, pageLabel, pagePath, siteName, editor, storage }: Props) {
  const [toast, setToast] = useState<Toast>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  function flash(next: Toast, ms = 6000) {
    setToast(next);
    if (next) window.setTimeout(() => setToast(null), ms);
  }

  async function publish(next: Data) {
    setToast({ tone: "ok", text: "Publishing…" });
    const response = await fetch(`/api/site-editor/publish?page=${page}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(next),
    });
    const result = (await response.json().catch(() => ({}))) as { error?: string };
    flash(
      response.ok
        ? { tone: "ok", text: "Published. Your changes are live." }
        : { tone: "error", text: result.error ?? "Publishing failed. Try again." }
    );
  }

  async function signOut() {
    await fetch("/api/site-editor/logout", { method: "POST" });
    window.location.href = pagePath;
  }

  return (
    <div className="se-editor">
      {storage === "none" ? (
        <p className="se-banner">Preview only: publishing needs a Blob store connected to this Vercel project.</p>
      ) : null}
      <Puck
        config={config}
        data={data}
        onPublish={publish}
        headerTitle={`${siteName}: ${pageLabel}`}
        height="100%"
        viewports={[
          { width: 390, height: "auto", icon: "Smartphone", label: "Phone" },
          { width: 820, height: "auto", icon: "Tablet", label: "Tablet" },
          { width: 1360, height: "auto", icon: "Monitor", label: "Desktop" },
        ]}
        overrides={{
          headerActions: ({ children }) => (
            <>
              <span className="se-who" title="Signed in">{editor}</span>
              <button className="se-link" type="button" onClick={() => setHistoryOpen(true)}>
                History
              </button>
              <a className="se-link" href={pagePath} target="_blank" rel="noreferrer">
                View site
              </a>
              <button className="se-link" type="button" onClick={signOut}>
                Sign out
              </button>
              {children}
            </>
          ),
        }}
      />
      {historyOpen ? <History page={page} onClose={() => setHistoryOpen(false)} /> : null}
      {toast ? (
        <div className={`se-toast ${toast.tone}`} role="status">
          {toast.text}
        </div>
      ) : null}
    </div>
  );
}
