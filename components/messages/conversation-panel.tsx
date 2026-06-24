"use client";

import * as React from "react";
import { ArrowLeft, Paperclip, Send, PanelRight } from "lucide-react";
import { Avatar, Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { cannedReply, type Conversation, type Message } from "./data";

/** Subtle three-dot typing indicator — 1.2s opacity loop, never bouncy. */
function TypingIndicator({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3" aria-label={`${name} is typing`}>
      <span className="flex items-center gap-1 pl-9" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-muted-2 motion-safe:animate-pulse-subtle"
            style={{ animationDuration: "1.2s", animationDelay: `${i * 200}ms` }}
          />
        ))}
      </span>
    </div>
  );
}

function MessageRow({
  message,
  name,
  isNew,
}: {
  message: Message;
  name: string;
  isNew: boolean;
}) {
  const anim = isNew ? "motion-safe:animate-fade-up" : "";

  if (message.from === "system") {
    return (
      <div className={cn("py-1 text-center", anim)}>
        <span className="text-xs text-muted">{message.text}</span>
      </div>
    );
  }

  if (message.from === "me") {
    return (
      <div className={cn("flex justify-end", anim)}>
        <p className="max-w-[78%] rounded-lg bg-surface-2 px-4 py-2.5 text-sm leading-relaxed text-ink-2">
          {message.text}
        </p>
      </div>
    );
  }

  return (
    <div className={cn("flex gap-3", anim)}>
      <Avatar size="sm" name={name} className="mt-0.5 shrink-0" />
      <p className="max-w-[78%] text-sm leading-relaxed text-ink-2">
        {message.text}
      </p>
    </div>
  );
}

export function ConversationPanel({
  conversation,
  onBack,
  onOpenContext,
}: {
  conversation: Conversation;
  onBack?: () => void;
  onOpenContext?: () => void;
}) {
  const [messages, setMessages] = React.useState<Message[]>(conversation.messages);
  const [draft, setDraft] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const newIds = React.useRef<Set<string>>(new Set());
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  // Reset the thread when switching conversations.
  React.useEffect(() => {
    setMessages(conversation.messages);
    setDraft("");
    setTyping(false);
    newIds.current = new Set();
  }, [conversation.id, conversation.messages]);

  // Keep pinned to the newest message.
  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, typing]);

  React.useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [draft]);

  function send(text: string) {
    const value = text.trim();
    if (!value || typing) return;
    const time = new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
    const id = `me-${Date.now()}`;
    newIds.current.add(id);
    setMessages((prev) => [
      ...prev,
      { id, from: "me", text: value, time, day: "Today" },
    ]);
    setDraft("");
    setTyping(true);

    window.setTimeout(() => {
      const replyId = `them-${Date.now()}`;
      newIds.current.add(replyId);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: replyId, from: "them", text: cannedReply, time, day: "Today" },
      ]);
    }, 1400);
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <header className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to conversations"
            className="-ml-1 inline-flex size-8 items-center justify-center rounded-sm text-ink-2 transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink lg:hidden"
          >
            <ArrowLeft strokeWidth={1.75} className="size-5" />
          </button>
        )}
        <Avatar size="sm" name={conversation.name} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink">
            {conversation.name}
          </p>
          <span className="inline-flex max-w-full truncate rounded-full bg-surface-2 px-2 py-0.5 text-xs text-muted">
            {conversation.context}
          </span>
        </div>
        {onOpenContext && (
          <button
            type="button"
            onClick={onOpenContext}
            aria-label="Open details"
            className="inline-flex size-8 items-center justify-center rounded-sm text-ink-2 transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink xl:hidden"
          >
            <PanelRight strokeWidth={1.75} className="size-5" />
          </button>
        )}
      </header>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5">
        {messages.map((m, i) => {
          const prev = messages[i - 1];
          const showDivider = !prev || prev.day !== m.day;
          return (
            <React.Fragment key={m.id}>
              {showDivider && (
                <div className="flex items-center gap-3 py-2">
                  <span className="h-px flex-1 bg-border" />
                  <span className="text-xs font-medium text-muted">{m.day}</span>
                  <span className="h-px flex-1 bg-border" />
                </div>
              )}
              <MessageRow
                message={m}
                name={conversation.name}
                isNew={newIds.current.has(m.id)}
              />
            </React.Fragment>
          );
        })}
        {typing && <TypingIndicator name={conversation.name} />}
      </div>

      {/* Composer */}
      <div className="border-t border-border-subtle px-4 py-3">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {conversation.quickReplies.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => send(q)}
              className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink-2 transition-colors duration-fast hover:border-border-strong hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              {q}
            </button>
          ))}
        </div>
        <form
          className="flex items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <button
            type="button"
            aria-label="Attach file"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <Paperclip strokeWidth={1.75} className="size-5" />
          </button>
          <label htmlFor="message-input" className="sr-only">
            Write a message
          </label>
          <textarea
            id="message-input"
            ref={textareaRef}
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(draft);
              }
            }}
            placeholder="Write a message"
            className="max-h-32 min-h-10 flex-1 resize-none rounded-md border border-border bg-surface px-3 py-2 text-base text-ink-2 placeholder:text-muted-2 transition-colors duration-fast focus:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          />
          <Button
            type="submit"
            size="md"
            disabled={!draft.trim() || typing}
            aria-label="Send message"
          >
            <Send strokeWidth={1.75} />
          </Button>
        </form>
      </div>
    </div>
  );
}
