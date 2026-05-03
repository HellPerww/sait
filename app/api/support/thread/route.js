import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import { getCurrentLanguage } from "@/lib/i18n";
import { addUserSupportMessage, getUserSupportThread } from "@/lib/support-store";

function unauthorized() {
  return NextResponse.json(
    {
      message: "Unauthorized"
    },
    {
      status: 401
    }
  );
}

export async function GET() {
  const cookieStore = await cookies();
  const session = verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);

  if (!session) {
    return unauthorized();
  }

  const language = await getCurrentLanguage();
  const threadData = await getUserSupportThread(session.email, language);

  return NextResponse.json(threadData);
}

export async function POST(request) {
  const cookieStore = await cookies();
  const session = verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);

  if (!session) {
    return unauthorized();
  }

  const body = await request.json();
  const language = await getCurrentLanguage();
  const threadData = await addUserSupportMessage({
    email: session.email,
    language,
    body: body?.body
  });

  return NextResponse.json(threadData);
}
