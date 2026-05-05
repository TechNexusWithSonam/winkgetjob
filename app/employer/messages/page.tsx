"use client";

import { useState } from "react";

interface Message {
  id: number;
  text: string;
  time: string;
  fromMe: boolean;
}

interface Conversation {
  id: number;
  name: string;
  initials: string;
  avatarColor: string;
  role: string;
  jobTitle: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

const CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    initials: "RS",
    avatarColor: "bg-green-600",
    role: "React Developer",
    jobTitle: "E-commerce React App",
    lastMessage: "I'll have the checkout flow ready by Friday.",
    lastTime: "10:42 AM",
    unread: 2,
    online: true,
    messages: [
      { id: 1, text: "Hi Rahul, how's the checkout flow coming along?", time: "10:00 AM", fromMe: true },
      { id: 2, text: "Going well! I've finished the cart logic and am working on the payment integration now.", time: "10:15 AM", fromMe: false },
      { id: 3, text: "Great! Will the Razorpay integration be done by EOD?", time: "10:30 AM", fromMe: true },
      { id: 4, text: "Yes, should be done by 5 PM. I'll share the demo link once it's up.", time: "10:38 AM", fromMe: false },
      { id: 5, text: "I'll have the checkout flow ready by Friday.", time: "10:42 AM", fromMe: false },
    ],
  },
  {
    id: 2,
    name: "Priya Mehta",
    initials: "PM",
    avatarColor: "bg-indigo-500",
    role: "Python Developer",
    jobTitle: "Backend API (Django)",
    lastMessage: "Sent you the API docs. Please review when you get a chance.",
    lastTime: "Yesterday",
    unread: 1,
    online: false,
    messages: [
      { id: 1, text: "Priya, can you share the API documentation for the user endpoints?", time: "Yesterday 3:00 PM", fromMe: true },
      { id: 2, text: "Sure! Let me compile that and send it over.", time: "Yesterday 3:15 PM", fromMe: false },
      { id: 3, text: "Sent you the API docs. Please review when you get a chance.", time: "Yesterday 4:00 PM", fromMe: false },
    ],
  },
  {
    id: 3,
    name: "Pooja Desai",
    initials: "PD",
    avatarColor: "bg-pink-500",
    role: "UI/UX Designer",
    jobTitle: "Product Designer (UI/UX)",
    lastMessage: "The new Figma frames are ready for review.",
    lastTime: "Mon",
    unread: 0,
    online: true,
    messages: [
      { id: 1, text: "Pooja, we need to revise the onboarding flow based on the latest feedback.", time: "Mon 11:00 AM", fromMe: true },
      { id: 2, text: "Got it. I'll create 2 variants — one minimal and one with illustrations.", time: "Mon 11:20 AM", fromMe: false },
      { id: 3, text: "Perfect. Can you have them ready by Wednesday?", time: "Mon 11:25 AM", fromMe: true },
      { id: 4, text: "The new Figma frames are ready for review.", time: "Mon 2:00 PM", fromMe: false },
    ],
  },
  {
    id: 4,
    name: "Arjun Kapoor",
    initials: "AK",
    avatarColor: "bg-cyan-600",
    role: "DevOps Engineer",
    jobTitle: "DevOps & Cloud Engineer",
    lastMessage: "The Kubernetes cluster is up and running.",
    lastTime: "Sun",
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: "Arjun, what's the status of the staging environment?", time: "Sun 9:00 AM", fromMe: true },
      { id: 2, text: "Setting up the EKS cluster now. Should be live in an hour.", time: "Sun 9:15 AM", fromMe: false },
      { id: 3, text: "The Kubernetes cluster is up and running.", time: "Sun 10:10 AM", fromMe: false },
    ],
  },
];

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS);
  const [activeId, setActiveId] = useState<number>(1);
  const [input, setInput] = useState("");
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");

  const active = conversations.find((c) => c.id === activeId)!;

  function selectConversation(id: number) {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
    setActiveId(id);
    setMobileView("chat");
  }

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== activeId) return c;
        return {
          ...c,
          lastMessage: text,
          lastTime: now,
          messages: [...c.messages, { id: Date.now(), text, time: now, fromMe: true }],
        };
      })
    );
    setInput("");
  }

  const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0);

  return (
    <div className="max-w-[1200px]">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Messages</h1>
          <p className="text-sm text-slate-400 mt-0.5">{totalUnread > 0 ? `${totalUnread} unread message${totalUnread > 1 ? "s" : ""}` : "All caught up"}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden" style={{ height: "calc(100vh - 220px)", minHeight: "480px" }}>
        <div className="flex h-full">
          {/* Conversation List */}
          <div className={`w-full sm:w-80 border-r border-slate-100 flex flex-col shrink-0 ${mobileView === "chat" ? "hidden sm:flex" : "flex"}`}>
            {/* Search */}
            <div className="p-3 border-b border-slate-100">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                />
              </div>
            </div>

            {/* Conversations */}
            <div className="flex-1 overflow-y-auto">
              {conversations.map((c) => (
                <button
                  key={c.id}
                  onClick={() => selectConversation(c.id)}
                  className={`w-full flex items-start gap-3 px-4 py-3.5 hover:bg-slate-50 transition-colors border-b border-slate-50 text-left ${
                    activeId === c.id ? "bg-green-50 border-l-2 border-l-green-500" : ""
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div className={`w-10 h-10 rounded-xl ${c.avatarColor} flex items-center justify-center text-white font-bold text-sm`}>
                      {c.initials}
                    </div>
                    {c.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full ring-2 ring-white" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <p className="text-sm font-semibold text-slate-900 truncate">{c.name}</p>
                      <span className="text-xs text-slate-400 shrink-0 ml-2">{c.lastTime}</span>
                    </div>
                    <p className="text-xs text-slate-400 truncate mb-0.5">{c.jobTitle}</p>
                    <p className="text-xs text-slate-500 truncate">{c.lastMessage}</p>
                  </div>

                  {c.unread > 0 && (
                    <span className="w-5 h-5 bg-green-500 text-white text-xs font-bold rounded-full flex items-center justify-center shrink-0 mt-1">
                      {c.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Panel */}
          <div className={`flex-1 flex flex-col min-w-0 ${mobileView === "list" ? "hidden sm:flex" : "flex"}`}>
            {/* Chat header */}
            <div className="h-16 flex items-center gap-3 px-5 border-b border-slate-100 shrink-0">
              <button
                onClick={() => setMobileView("list")}
                className="sm:hidden p-1.5 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="relative shrink-0">
                <div className={`w-10 h-10 rounded-xl ${active.avatarColor} flex items-center justify-center text-white font-bold text-sm`}>
                  {active.initials}
                </div>
                {active.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full ring-2 ring-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900 text-sm">{active.name}</p>
                <p className="text-xs text-slate-400">{active.role} · {active.online ? "Online" : "Offline"}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </button>
                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Job tag */}
            <div className="px-5 py-2 bg-slate-50 border-b border-slate-100">
              <p className="text-xs text-slate-500">
                Re: <span className="font-semibold text-slate-700">{active.jobTitle}</span>
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {active.messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.fromMe ? "justify-end" : "justify-start"}`}>
                  {!msg.fromMe && (
                    <div className={`w-7 h-7 rounded-lg ${active.avatarColor} flex items-center justify-center text-white text-xs font-bold shrink-0 mr-2 mt-1`}>
                      {active.initials}
                    </div>
                  )}
                  <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.fromMe
                      ? "bg-green-600 text-white rounded-br-sm"
                      : "bg-slate-100 text-slate-800 rounded-bl-sm"
                  }`}>
                    <p>{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${msg.fromMe ? "text-green-200 text-right" : "text-slate-400"}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-slate-100 bg-white">
              <div className="flex items-end gap-3">
                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                  </svg>
                </button>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                  placeholder="Type a message..."
                  rows={1}
                  className="flex-1 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all resize-none"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  className="w-10 h-10 bg-green-600 hover:bg-green-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-colors shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
