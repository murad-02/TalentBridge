import { MessagesView } from "@/components/messages/messages-view";

/**
 * Messaging Center (Module 15). Three columns on desktop — conversation list,
 * active thread, and a context panel summarising the job behind the thread.
 * Lives in the persistent job-seeker shell.
 */
export const metadata = {
  title: "Messages — TalentBridge",
};

export default function MessagesPage() {
  return <MessagesView />;
}
