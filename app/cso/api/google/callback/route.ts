import { google } from "googleapis";
//connecting app to the sheet, get data
export async function GET(request: Request) {
  const url = new URL(request.url);

  // Google sends the authorization code in the URL.
  const code = url.searchParams.get("code");

  // Handle the case where the user denies permission.
  const oauthError = url.searchParams.get("error");

  if (oauthError) {
    return new Response(`Google authorization was denied: ${oauthError}`, {
      status: 400,
    });
  }

  if (!code) {
    return new Response("Authorization code is missing.", {
      status: 400,
    });
  }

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

  try {
    // Exchange Google's authorization code for tokens.
    const { tokens } = await oauth2Client.getToken(code);

    if (!tokens.refresh_token) {
      return new Response(
        "No refresh token was returned. Try authorizing again.",
        { status: 400 },
      );
    }

    // This appears in the terminal running your Next.js server.
    console.log("GOOGLE_REFRESH_TOKEN=", tokens.refresh_token);

    return new Response(
      "Google authorization completed. Copy the refresh token from your terminal and add it to .env.local.",
    );
  } catch (error) {
    console.error("Google OAuth callback error:", error);

    return new Response("Failed to complete Google authorization.", {
      status: 500,
    });
  }
  
}