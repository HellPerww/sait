import { findUserByEmail, getAdminCredentials } from "@/lib/auth";

const THREADS_TABLE = "support_threads";
const MESSAGES_TABLE = "support_messages";

function getMemoryState() {
  if (!globalThis.__BADUY_SUPPORT_MEMORY__) {
    globalThis.__BADUY_SUPPORT_MEMORY__ = {
      threads: [],
      messages: []
    };
  }

  return globalThis.__BADUY_SUPPORT_MEMORY__;
}

function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

async function getSupabaseAdminClient() {
  const { createClient } = await import("@supabase/supabase-js");

  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      persistSession: false
    }
  });
}

function createThreadSnapshot(thread, messages) {
  return {
    thread,
    messages: messages.sort((left, right) => new Date(left.createdAt) - new Date(right.createdAt))
  };
}

function createMessageRecord({
  id,
  threadId,
  senderRole,
  senderName,
  body,
  createdAt
}) {
  return {
    id,
    threadId,
    senderRole,
    senderName,
    body,
    createdAt
  };
}

function normalizeThread(thread) {
  return {
    id: thread.id,
    userEmail: thread.userEmail,
    userName: thread.userName,
    userPlan: thread.userPlan,
    language: thread.language || "ru",
    status: thread.status || "open",
    createdAt: thread.createdAt,
    updatedAt: thread.updatedAt,
    lastMessage: thread.lastMessage || ""
  };
}

function createThreadId(email) {
  return `thread_${Buffer.from(email).toString("base64url")}`;
}

function createMessageId() {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function createThreadRecord({ user, language }) {
  const now = new Date().toISOString();

  return normalizeThread({
    id: createThreadId(user.email),
    userEmail: user.email,
    userName: user.name,
    userPlan: user.plan,
    language,
    status: "open",
    createdAt: now,
    updatedAt: now,
    lastMessage: ""
  });
}

function createWelcomeMessage(thread, user) {
  const admin = getAdminCredentials();

  return createMessageRecord({
    id: createMessageId(),
    threadId: thread.id,
    senderRole: "admin",
    senderName: admin.displayName,
    body:
      "Привет. Это встроенная поддержка BaduyClient. Можешь написать сюда по любому вопросу, и администратор ответит в этом же окне.",
    createdAt: thread.createdAt
  });
}

async function ensureMemoryThreadForUser(user, language) {
  const state = getMemoryState();
  let thread = state.threads.find((entry) => entry.userEmail === user.email);

  if (!thread) {
    thread = createThreadRecord({ user, language });
    state.threads.push(thread);
    state.messages.push(createWelcomeMessage(thread, user));
  }

  return thread;
}

async function ensureSupabaseThreadForUser(user, language) {
  const supabase = await getSupabaseAdminClient();

  const existing = await supabase
    .from(THREADS_TABLE)
    .select("*")
    .eq("user_email", user.email)
    .maybeSingle();

  if (existing.error && existing.error.code !== "PGRST116") {
    throw new Error(existing.error.message);
  }

  if (existing.data) {
    return normalizeThread({
      id: existing.data.id,
      userEmail: existing.data.user_email,
      userName: existing.data.user_name,
      userPlan: existing.data.user_plan,
      language: existing.data.language,
      status: existing.data.status,
      createdAt: existing.data.created_at,
      updatedAt: existing.data.updated_at,
      lastMessage: existing.data.last_message
    });
  }

  const inserted = await supabase
    .from(THREADS_TABLE)
    .insert({
      user_email: user.email,
      user_name: user.name,
      user_plan: user.plan,
      language,
      status: "open",
      last_message: ""
    })
    .select("*")
    .single();

  if (inserted.error) {
    throw new Error(inserted.error.message);
  }

  const thread = normalizeThread({
    id: inserted.data.id,
    userEmail: inserted.data.user_email,
    userName: inserted.data.user_name,
    userPlan: inserted.data.user_plan,
    language: inserted.data.language,
    status: inserted.data.status,
    createdAt: inserted.data.created_at,
    updatedAt: inserted.data.updated_at,
    lastMessage: inserted.data.last_message
  });

  const admin = getAdminCredentials();

  const welcomeInsert = await supabase.from(MESSAGES_TABLE).insert({
    thread_id: thread.id,
    sender_role: "admin",
    sender_name: admin.displayName,
    body:
      "Привет. Это встроенная поддержка BaduyClient. Можешь написать сюда по любому вопросу, и администратор ответит в этом же окне."
  });

  if (welcomeInsert.error) {
    throw new Error(welcomeInsert.error.message);
  }

  return thread;
}

async function ensureThreadForUser(user, language) {
  if (isSupabaseConfigured()) {
    return ensureSupabaseThreadForUser(user, language);
  }

  return ensureMemoryThreadForUser(user, language);
}

export function getSupportMode() {
  return isSupabaseConfigured() ? "supabase" : "memory";
}

export async function getUserSupportThread(email, language = "ru") {
  const user = findUserByEmail(email);

  if (!user) {
    return null;
  }

  const thread = await ensureThreadForUser(user, language);

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseAdminClient();
    const messagesResult = await supabase
      .from(MESSAGES_TABLE)
      .select("*")
      .eq("thread_id", thread.id)
      .order("created_at", { ascending: true });

    if (messagesResult.error) {
      throw new Error(messagesResult.error.message);
    }

    return createThreadSnapshot(
      thread,
      messagesResult.data.map((message) =>
        createMessageRecord({
          id: message.id,
          threadId: message.thread_id,
          senderRole: message.sender_role,
          senderName: message.sender_name,
          body: message.body,
          createdAt: message.created_at
        })
      )
    );
  }

  const state = getMemoryState();
  return createThreadSnapshot(
    thread,
    state.messages.filter((message) => message.threadId === thread.id)
  );
}

