"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import MessagesPanel from "@/app/components/MessagesPanel";

function SeekerMessagesContent() {
  const searchParams = useSearchParams();
  const conversationId = searchParams.get("conversation");

  return (
    <MessagesPanel
      apiMode="seeker"
      emptyListHint="No messages yet. When an employer messages you, conversations will appear here."
      initialConversationId={conversationId}
    />
  );
}

export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-400">Loading messages…</div>}>
      <SeekerMessagesContent />
    </Suspense>
  );
}
