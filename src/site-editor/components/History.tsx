"use client";

import { useEffect, useState } from "react";
import type { Version } from "../store";

type Props = { page: string; onClose: () => void };

const when = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

/** Every publish, newest first, with a one-click restore. Restoring publishes the old copy again. */
export function History({ page, onClose }: Props) {
  const [versions, setVersions] = useState<Version[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/site-editor/versions?page=${page}`)
      .then((response) => response.json())
      .then((result: { versions?: Version[]; error?: string }) => {
        if (result.error) setError(result.error);
        setVersions(result.versions ?? []);
      })
      .catch(() => setError("Couldn't load the history."));
  }, [page]);

  async function restore(version: Version) {
    if (!window.confirm(`Put the ${when(version.publishedAt)} version back on the live site?`)) return;
    setBusy(version.id);
    const response = await fetch(`/api/site-editor/restore?page=${page}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: version.id }),
    });
    const result = (await response.json().catch(() => ({}))) as { error?: string };
    if (response.ok) window.location.reload();
    else {
      setBusy(null);
      setError(result.error ?? "Restore failed. Try again.");
    }
  }

  return (
    <aside className="se-history" role="dialog" aria-label="Version history">
      <header>
        <h2>History</h2>
        <button type="button" onClick={onClose}>Close</button>
      </header>
      <p className="se-history-hint">Every publish is kept. Restore puts an older version back on the live site.</p>
      {error ? <p className="se-note">{error}</p> : null}
      {versions === null ? <p>Loading…</p> : null}
      {versions?.length === 0 ? <p>Nothing published yet. The site is showing its original page.</p> : null}
      <ol>
        {versions?.map((version, index) => (
          <li key={version.id}>
            <div>
              <strong>{when(version.publishedAt)}</strong>
              {index === 0 ? <span className="se-live">Live</span> : null}
              <small>
                {version.publishedBy}
                {version.restoredFrom ? ` · restored from ${when(new Date(Number(version.restoredFrom)).toISOString())}` : ""}
              </small>
            </div>
            {index === 0 ? null : (
              <button type="button" disabled={busy !== null} onClick={() => restore(version)}>
                {busy === version.id ? "Restoring…" : "Restore"}
              </button>
            )}
          </li>
        ))}
      </ol>
    </aside>
  );
}
