"use client";

import { useEffect, useMemo, useState } from "react";

function formatTime(value) {
  return new Date(value).toLocaleString();
}

export default function SupportChat({ initialData, copy, endpoint, mode = "user" }) {
  const [data, setData] = useState(initialData);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const messages = useMemo(() => data?.messages || [], [data]);
  const statusText = refreshing ? copy.refresh || "Refreshing..." : data?.thread?.status || "open";
  const threadLabel = copy.threadStatus || "Thread";
  const emptyTitle = copy.emptyTitle || "No messages yet";
  const emptyText = copy.emptyText || "The conversation will appear here.";

  async function refresh() {
    setRefreshing(true);

    try {
      const response = await fetch(endpoint, {
        cache: "no-store"
      });

      if (!response.ok) {
        return;
      }

      const nextData = await response.json();
      setData(nextData);
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      refresh();
    }, 3000);

    return () => clearInterval(interval);
  }, [endpoint]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!message.trim()) {
      return;
    }

    setPending(true);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          body: message,
          threadId: data?.thread?.id
        })
      });

      if (!response.ok) {
        return;
      }

      const nextData = await response.json();
      setData(nextData);
      setMessage("");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="support-chat-shell">
      <div className="support-chat-head">
        <div>
          <strong>{threadLabel}</strong>
          <span>{statusText}</span>
        </div>
      </div>

      <div className="support-chat-body">
        {messages.length === 0 ? (
          <div className="support-empty">
            <strong>{emptyTitle}</strong>
            <p>{emptyText}</p>
          </div>
        ) : (
          messages.map((entry) => (
            <article
              key={entry.id}
              className={`chat-message${entry.senderRole === mode ? " own" : ""}`}
            >
              <div className="chat-message-meta">
                <strong>
                  {entry.senderRole === "admin"
                    ? copy.admin || entry.senderName
                    : copy.you || entry.senderName}
                </strong>
                <span>{formatTime(entry.createdAt)}</span>
              </div>
              <p>{entry.body}</p>
            </article>
          ))
        )}
      </div>

      <form className="support-composer" onSubmit={handleSubmit}>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={mode === "admin" ? copy.replyPlaceholder : copy.composerPlaceholder}
          rows={4}
          required
        />

        <button className="button button-primary" type="submit" disabled={pending}>
          {pending ? copy.sending || copy.replyButton : copy.send || copy.replyButton}
        </button>
      </form>
    </div>
  );
}
