"use client";

import * as React from "react";
import { Plus, Send, Sparkles } from "lucide-react";
import { Button, Chip } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  conversations as seedConversations,
  promptStarters,
  cannedReply,
  type ChatMessage,
  type Conversation,
} from "./data";
import { useTypewriter } from "./use-typewriter";

/** A left-aligned assistant message; streams in if `stream` is set. */
function AssistantMessage({
  text,
  stream,
}: {
  text: string;
  stream: boolean;
}) {
  const { shown } = useTypewriter(text, stream);
  return (
    <div className="group flex gap-3">
      <span
        className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink"
        aria-hidden
      >
        <Sparkles strokeWidth={1.75} className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="whitespace-pre-wrap text-base leading-relaxed text-ink-2">
          {shown}
        </p>
      </div>
    </div>
  );
}

/** A right-aligned user message in a --surface-2 bubble. */
function UserMessage({ text }: { text: string }) {
  return (
    <div className="group flex justify-end">
      <p className="max-w-[80%] whitespace-pre-wrap rounded-lg bg-surface-2 px-4 py-2.5 text-base leading-relaxed text-ink-2">
        {text}
      </p>
    </div>
  );
}

/** Static three-dot pulse shown while the assistant "thinks" (no bouncing). */
function ThinkingIndicator() {
  return (
    <div className="flex gap-3" aria-label="Coach is responding">
      <span
        className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink"
        aria-hidden
      >
        <Sparkles strokeWidth={1.75} className="size-4" />
      </span>
      <div className="flex items-center gap-1 pt-2" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 animate-pulse-subtle rounded-full bg-muted-2"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export function ChatTab() {
  const [conversations, setConversations] =
    React.useState<Conversation[]>(seedConversations);
  const [activeId, setActiveId] = React.useState(seedConversations[0].id);
  const [draft, setDraft] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  // Message ids that should stream in (only ones created this session).
  const streamingIds = React.useRef<Set<string>>(new Set());

  const active = conversations.find((c) => c.id === activeId)!;
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  // Keep the message list pinned to the newest message.
  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [active.messages.length, thinking]);

  // Auto-grow the textarea up to ~5 lines.
  React.useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [draft]);

  function appendMessage(conversationId: string, message: ChatMessage) {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: [...c.messages, message],
              preview: message.text.slice(0, 64),
            }
          : c,
      ),
    );
  }

  function send(text: string) {
    const value = text.trim();
    if (!value || thinking) return;

    const time = new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
    appendMessage(activeId, {
      id: `u-${Date.now()}`,
      role: "user",
      text: value,
      time,
    });
    setDraft("");
    setThinking(true);

    window.setTimeout(() => {
      const replyId = `a-${Date.now()}`;
      streamingIds.current.add(replyId);
      setThinking(false);
      appendMessage(activeId, {
        id: replyId,
        role: "assistant",
        text: cannedReply,
        time,
      });
    }, 900);
  }

  function newConversation() {
    const id = `c-${Date.now()}`;
    setConversations((prev) => [
      {
        id,
        title: "New conversation",
        preview: "Ask anything about your job search.",
        date: "Today",
        messages: [],
      },
      ...prev,
    ]);
    setActiveId(id);
  }

  return (
    <div className="grid h-[calc(100vh-13rem)] min-h-[480px] grid-cols-1 overflow-hidden rounded-lg border border-border bg-surface md:grid-cols-[220px_1fr]">
      {/* Conversation list */}
      <aside className="hidden flex-col border-r border-border md:flex">
        <div className="p-3">
          <Button
            variant="secondary"
            size="sm"
            className="w-full justify-start"
            onClick={newConversation}
            data-testid="coach-chat-new-conversation"
          >
            <Plus strokeWidth={1.75} />
            New conversation
          </Button>
        </div>
        <ul className="flex-1 overflow-y-auto px-2 pb-2">
          {conversations.map((c) => {
            const isActive = c.id === activeId;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  className={cn(
                    "flex w-full flex-col gap-1 rounded-md border-l-2 px-3 py-2.5 text-left transition-colors duration-fast",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                    isActive
                      ? "border-ink bg-surface-2"
                      : "border-transparent hover:bg-surface-2",
                  )}
                >
                  <span className="truncate text-sm font-medium text-ink">
                    {c.title}
                  </span>
                  <span className="truncate text-xs text-muted">
                    {c.preview}
                  </span>
                  <span className="text-xs text-muted-2">{c.date}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Active conversation */}
      <section className="flex min-w-0 flex-col">
        <header className="border-b border-border-subtle px-5 py-4">
          <h2 className="text-base font-semibold text-ink">Career Coach</h2>
          <p className="text-xs text-muted">
            AI assistant, not a human expert. Sessions are private to you.
          </p>
        </header>

        <div
          ref={scrollRef}
          className="flex-1 space-y-6 overflow-y-auto px-5 py-6"
        >
          {active.messages.length === 0 && !thinking ? (
            <p className="text-sm text-muted">
              Start the conversation, or pick a prompt below.
            </p>
          ) : (
            active.messages.map((m) =>
              m.role === "user" ? (
                <UserMessage key={m.id} text={m.text} />
              ) : (
                <AssistantMessage
                  key={m.id}
                  text={m.text}
                  stream={streamingIds.current.has(m.id)}
                />
              ),
            )
          )}
          {thinking && <ThinkingIndicator />}
        </div>

        {/* Composer */}
        <div className="border-t border-border-subtle px-5 py-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {promptStarters.map((p) => (
              <Chip
                key={p}
                asChild
                interactive
                className="cursor-pointer text-xs"
              >
                <button type="button" onClick={() => send(p)}>
                  {p}
                </button>
              </Chip>
            ))}
          </div>
          <form
            className="flex items-end gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
          >
            <label htmlFor="coach-chat-input" className="sr-only">
              Message the coach
            </label>
            <textarea
              id="coach-chat-input"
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
              placeholder="Ask about interviews, offers, your resume…"
              data-testid="coach-chat-input"
              className="max-h-32 min-h-10 flex-1 resize-none rounded-md border border-border bg-surface px-3 py-2 text-base text-ink-2 placeholder:text-muted-2 transition-colors duration-fast focus:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            />
            <Button
              type="submit"
              size="md"
              disabled={!draft.trim() || thinking}
              aria-label="Send message"
              data-testid="coach-chat-send"
            >
              <Send strokeWidth={1.75} />
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