export async function addUserSupportMessage({ email, language, body }) {
  const text = String(body || "").trim();

  if (!text) {
    return null;
  }

  const threadData = await getUserSupportThread(email, language);

  if (!threadData) {
    return null;
  }

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseAdminClient();
    const user = findUserByEmail(email);

    const inserted = await supabase.from(MESSAGES_TABLE).insert({
      thread_id: threadData.thread.id,
      sender_role: "user",
      sender_name: user?.name || email,
      body: text
    });

    if (inserted.error) {
      throw new Error(inserted.error.message);
    }

    const updatedThread = await supabase
      .from(THREADS_TABLE)
      .update({
        updated_at: new Date().toISOString(),
        last_message: text,
        language
      })
      .eq("id", threadData.thread.id);

    if (updatedThread.error) {
      throw new Error(updatedThread.error.message);
    }

    return getUserSupportThread(email, language);
  }

  const state = getMemoryState();
  const now = new Date().toISOString();
  const user = findUserByEmail(email);

  state.messages.push(
    createMessageRecord({
      id: createMessageId(),
      threadId: threadData.thread.id,
      senderRole: "user",
      senderName: user?.name || email,
      body: text,
      createdAt: now
    })
  );

  const thread = state.threads.find((entry) => entry.id === threadData.thread.id);

  if (thread) {
    thread.updatedAt = now;
    thread.lastMessage = text;
    thread.language = language;
  }

  return getUserSupportThread(email, language);
}

export async function listAdminThreads() {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseAdminClient();
    const result = await supabase.from(THREADS_TABLE).select("*").order("updated_at", { ascending: false });

    if (result.error) {
      throw new Error(result.error.message);
    }

    return result.data.map((thread) =>
      normalizeThread({
        id: thread.id,
        userEmail: thread.user_email,
        userName: thread.user_name,
        userPlan: thread.user_plan,
        language: thread.language,
        status: thread.status,
        createdAt: thread.created_at,
        updatedAt: thread.updated_at,
        lastMessage: thread.last_message
      })
    );
  }

  const state = getMemoryState();
  return [...state.threads].sort((left, right) => new Date(right.updatedAt) - new Date(left.updatedAt));
}

export async function getAdminThread(threadId) {
  if (!threadId) {
    return null;
  }

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseAdminClient();
    const threadResult = await supabase.from(THREADS_TABLE).select("*").eq("id", threadId).maybeSingle();

    if (threadResult.error && threadResult.error.code !== "PGRST116") {
      throw new Error(threadResult.error.message);
    }

    if (!threadResult.data) {
      return null;
    }

    const messagesResult = await supabase
      .from(MESSAGES_TABLE)
      .select("*")
      .eq("thread_id", threadId)
      .order("created_at", { ascending: true });

    if (messagesResult.error) {
      throw new Error(messagesResult.error.message);
    }

    const thread = normalizeThread({
      id: threadResult.data.id,
      userEmail: threadResult.data.user_email,
      userName: threadResult.data.user_name,
      userPlan: threadResult.data.user_plan,
      language: threadResult.data.language,
      status: threadResult.data.status,
      createdAt: threadResult.data.created_at,
      updatedAt: threadResult.data.updated_at,
      lastMessage: threadResult.data.last_message
    });

    return createThreadSnapshot(
      thread,
      messagesResult.data.map((message) =>
        createMessageRecord({
          id: message.id,
          threadId: message.thread_id,
          senderRole: message.sender_role,
          senderName: message.sender_name,
          body: message.body,
          createdAt: message.created_at
        })
      )
    );
  }

  const state = getMemoryState();
  const thread = state.threads.find((entry) => entry.id === threadId);

  if (!thread) {
    return null;
  }

  return createThreadSnapshot(
    thread,
    state.messages.filter((message) => message.threadId === threadId)
  );
}

export async function addAdminSupportMessage({ threadId, body }) {
  const text = String(body || "").trim();

  if (!threadId || !text) {
    return null;
  }

  const admin = getAdminCredentials();

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseAdminClient();
    const inserted = await supabase.from(MESSAGES_TABLE).insert({
      thread_id: threadId,
      sender_role: "admin",
      sender_name: admin.displayName,
      body: text
    });

    if (inserted.error) {
      throw new Error(inserted.error.message);
    }

    const updatedThread = await supabase
      .from(THREADS_TABLE)
      .update({
        updated_at: new Date().toISOString(),
        last_message: text
      })
      .eq("id", threadId);

    if (updatedThread.error) {
      throw new Error(updatedThread.error.message);
    }

    return getAdminThread(threadId);
  }

  const state = getMemoryState();
  const now = new Date().toISOString();

  state.messages.push(
    createMessageRecord({
      id: createMessageId(),
      threadId,
      senderRole: "admin",
      senderName: admin.displayName,
      body: text,
      createdAt: now
    })
  );

  const thread = state.threads.find((entry) => entry.id === threadId);

  if (thread) {
    thread.updatedAt = now;
    thread.lastMessage = text;
  }

  return getAdminThread(threadId);
}
