import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";

// Step 1 of the Decap CMS GitHub login: send the editor to GitHub's OAuth screen.
export function GET(request: Request) {
  const clientId = process.env.DECAP_GITHUB_CLIENT_ID;
  if (!clientId) {
    return new NextResponse("Site editor login is not configured.", { status: 500 });
  }

  const state = randomBytes(16).toString("hex");
  const callback = new URL("/api/decap/callback", request.url);
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", clientId);
  authorize.searchParams.set("redirect_uri", callback.toString());
  // The repo is public, so public_repo is enough to commit to it.
  authorize.searchParams.set("scope", "public_repo");
  authorize.searchParams.set("state", state);

  const response = NextResponse.redirect(authorize);
  response.cookies.set("decap_oauth_state", state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/api/decap",
    maxAge: 600,
  });
  return response;
}
