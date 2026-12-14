import { google } from "googleapis";
import { NextResponse } from "next/server";

export async function GET() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI;

  if (!clientId || !clientSecret || !redirectUri) {
    return new Response("Google OAuth configuration is missing.", {
      status: 500,
    });
  }

  const oauth2Client = new google.auth.OAuth2(
    clientId,
    clientSecret,
    redirectUri,
  );

  const authorizationUrl = oauth2Client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    include_granted_scopes: true,
    scope: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  return NextResponse.redirect(authorizationUrl);
}

//Visit /cso/api/google/auth
//        ↓
//Google asks for permission
//        ↓
//You approve access
//        ↓
//Google redirects to /cso/api/google/callback
//        ↓
//The callback exchanges the approval code for a refresh token