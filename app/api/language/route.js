import { NextResponse } from "next/server";

import { LANG_COOKIE, resolveLanguage } from "@/lib/i18n";

export async function POST(request) {
  try {
    const body = await request.json();
    const language = resolveLanguage(body?.language);
    const response = NextResponse.json({ ok: true, language });

    response.cookies.set(LANG_COOKIE, language, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production"
    });

    return response;
  } catch {
    return NextResponse.json(
      {
        message: "Invalid language request."
      },
      {
        status: 400
      }
    );
  }
}
