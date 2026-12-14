import { google } from "googleapis";
import { NextResponse } from "next/server";

/**
 * Converts different phone-number formats into one standard format.
 *
 * Examples:
 * 415-999-8685       → 4159998685
 * (415) 999-8685     → 4159998685
 * +1 415-999-8685    → 4159998685
 */
function normalizePhone(value: unknown): string {
  const digits = String(value ?? "").replace(/\D/g, "");

  // Convert +1 (415) 999-8685 into 4159998685
  if (digits.length === 11 && digits.startsWith("1")) {
    return digits.slice(1);
  }

  return digits;
}

/**
 * Stops a request if it takes longer than the specified time.
 */
function withTimeout<T>(
  promise: Promise<T>,
  milliseconds: number,
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Google Sheets request timed out."));
    }, milliseconds);

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

/**
 * Handles POST requests sent to:
 *
 * /cso/api/lookup
 */
export async function POST(request: Request) {
  try {
    console.log("[CSO lookup] Request started");

    const body = (await request.json()) as {
      phone?: unknown;
    };

    const submittedPhone = normalizePhone(body.phone);

    console.log("[CSO lookup] Phone number normalized");

    if (!/^\d{10}$/.test(submittedPhone)) {
      console.log("[CSO lookup] Invalid phone number");

      return NextResponse.json(
        { error: "Enter a valid 10-digit phone number." },
        { status: 400 },
      );
    }

    //look from sheet by fetching from env.local 
    const sheetId = process.env.GOOGLE_SHEET_ID;
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;
    const redirectUri = process.env.GOOGLE_REDIRECT_URI;
    //not found 
    if (
      !sheetId ||
      !clientId ||
      !clientSecret ||
      !refreshToken ||
      !redirectUri
    ) {
      console.error("[CSO lookup] Google OAuth configuration is missing");

      return NextResponse.json(
        { error: "Google OAuth configuration is missing." },
        { status: 500 },
      );
    }

    console.log("[CSO lookup] Environment variables loaded");

    // Connect using your personal Google account's OAuth refresh token.
    const auth = new google.auth.OAuth2(
      clientId,
      clientSecret,
      redirectUri,
    );

    auth.setCredentials({
      refresh_token: refreshToken,
    });

    console.log("[CSO lookup] OAuth client created");

    // Confirm that the refresh token can produce an access token.
    await withTimeout(auth.getAccessToken(), 15000);

    console.log("[CSO lookup] Google access token obtained");

    const sheets = google.sheets({
      version: "v4",
      auth,
    });

    console.log("[CSO lookup] Reading Google Sheet");

    const result = await withTimeout(
      sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: "A2:E",
      }),
      15000,
    );

    console.log("[CSO lookup] Google Sheet response received");

    // Google returns the spreadsheet rows here.
    const rows = result.data.values ?? [];

    // Sheet columns:
    // A = Name
    // B = Badge
    // C = Position
    // D = Number
    // E = Email
    // F = Passcode

    /*
     * Search for a row whose phone number matches.
     *
     * row[3] is column D, the phone-number column.
     * Both numbers are normalized before comparison.
     */
    const matchingRow = rows.find((row) => {
      const sheetPhone = normalizePhone(row[3]);

      return sheetPhone === submittedPhone;
    });

    // No matching phone number was found.
    if (!matchingRow) {
      console.log("[CSO lookup] No matching CSO found");

      return NextResponse.json(
        { error: "No authorized CSO record was found." },
        { status: 404 },
      );
    }

    /*
     * A matching CSO was found.
     *
     * 
     */
    console.log("[CSO lookup] Matching CSO found");

    return NextResponse.json({
      success: true,
      cso: {
        name: matchingRow[0] ?? "",
        badge: matchingRow[1] ?? "",
        position: matchingRow[2] ?? "",
        email: matchingRow[4] ?? "",
      },
    });
    } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : String(error);

    console.error("[CSO lookup] Server error:", errorMessage);

    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV === "development"
            ? errorMessage
            : "Unable to check the CSO roster.",
      },
      { status: 500 },
    );
  }
}