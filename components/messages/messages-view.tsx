"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessagesSquare } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  EmptyState,
  useToast,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { ConversationList, type ConversationActions } from "./conversation-list";
import { ConversationPanel } from "./conversation-panel";
import { ContextPanel } from "./context-panel";
import { conversations as seed, type Conversation } from "./data";

export function MessagesView() {
  const { toast } = useToast();
  const [items, setItems] = React.useState<Conversation[]>(seed);
  const [activeId, setActiveId] = React.useState<string | null>(
    seed.find((c) => !c.archived)?.id ?? seed[0]?.id ?? null,
  );
  // Mobile: which pane is showing. Tablet/mobile: context drawer.
  const [mobilePane, setMobilePane] = React.useState<"list" | "thread">("list");
  const [contextOpen, setContextOpen] = React.useState(false);

  const active = items.find((c) => c.id === activeId) ?? null;

  function selectConversation(id: string) {
    setActiveId(id);
    setMobilePane("thread");
    // Opening a conversation marks it read.
    setItems((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: false } : c)),
    );
  }

  const actions: ConversationActions = {
    onMarkRead: (id) =>
      setItems((prev) =>
        prev.map((c) => (c.id === id ? { ...c, unread: false } : c)),
      ),
    onStar: (id) =>
      setItems((prev) =>
        prev.map((c) => (c.id === id ? { ...c, starred: !c.starred } : c)),
      ),
    onArchive: (id) =>
      setItems((prev) =>
        prev.map((c) => (c.id === id ? { ...c, archived: !c.archived } : c)),
      ),
    onBlock: () => toast({ title: "Conversation blocked", variant: "success" }),
    onReport: () =>
      toast({
        title: "Report submitted",
        description: "Our team will review this conversation.",
        variant: "success",
      }),
  };

  if (items.length === 0) {
    return (
      <div className="flex h-[calc(100vh-9rem)] min-h-[480px] items-center justify-center rounded-lg border border-border bg-surface">
        <EmptyState
          icon={MessagesSquare}
          title="No messages yet"
          description="When recruiters reach out about your applications, you'll see the conversation here."
        />
      </div>
    );
  }

  return (
    <div className="grid h-[calc(100vh-9rem)] min-h-[520px] grid-cols-1 overflow-hidden rounded-lg border border-border bg-surface lg:grid-cols-[280px_1fr] xl:grid-cols-[280px_1fr_320px]">
      {/* Conversation list */}
      <div
        className={cn(
          "flex-col border-r border-border lg:flex",
          mobilePane === "list" ? "flex" : "hidden",
        )}
      >
        <ConversationList
          conversations={items}
          activeId={activeId}
          onSelect={selectConversation}
          actions={actions}
        />
      </div>

      {/* Active conversation */}
      <div
        className={cn(
          "min-w-0 flex-col lg:flex",
          mobilePane === "thread" ? "flex" : "hidden",
        )}
      >
        {active ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2 } }}
              exit={{ opacity: 0, transition: { duration: 0.16 } }}
              className="h-full"
            >
              <ConversationPanel
                conversation={active}
                onBack={() => setMobilePane("list")}
                onOpenContext={() => setContextOpen(true)}
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="flex h-full items-center justify-center">
            <EmptyState
              icon={MessagesSquare}
              title="Select a conversation"
              description="Choose a conversation from the list to read and reply."
            />
          </div>
        )}
      </div>

      {/* Context panel — inline on xl+ */}
      <div className="hidden border-l border-border xl:block">
        {active && <ContextPanel conversation={active} />}
      </div>

      {/* Context panel — drawer below xl */}
      <Drawer open={contextOpen} onOpenChange={setContextOpen}>
        <DrawerContent
          side="right"
          className="w-full max-w-full sm:w-[360px] sm:max-w-[360px]"
          hideClose
        >
          <DrawerTitle className="sr-only">Conversation details</DrawerTitle>
          {active && (
            <ContextPanel
              conversation={active}
              onClose={() => setContextOpen(false)}
            />
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
