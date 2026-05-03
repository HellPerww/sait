import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/auth";
import { addAdminSupportMessage, getAdminThread, listAdminThreads } from "@/lib/support-store";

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

export async function GET(request) {
  const cookieStore = await cookies();
  const session = verifyAdminSessionToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);

  if (!session) {
    return unauthorized();
  }

  const { searchParams } = new URL(request.url);
  const threadId = searchParams.get("threadId");
  const threads = await listAdminThreads();
  const thread = threadId ? await getAdminThread(threadId) : null;

  return NextResponse.json({
    threads,
    ...(thread || {})
  });
}

export async function POST(request) {
  const cookieStore = await cookies();
  const session = verifyAdminSessionToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);

  if (!session) {
    return unauthorized();
  }

  const body = await request.json();

  await addAdminSupportMessage({
    threadId: body?.threadId,
    body: body?.body
  });

  const threads = await listAdminThreads();
  const thread = body?.threadId ? await getAdminThread(body.threadId) : null;

  return NextResponse.json({
    threads,
    ...(thread || {})
  });
}
