"use client";

import { useState } from "react";

interface Message {
  id: number;
  sender: "me" | "them";
  text: string;
  time: string;
}

interface Conversation {
  id: number;
  name: string;
  initials: string;
  bg: string;
  role: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

const CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    name: "Vikram Nair",
    initials: "VN",
    bg: "bg-blue-100 text-blue-700",
    role: "TechVentures Pvt. Ltd.",
    lastMessage: "Can you share the updated wireframes?",
    time: "2m ago",
    unread: 3,
    online: true,
    messages: [
      { id: 1, sender: "them", text: "Hi Rahul, hope you're doing well!", time: "10:00 AM" },
      { id: 2, sender: "me", text: "Hi Vikram! Yes, all good. How can I help?", time: "10:02 AM" },
      { id: 3, sender: "them", text: "I wanted to check in on the dashboard project. How's progress?", time: "10:05 AM" },
      { id: 4, sender: "me", text: "Going well! I've completed the charts and stats components. Working on the filters now.", time: "10:07 AM" },
      { id: 5, sender: "them", text: "Great! Can you share the updated wireframes?", time: "10:30 AM" },
    ],
  },
  {
    id: 2,
    name: "Sneha Reddy",
    initials: "SR",
    bg: "bg-purple-100 text-purple-700",
    role: "StartupLab India",
    lastMessage: "The API is working perfectly now 🎉",
    time: "1h ago",
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: "them", text: "Rahul, I tested the endpoints you deployed last night.", time: "9:00 AM" },
      { id: 2, sender: "them", text: "The API is working perfectly now 🎉", time: "9:01 AM" },
      { id: 3, sender: "me", text: "Amazing! Let me know if you need any adjustments.", time: "9:45 AM" },
    ],
  },
  {
    id: 3,
    name: "Arun Kumar",
    initials: "AK",
    bg: "bg-green-100 text-green-700",
    role: "CloudSoft Solutions",
    lastMessage: "Let's schedule a call for design review",
    time: "Yesterday",
    unread: 1,
    online: false,
    messages: [
      { id: 1, sender: "me", text: "Hi Arun, I've uploaded the Figma designs for the dashboard redesign.", time: "Yesterday 3 PM" },
      { id: 2, sender: "them", text: "Looks good overall. A few tweaks needed on the mobile view.", time: "Yesterday 4 PM" },
      { id: 3, sender: "them", text: "Let's schedule a call for design review", time: "Yesterday 4:05 PM" },
    ],
  },
  {
    id: 4,
    name: "Priya Joshi",
    initials: "PJ",
    bg: "bg-rose-100 text-rose-700",
    role: "FinAnalytics Co.",
    lastMessage: "Payment has been released. Thanks for the work!",
    time: "Apr 28",
    unread: 0,
    online: false,
    messages: [
      { id: 1, sender: "them", text: "Rahul, the data analytics dashboard is exactly what we needed!", time: "Apr 28" },
      { id: 2, sender: "them", text: "Payment has been released. Thanks for the work!", time: "Apr 28" },
      { id: 3, sender: "me", text: "Thank you Priya! It was a great project. Looking forward to working together again.", time: "Apr 28" },
    ],
  },
  {
    id: 5,
    name: "Karan Shah",
    initials: "KS",
    bg: "bg-orange-100 text-orange-700",
    role: "AppWorks Studio",
    lastMessage: "We'll get back to you on the revised scope",
    time: "Apr 20",
    unread: 0,
    online: false,
    messages: [
      { id: 1, sender: "them", text: "Hi Rahul, we need to change the scope of the Flutter project.", time: "Apr 20" },
      { id: 2, sender: "me", text: "What changes are you looking at?", time: "Apr 20" },
      { id: 3, sender: "them", text: "We'll get back to you on the revised scope", time: "Apr 20" },
    ],
  },
];

export default function MessagesPage() {
  const [activeConvId, setActiveConvId] = useState<number>(1);
  const [inputText, setInputText] = useState("");
  const [conversations, setConversations] = useState(CONVERSATIONS);

  const activeConv = conversations.find((c) => c.id === activeConvId)!;

  function sendMessage() {
    if (!inputText.trim()) return;
    const newMsg: Message = {
      id: Date.now(),
      sender: "me",
      text: inputText.trim(),
      time: "Just now",
    };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? { ...c, messages: [...c.messages, newMsg], lastMessage: newMsg.text, time: "Just now" }
          : c
      )
    );
    setInputText("");
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white">
      {/* Sidebar — conversations */}
      <div className="w-80 border-r border-gray-100 flex flex-col shrink-0">
        <div className="p-4 border-b border-gray-100">
          <h1 className="text-lg font-extrabold text-gray-900 mb-3">Messages</h1>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search conversations…"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveConvId(conv.id)}
              className={`w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-gray-50 ${activeConvId === conv.id ? "bg-green-50" : ""}`}
            >
              <div className="relative shrink-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${conv.bg}`}>
                  {conv.initials}
                </div>
                {conv.online && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full ring-2 ring-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <p className={`text-sm font-semibold truncate ${activeConvId === conv.id ? "text-green-700" : "text-gray-900"}`}>
                    {conv.name}
                  </p>
                  <span className="text-xs text-gray-400 shrink-0 ml-2">{conv.time}</span>
                </div>
                <p className="text-xs text-gray-400 truncate">{conv.role}</p>
                <p className="text-xs text-gray-500 truncate mt-0.5">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <span className="shrink-0 w-5 h-5 bg-green-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {conv.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat panel */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat header */}
        <div className="h-16 border-b border-gray-100 px-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${activeConv.bg}`}>
                {activeConv.initials}
              </div>
              {activeConv.online && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full ring-2 ring-white" />
              )}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">{activeConv.name}</p>
              <p className="text-xs text-gray-400">{activeConv.online ? "Online" : "Offline"} · {activeConv.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" title="Video call">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" title="More options">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {activeConv.messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
              {msg.sender === "them" && (
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mr-2 mt-1 ${activeConv.bg}`}>
                  {activeConv.initials[0]}
                </div>
              )}
              <div className={`max-w-xs lg:max-w-md`}>
                <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                  msg.sender === "me"
                    ? "bg-green-600 text-white rounded-br-sm"
                    : "bg-gray-100 text-gray-800 rounded-bl-sm"
                }`}>
                  {msg.text}
                </div>
                <p className={`text-xs text-gray-400 mt-1 ${msg.sender === "me" ? "text-right" : "text-left"}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t border-gray-100 p-4">
          <div className="flex items-end gap-3">
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
            <textarea
              rows={1}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message… (Enter to send)"
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none transition"
            />
            <button
              onClick={sendMessage}
              disabled={!inputText.trim()}
              className="p-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <svg className="w-5 h-5 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
