import { NextResponse, type NextRequest } from "next/server";

// Step 2 of the Decap CMS GitHub login: trade the code for a token and hand it to the
// editor window with the postMessage handshake Decap expects.
function reply(status: "success" | "error", content: object) {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html><html><body><script>
(function () {
  var message = ${JSON.stringify(message)};
  function receive(e) {
    if (e.origin !== window.location.origin) return;
    window.opener.postMessage(message, e.origin);
    window.removeEventListener("message", receive, false);
  }
  window.addEventListener("message", receive, false);
  window.opener && window.opener.postMessage("authorizing:github", window.location.origin);
})();
</script><p>Signing you in…</p></body></html>`;
  const response = new NextResponse(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
  response.cookies.delete({ name: "decap_oauth_state", path: "/api/decap" });
  return response;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const expected = request.cookies.get("decap_oauth_state")?.value;

  if (!code || !state || !expected || state !== expected) {
    return reply("error", { message: "Login expired or was tampered with. Please try again." });
  }

  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: process.env.DECAP_GITHUB_CLIENT_ID,
      client_secret: process.env.DECAP_GITHUB_CLIENT_SECRET,
      code,
    }),
  });
  const data = (await res.json()) as { access_token?: string; error_description?: string };

  if (!data.access_token) {
    return reply("error", { message: data.error_description ?? "GitHub login failed." });
  }
  return reply("success", { token: data.access_token, provider: "github" });
}
