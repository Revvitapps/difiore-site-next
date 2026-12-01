import { editorSettings } from "./settings";

/** Sends the sign-in link through Resend (RESEND_API_KEY, already used by the contact form). */
export async function sendSignInEmail(to: string, link: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  const site = editorSettings.siteName;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: editorSettings.fromEmail,
      to: [to],
      subject: `Your ${site} website sign-in link`,
      text: `Open this link to edit the ${site} website. It expires in 20 minutes.\n\n${link}\n\nIf you didn't ask for this, you can ignore this email.`,
      html: `<p>Open this link to edit the ${site} website. It expires in 20 minutes.</p>
<p><a href="${link}" style="display:inline-block;padding:12px 20px;background:#f59e0b;color:#111;border-radius:6px;font-weight:600;text-decoration:none">Edit my website</a></p>
<p style="color:#666;font-size:13px">If you didn't ask for this, you can ignore this email.</p>`,
    }),
  });
  if (!response.ok) throw new Error(`Resend returned ${response.status}: ${await response.text()}`);
}
