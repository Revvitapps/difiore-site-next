"use client";

/** Photo picker for the editor sidebar: choose one of the site's photos or upload a new one. */

import { useEffect, useRef, useState } from "react";

type Props = { value: string; onChange: (value: string) => void; readOnly?: boolean };

let libraryCache: Promise<{ uploads: string[]; photos: string[] }> | null = null;
function loadLibrary() {
  libraryCache ??= fetch("/api/site-editor/library")
    .then((response) => response.json())
    .catch(() => ({ uploads: [], photos: [] }));
  return libraryCache;
}

export function ImageField({ value, onChange, readOnly }: Props) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [library, setLibrary] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    void loadLibrary().then(({ uploads, photos }) => setLibrary([...(uploads ?? []), ...(photos ?? [])]));
  }, [open]);

  async function upload(file: File) {
    setStatus("Uploading…");
    const body = new FormData();
    body.append("file", file);
    const response = await fetch("/api/site-editor/upload", { method: "POST", body });
    const result = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
    if (result.url) {
      libraryCache = null;
      onChange(result.url);
      setStatus(null);
      setOpen(false);
    } else {
      setStatus(result.error ?? "Upload failed. Try again.");
    }
  }

  return (
    <div className="se-image">
      <div className="se-image-current">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {value ? <img src={value} alt="" /> : <span>No photo</span>}
      </div>
      {readOnly ? null : (
        <div className="se-image-actions">
          <button type="button" onClick={() => setOpen((v) => !v)}>
            {open ? "Close photos" : "Choose photo"}
          </button>
          <button type="button" onClick={() => input.current?.click()}>
            Upload
          </button>
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void upload(file);
              event.target.value = "";
            }}
          />
        </div>
      )}
      {status ? <p className="se-image-status">{status}</p> : null}
      {open ? (
        <div className="se-image-grid">
          {library.map((src) => (
            <button key={src} type="button" aria-pressed={src === value} onClick={() => { onChange(src); setOpen(false); }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
