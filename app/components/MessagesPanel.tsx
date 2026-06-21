"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  dispatchMessagesUnread,
  sumConversationUnread,
} from "@/lib/messages/events";
import {
  avatarColorForName,
  formatListTimestamp,
  formatMessageTimestamp,
  initialsFromName,
  MESSAGES_POLL_INTERVAL_MS,
  MESSAGES_HISTORY_LIMIT,
  sortConversationsByRecent,
  sortMessagesChronological,
  type NormalizedConversation,
  type NormalizedMessage,
} from "@/lib/messages/utils";

type ApiMode = "employer" | "seeker";

interface MessagesPanelProps {
  apiMode: ApiMode;
  emptyListHint?: string;
  initialConversationId?: string | null;
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function mapEmployerConversation(raw: Record<string, unknown>): NormalizedConversation {
  const name = String(raw.participantName ?? "Unknown");
  const id = String(raw.conversationId ?? raw.id ?? "");
  return {
    id,
    participantName: name,
    participantInitials: initialsFromName(name),
    participantBg: avatarColorForName(name),
    participantRole: String(raw.participantRole ?? "freelancer"),
    jobTitle: String(raw.jobTitle ?? ""),
    lastMessage: String(raw.lastMessage ?? ""),
    lastMessageAt: String(raw.lastMessageAt ?? new Date().toISOString()),
    unreadCount: Number(raw.unreadCount ?? 0),
  };
}

function mapSeekerConversation(raw: Record<string, unknown>): NormalizedConversation {
  const name = String(raw.participantName ?? "Unknown");
  return {
    id: String(raw.id ?? raw.conversationId ?? ""),
    participantName: name,
    participantInitials: String(raw.participantInitials ?? initialsFromName(name)),
    participantBg: avatarColorForName(name),
    participantRole: String(raw.participantRole ?? "employer"),
    jobTitle: String(raw.jobTitle ?? ""),
    lastMessage: String(raw.lastMessage ?? ""),
    lastMessageAt: String(raw.lastMessageAt ?? new Date().toISOString()),
    unreadCount: Number(raw.unreadCount ?? 0),
  };
}

function parseMessagesFromResponse(
  apiMode: ApiMode,
  d: Record<string, unknown>
): NormalizedMessage[] {
  type RawMsg = { id: string; text: string; fromMe: boolean; sentAt: string };
  const raw = (apiMode === "employer" ? d.data : d.messages) as RawMsg[] | undefined;
  return (raw ?? []).map((m) => ({
    id: m.id,
    text: m.text,
    fromMe: m.fromMe,
    sentAt: m.sentAt,
  }));
}

export default function MessagesPanel({
  apiMode,
  emptyListHint = "No messages yet.",
  initialConversationId = null,
}: MessagesPanelProps) {
  const apiBase = apiMode === "employer" ? "/api/employer/messages" : "/api/user/messages";
  const mapConversation = apiMode === "employer" ? mapEmployerConversation : mapSeekerConversation;

  const [conversations, setConversations] = useState<NormalizedConversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeMessages, setActiveMessages] = useState<NormalizedMessage[]>([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");
  const [loading, setLoading] = useState(true);
  const [chatLoading, setChatLoading] = useState(false);
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const activeIdRef = useRef<string | null>(null);
  const messageCountRef = useRef(0);
  const initialConversationHandled = useRef(false);
  const forceScrollToBottomRef = useRef(false);

  activeIdRef.current = activeId;

  const portal = apiMode === "employer" ? "employer" : "seeker";

  // Sync sidebar badge after render (never dispatch during setState updaters)
  useEffect(() => {
    dispatchMessagesUnread(sumConversationUnread(conversations), portal);
  }, [conversations, portal]);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior });
    } else {
      messagesEndRef.current?.scrollIntoView({ behavior });
    }
  }, []);

  const isNearBottom = useCallback(() => {
    const el = messagesContainerRef.current;
    if (!el) return true;
    return el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  }, []);

  useEffect(() => {
    if (chatLoading) return;

    if (forceScrollToBottomRef.current) {
      forceScrollToBottomRef.current = false;
      messageCountRef.current = activeMessages.length;
      requestAnimationFrame(() => {
        scrollToBottom("instant");
      });
      return;
    }

    if (activeMessages.length > 0) {
      const grew = activeMessages.length > messageCountRef.current;
      messageCountRef.current = activeMessages.length;
      if (grew && (isNearBottom() || activeMessages[activeMessages.length - 1]?.fromMe)) {
        scrollToBottom();
      }
    }
  }, [chatLoading, activeMessages, scrollToBottom, isNearBottom]);

  const fetchConversations = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      try {
        const r = await fetch(apiBase, { credentials: "include", cache: "no-store" });
        const d = await r.json();
        const rawList: Record<string, unknown>[] = d.data ?? [];
        const convs = sortConversationsByRecent(rawList.map(mapConversation));
        const openId = activeIdRef.current;
        const normalized = openId
          ? convs.map((c) => (c.id === openId ? { ...c, unreadCount: 0 } : c))
          : convs;
        setConversations(normalized);
        return normalized;
      } catch {
        if (!silent) setConversations([]);
        return [];
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [apiBase, mapConversation]
  );

  const fetchChatHistory = useCallback(
    async (id: string, { silent = false, markRead = false } = {}) => {
      if (!silent) setChatLoading(true);
      try {
        const r = await fetch(
          `${apiBase}/${id}?limit=${MESSAGES_HISTORY_LIMIT}`,
          { credentials: "include", cache: "no-store" }
        );
        const d = await r.json();
        const messages = sortMessagesChronological(parseMessagesFromResponse(apiMode, d));
        setActiveMessages(messages);
        setConversations((prev) =>
          prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
        );
        if (markRead) {
          fetch(`${apiBase}/${id}`, { method: "PATCH", credentials: "include" }).catch(() => {});
        }
        if (silent && messages.length > messageCountRef.current && isNearBottom()) {
          requestAnimationFrame(() => scrollToBottom());
        }
        messageCountRef.current = messages.length;
      } catch {
        if (!silent) setActiveMessages([]);
      } finally {
        if (!silent) setChatLoading(false);
      }
    },
    [apiBase, apiMode, isNearBottom, scrollToBottom]
  );

  const openConversation = useCallback(
    (id: string, markRead = true) => {
      setActiveId(id);
      messageCountRef.current = 0;
      forceScrollToBottomRef.current = true;
      fetchChatHistory(id, { silent: false, markRead });
    },
    [fetchChatHistory]
  );

  // Initial load
  useEffect(() => {
    fetchConversations(false).then((convs) => {
      if (
        initialConversationId &&
        !initialConversationHandled.current &&
        convs.some((c) => c.id === initialConversationId)
      ) {
        initialConversationHandled.current = true;
        openConversation(initialConversationId);
        setMobileView("chat");
      }
    });
  }, [fetchConversations, initialConversationId, openConversation]);

  // Poll conversation list every 30s
  useEffect(() => {
    const timer = setInterval(() => {
      fetchConversations(true);
    }, MESSAGES_POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [fetchConversations]);

  // Poll open chat every 30s
  useEffect(() => {
    if (!activeId) return;
    const timer = setInterval(() => {
      fetchChatHistory(activeId, { silent: true, markRead: false });
    }, MESSAGES_POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [activeId, fetchChatHistory]);

  function selectConversation(id: string) {
    openConversation(id, true);
    setMobileView("chat");
  }

  async function sendMessage() {
    const text = input.trim();
    if (!text || !activeId || sending) return;

    const now = new Date().toISOString();
    const tempId = `tmp-${Date.now()}`;

    setActiveMessages((prev) => [...prev, { id: tempId, text, fromMe: true, sentAt: now }]);
    setConversations((prev) =>
      sortConversationsByRecent(
        prev.map((c) =>
          c.id === activeId ? { ...c, lastMessage: text, lastMessageAt: now } : c
        )
      )
    );
    setInput("");
    setSending(true);

    try {
      await fetch(`${apiBase}/${activeId}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      scrollToBottom();
    } catch {
      setActiveMessages((prev) => prev.filter((m) => m.id !== tempId));
    } finally {
      setSending(false);
    }
  }

  const totalUnread = conversations.reduce((s, c) => s + c.unreadCount, 0);
  const active = conversations.find((c) => c.id === activeId);

  const filteredConversations = conversations.filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      c.participantName.toLowerCase().includes(q) ||
      c.lastMessage.toLowerCase().includes(q) ||
      c.jobTitle.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-[1400px]">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Messages</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {totalUnread > 0 ? `${totalUnread} unread message${totalUnread > 1 ? "s" : ""}` : "All caught up"}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden min-h-[320px] h-[calc(100dvh-12rem)] sm:h-[calc(100dvh-14rem)] max-h-[720px]">
        <div className="flex h-full">
          {/* 40% — conversation list */}
          <div
            className={`w-full sm:w-[40%] border-r border-slate-100 flex flex-col shrink-0 bg-white ${
              mobileView === "chat" ? "hidden sm:flex" : "flex"
            }`}
          >
            <div className="p-3 border-b border-slate-100">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="p-3 space-y-2">
                  {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : filteredConversations.length === 0 ? (
                <div className="p-6 text-center">
                  <p className="text-sm text-slate-400">{emptyListHint}</p>
                </div>
              ) : (
                filteredConversations.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => selectConversation(c.id)}
                    className={`w-full flex items-start gap-3 px-4 py-3.5 hover:bg-slate-50 transition-colors border-b border-slate-50 text-left ${
                      activeId === c.id ? "bg-green-50 border-l-2 border-l-green-500" : ""
                    }`}
                  >
                    <div className="relative shrink-0">
                      <div className={`w-10 h-10 rounded-xl ${c.participantBg} flex items-center justify-center text-white font-bold text-sm`}>
                        {c.participantInitials}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <p className="text-sm font-semibold text-slate-900 truncate">{c.participantName}</p>
                        <span className="text-xs text-slate-400 shrink-0 ml-2">
                          {formatListTimestamp(c.lastMessageAt)}
                        </span>
                      </div>
                      {c.jobTitle && (
                        <p className="text-xs text-slate-400 truncate mb-0.5">{c.jobTitle}</p>
                      )}
                      <p className="text-xs text-slate-500 truncate">{c.lastMessage}</p>
                    </div>
                    {c.unreadCount > 0 && (
                      <span className="w-5 h-5 bg-green-500 text-white text-xs font-bold rounded-full flex items-center justify-center shrink-0 mt-1">
                        {c.unreadCount}
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* 60% — chat panel */}
          <div
            className={`w-full sm:w-[60%] flex flex-col min-w-0 ${
              mobileView === "list" ? "hidden sm:flex" : "flex"
            }`}
          >
            {active ? (
              <>
                <div className="h-16 flex items-center gap-3 px-5 border-b border-slate-100 shrink-0 bg-white">
                  <button
                    onClick={() => setMobileView("list")}
                    className="sm:hidden p-1.5 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <div className="relative shrink-0">
                    <div className={`w-10 h-10 rounded-xl ${active.participantBg} flex items-center justify-center text-white font-bold text-sm`}>
                      {active.participantInitials}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 text-sm">{active.participantName}</p>
                    <p className="text-xs text-green-600 font-medium">Online</p>
                  </div>
                </div>

                {active.jobTitle && (
                  <div className="px-5 py-2 bg-slate-50 border-b border-slate-100">
                    <p className="text-xs text-slate-500">
                      Re: <span className="font-semibold text-slate-700">{active.jobTitle}</span>
                    </p>
                  </div>
                )}

                <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/80">
                  {chatLoading ? (
                    <div className="space-y-3">
                      {[...Array(4)].map((_, i) => (
                        <Skeleton key={i} className="h-10" />
                      ))}
                    </div>
                  ) : activeMessages.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-sm text-slate-400">No messages yet. Start the conversation below.</p>
                    </div>
                  ) : (
                    activeMessages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.fromMe ? "justify-end" : "justify-start"}`}>
                        {!msg.fromMe && (
                          <div className={`w-7 h-7 rounded-lg ${active.participantBg} flex items-center justify-center text-white text-xs font-bold shrink-0 mr-2 mt-1`}>
                            {active.participantInitials[0]}
                          </div>
                        )}
                        <div
                          className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                            msg.fromMe
                              ? "bg-amber-100 text-slate-800 rounded-br-sm border border-amber-200"
                              : "bg-white text-slate-800 rounded-bl-sm border border-slate-200 shadow-sm"
                          }`}
                        >
                          <p>{msg.text}</p>
                          <p className={`text-[10px] mt-1 text-right ${msg.fromMe ? "text-slate-500" : "text-slate-400"}`}>
                            {formatMessageTimestamp(msg.sentAt)}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="px-4 py-3 border-t border-slate-100 bg-white shrink-0">
                  <div className="flex items-end gap-3">
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage();
                        }
                      }}
                      placeholder="Type a message..."
                      rows={1}
                      className="flex-1 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all resize-none"
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!input.trim() || sending}
                      className="w-10 h-10 bg-green-600 hover:bg-green-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-colors shrink-0"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center bg-slate-50/50">
                <h2 className="text-3xl font-bold text-slate-300">Messages</h2>
                <p className="text-sm text-slate-400 mt-2">Select a conversation to view chat history</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
