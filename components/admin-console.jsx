"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import SupportChat from "@/components/support-chat";

export default function AdminConsole({ initialThreads, initialThreadData, copy }) {
  const router = useRouter();
  const [threads, setThreads] = useState(initialThreads);
  const [selectedThreadId, setSelectedThreadId] = useState(initialThreadData?.thread?.id || initialThreads[0]?.id || "");
  const [threadData, setThreadData] = useState(initialThreadData);

  const endpoint = useMemo(() => {
    if (!selectedThreadId) {
      return "/api/admin/support";
    }

    return `/api/admin/support?threadId=${encodeURIComponent(selectedThreadId)}`;
  }, [selectedThreadId]);

  async function refresh(targetThreadId = selectedThreadId) {
    const requestUrl = targetThreadId
      ? `/api/admin/support?threadId=${encodeURIComponent(targetThreadId)}`
      : "/api/admin/support";

    const response = await fetch(requestUrl, {
      cache: "no-store"
    });

    if (!response.ok) {
      return;
    }

    const nextData = await response.json();
    setThreads(nextData.threads || []);
    setThreadData(nextData.thread ? nextData : null);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      refresh();
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedThreadId]);

  function openThread(threadId) {
    setSelectedThreadId(threadId);
    router.replace(`/relay?thread=${encodeURIComponent(threadId)}`);
    refresh(threadId);
  }

  return (
    <div className="admin-console-grid">
      <section className="dashboard-card glass-card admin-sidebar">
        <span className="eyebrow">{copy.threads}</span>
        <h3>{copy.consoleTitle}</h3>
        <p>{copy.consoleText}</p>

        <div className="admin-thread-list">
          {threads.length === 0 ? (
            <div className="support-empty compact">
              <strong>{copy.noThreads}</strong>
            </div>
          ) : (
            threads.map((thread) => (
              <button
                key={thread.id}
                type="button"
                className={`admin-thread-button${thread.id === selectedThreadId ? " active" : ""}`}
                onClick={() => openThread(thread.id)}
              >
                <strong>{thread.userName}</strong>
                <span>{thread.userPlan}</span>
                <small>{thread.lastMessage || copy.openThread}</small>
              </button>
            ))
          )}
        </div>
      </section>

      <section className="dashboard-card glass-card admin-chat-panel">
        {threadData?.thread ? (
          <>
            <div className="admin-chat-topline">
              <div>
                <span className="eyebrow">{copy.selected}</span>
                <h3>{threadData.thread.userName}</h3>
                <p>
                  {threadData.thread.userEmail} · {threadData.thread.userPlan}
                </p>
              </div>
            </div>

            <SupportChat
              key={threadData.thread.id}
              initialData={threadData}
              copy={copy}
              endpoint={endpoint}
              mode="admin"
            />
          </>
        ) : (
          <div className="support-empty">
            <strong>{copy.noThreads}</strong>
            <p>{copy.secureNote}</p>
          </div>
        )}
      </section>
    </div>
  );
}
