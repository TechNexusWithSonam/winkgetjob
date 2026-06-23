"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import MessagesPanel from "@/app/components/MessagesPanel";

function EmployerMessagesContent() {
  const searchParams = useSearchParams();
  const conversationId = searchParams.get("conversation");

  return (
    <MessagesPanel
      apiMode="employer"
      emptyListHint="No messages yet. Message a freelancer from their profile."
      initialConversationId={conversationId}
    />
  );
}

export default function EmployerMessagesPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-400">Loading messages…</div>}>
      <EmployerMessagesContent />
    </Suspense>
  );
}
