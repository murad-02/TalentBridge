"use client";

import * as React from "react";
import { Search, MoreVertical } from "lucide-react";
import { Avatar, Chip, Input } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Conversation } from "./data";

export type ConversationFilter = "All" | "Unread" | "Starred" | "Archived";
const FILTERS: ConversationFilter[] = ["All", "Unread", "Starred", "Archived"];

export interface ConversationActions {
  onMarkRead: (id: string) => void;
  onStar: (id: string) => void;
  onArchive: (id: string) => void;
  onBlock: (id: string) => void;
  onReport: (id: string) => void;
}

/** Context menu anchored at the pointer (right-click / kebab). */
function ContextMenu({
  conversation,
  x,
  y,
  actions,
  onClose,
}: {
  conversation: Conversation;
  x: number;
  y: number;
  actions: ConversationActions;
  onClose: () => void;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const items: { label: string; run: () => void; danger?: boolean }[] = [
    { label: "Mark as read", run: () => actions.onMarkRead(conversation.id) },
    {
      label: conversation.starred ? "Remove star" : "Star",
      run: () => actions.onStar(conversation.id),
    },
    {
      label: conversation.archived ? "Unarchive" : "Archive",
      run: () => actions.onArchive(conversation.id),
    },
    { label: "Block", run: () => actions.onBlock(conversation.id), danger: true },
    { label: "Report", run: () => actions.onReport(conversation.id), danger: true },
  ];

  return (
    <div
      ref={ref}
      role="menu"
      style={{ top: y, left: x }}
      className="fixed z-50 w-44 rounded-lg border border-border bg-surface p-1 shadow-overlay animate-fade-up [animation-duration:150ms]"
    >
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          role="menuitem"
          onClick={() => {
            item.run();
            onClose();
          }}
          className={cn(
            "flex w-full items-center rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors duration-fast",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-surface",
            item.danger
              ? "text-danger hover:bg-danger-soft"
              : "text-ink-2 hover:bg-surface-2 hover:text-ink",
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function ConversationList({
  conversations,
  activeId,
  onSelect,
  actions,
}: {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  actions: ConversationActions;
}) {
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<ConversationFilter>("All");
  const [menu, setMenu] = React.useState<{ id: string; x: number; y: number } | null>(
    null,
  );

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return conversations.filter((c) => {
      if (filter === "Unread" && !c.unread) return false;
      if (filter === "Starred" && !c.starred) return false;
      if (filter === "Archived" && !c.archived) return false;
      if (filter !== "Archived" && c.archived) return false;
      if (q && !`${c.name} ${c.role} ${c.preview}`.toLowerCase().includes(q))
        return false;
      return true;
    });
  }, [conversations, query, filter]);

  const menuConversation = menu
    ? conversations.find((c) => c.id === menu.id)
    : null;

  function openMenu(e: React.MouseEvent, id: string) {
    e.preventDefault();
    setMenu({ id, x: Math.min(e.clientX, window.innerWidth - 184), y: e.clientY });
  }

  return (
    <div className="flex h-full flex-col">
      {/* Search */}
      <div className="border-b border-border-subtle p-3">
        <div className="relative">
          <Search
            strokeWidth={1.75}
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-2"
            aria-hidden
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search messages"
            aria-label="Search messages"
            className="h-9 pl-9"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <Chip
              key={f}
              asChild
              interactive
              selected={filter === f}
              className="cursor-pointer text-xs"
            >
              <button type="button" onClick={() => setFilter(f)}>
                {f}
              </button>
            </Chip>
          ))}
        </div>
      </div>

      {/* List */}
      <ul className="flex-1 overflow-y-auto">
        {visible.length === 0 && (
          <li className="px-4 py-8 text-center text-sm text-muted">
            No conversations here.
          </li>
        )}
        {visible.map((c) => {
          const active = c.id === activeId;
          return (
            <li key={c.id} className="group/item relative">
              <button
                type="button"
                onClick={() => onSelect(c.id)}
                onContextMenu={(e) => openMenu(e, c.id)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex w-full gap-3 border-l-2 px-3 py-3 text-left transition-colors duration-fast",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink",
                  active
                    ? "border-ink bg-surface-2"
                    : "border-transparent hover:bg-surface-2",
                )}
              >
                <Avatar size="sm" name={c.name} className="mt-0.5" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={cn(
                        "truncate text-sm",
                        c.unread ? "font-semibold text-ink" : "font-medium text-ink",
                      )}
                    >
                      {c.name}
                    </span>
                    <span className="shrink-0 text-xs text-muted">
                      {c.timestamp}
                    </span>
                  </div>
                  <p className="truncate text-xs text-muted">{c.role}</p>
                  <p
                    className={cn(
                      "mt-0.5 truncate text-xs",
                      c.unread ? "text-ink-2" : "text-muted",
                    )}
                  >
                    {c.preview}
                  </p>
                </div>
                {c.unread && (
                  <span
                    className="mt-1.5 size-2 shrink-0 rounded-full bg-accent"
                    aria-label="Unread"
                  />
                )}
              </button>

              {/* Kebab — accessible equivalent of right-click */}
              <button
                type="button"
                onClick={(e) => openMenu(e, c.id)}
                aria-label={`Actions for ${c.name}`}
                className="absolute right-2 top-2 hidden size-7 items-center justify-center rounded-sm text-muted opacity-0 transition-opacity hover:bg-surface hover:text-ink focus-visible:opacity-100 group-hover/item:opacity-100 group-focus-within/item:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:flex"
              >
                <MoreVertical strokeWidth={1.75} className="size-4" />
              </button>
            </li>
          );
        })}
      </ul>

      {menu && menuConversation && (
        <ContextMenu
          conversation={menuConversation}
          x={menu.x}
          y={menu.y}
          actions={actions}
          onClose={() => setMenu(null)}
        />
      )}
    </div>
  );
}
