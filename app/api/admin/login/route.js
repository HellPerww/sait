import { NextResponse } from "next/server";

import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getSessionCookieOptions,
  validateAdminCredentials
} from "@/lib/auth";
import { getCurrentLanguage, getDictionary } from "@/lib/i18n";

export async function POST(request) {
  const language = await getCurrentLanguage();
  const dictionary = getDictionary(language);

  try {
    const body = await request.json();
    const admin = validateAdminCredentials(body?.username, body?.password, body?.secretKey);

    if (!admin) {
      return NextResponse.json(
        {
          message: dictionary.admin.invalid
        },
        {
          status: 401
        }
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set(
      ADMIN_SESSION_COOKIE,
      createAdminSessionToken(admin.username),
      getSessionCookieOptions(60 * 60 * 12)
    );

    return response;
  } catch {
    return NextResponse.json(
      {
        message: dictionary.admin.invalid
      },
      {
        status: 400
      }
    );
  }
}
