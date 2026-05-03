import { NextResponse } from "next/server";

import {
  createSessionToken,
  getSessionCookieOptions,
  SESSION_COOKIE,
  validateCredentials
} from "@/lib/auth";
import { getCurrentLanguage, getDictionary } from "@/lib/i18n";

export async function POST(request) {
  const language = await getCurrentLanguage();
  const dictionary = getDictionary(language);

  try {
    const body = await request.json();
    const email = String(body?.email || "");
    const password = String(body?.password || "");
    const user = validateCredentials(email, password);

    if (!user) {
      return NextResponse.json(
        {
          message: dictionary.login.invalid
        },
        {
          status: 401
        }
      );
    }

    const response = NextResponse.json({
      ok: true,
      redirectTo: "/dashboard"
    });

    response.cookies.set(SESSION_COOKIE, createSessionToken(user.email), getSessionCookieOptions());

    return response;
  } catch {
    return NextResponse.json(
      {
        message: dictionary.login.malformed
      },
      {
        status: 400
      }
    );
  }
}
