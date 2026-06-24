"use client";

import * as React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Link2,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { GenerateDialog } from "./generate-dialog";
import {
  buildDraftOps,
  draftLength,
  draftToHtml,
  scanInclusivity,
  termRegex,
  type GenerateInputs,
  type InclusivityCategory,
  type InclusivityIssue,
} from "./data";

const categoryStyle: Record<InclusivityCategory, string> = {
  Gendered: "bg-accent-soft text-accent-ink",
  Jargon: "bg-surface-2 text-ink-2",
  Aggressive: "bg-warning-soft text-warning",
};

const editorClass = cn(
  "min-h-[280px] px-4 py-3 text-base leading-relaxed text-ink-2 focus:outline-none",
  "[&_h2]:mt-4 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink",
  "[&_h3]:mt-3 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-ink",
  "[&_p]:mt-2",
  "[&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:mt-2 [&_ol]:list-decimal [&_ol]:pl-5",
  "[&_li]:mt-1",
  "[&_a]:text-accent [&_a]:underline",
  "[&_p.is-editor-empty:first-child::before]:text-muted-2 [&_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)] [&_p.is-editor-empty:first-child::before]:float-left [&_p.is-editor-empty:first-child::before]:pointer-events-none [&_p.is-editor-empty:first-child::before]:h-0",
);

function ToolbarButton({
  active,
  onClick,
  label,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-sm transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-surface [&_svg]:size-4",
        active
          ? "bg-ink text-paper"
          : "text-ink-2 hover:bg-surface-2",
      )}
    >
      {children}
    </button>
  );
}

export function DescriptionEditor({
  title,
  html,
  onChange,
}: {
  title: string;
  html: string;
  onChange: (next: { html: string; text: string }) => void;
}) {
  const [issues, setIssues] = React.useState<InclusivityIssue[]>([]);
  const [genOpen, setGenOpen] = React.useState(false);
  const [generated, setGenerated] = React.useState(false);
  const streamRef = React.useRef<number | null>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: false },
      }),
    ],
    content: html || "",
    editorProps: {
      attributes: {
        class: editorClass,
        "data-testid": "job-description-editor",
      },
    },
    onUpdate: ({ editor }) => {
      const nextHtml = editor.getHTML();
      const text = editor.getText();
      onChange({ html: nextHtml, text });
      setIssues(scanInclusivity(text));
    },
  });

  // Tidy up any in-flight stream on unmount.
  React.useEffect(() => {
    return () => {
      if (streamRef.current) window.clearInterval(streamRef.current);
    };
  }, []);

  function syncFromEditor() {
    if (!editor) return;
    const text = editor.getText();
    onChange({ html: editor.getHTML(), text });
    setIssues(scanInclusivity(text));
  }

  function handleGenerate(inputs: GenerateInputs) {
    if (!editor) return;
    const ops = buildDraftOps(title, inputs);
    const total = draftLength(ops);
    setGenerated(true);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      editor.commands.setContent(draftToHtml(ops, total));
      syncFromEditor();
      return;
    }

    let revealed = 0;
    const perTick = Math.max(1, Math.ceil(total / 120)); // ~3s total
    if (streamRef.current) window.clearInterval(streamRef.current);
    streamRef.current = window.setInterval(() => {
      revealed = Math.min(total, revealed + perTick);
      editor.commands.setContent(draftToHtml(ops, revealed));
      if (revealed >= total) {
        if (streamRef.current) window.clearInterval(streamRef.current);
        streamRef.current = null;
        syncFromEditor();
      }
    }, 24);
  }

  function replaceTerm(issue: InclusivityIssue) {
    if (!editor) return;
    const next = editor
      .getHTML()
      .replace(termRegex(issue.term), issue.suggestion);
    editor.commands.setContent(next);
    syncFromEditor();
  }

  function addLink() {
    if (!editor) return;
    const url = window.prompt("Link URL");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().unsetLink().run();
      return;
    }
    editor.chain().focus().setLink({ href: url }).run();
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_260px]">
      {/* Editor */}
      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex items-center gap-1 border-b border-border-subtle px-2 py-1.5">
          <ToolbarButton
            label="Heading 2"
            active={editor?.isActive("heading", { level: 2 })}
            onClick={() =>
              editor?.chain().focus().toggleHeading({ level: 2 }).run()
            }
          >
            <Heading2 strokeWidth={1.75} />
          </ToolbarButton>
          <ToolbarButton
            label="Heading 3"
            active={editor?.isActive("heading", { level: 3 })}
            onClick={() =>
              editor?.chain().focus().toggleHeading({ level: 3 }).run()
            }
          >
            <Heading3 strokeWidth={1.75} />
          </ToolbarButton>
          <span className="mx-1 h-5 w-px bg-border-subtle" aria-hidden />
          <ToolbarButton
            label="Bold"
            active={editor?.isActive("bold")}
            onClick={() => editor?.chain().focus().toggleBold().run()}
          >
            <Bold strokeWidth={1.75} />
          </ToolbarButton>
          <ToolbarButton
            label="Italic"
            active={editor?.isActive("italic")}
            onClick={() => editor?.chain().focus().toggleItalic().run()}
          >
            <Italic strokeWidth={1.75} />
          </ToolbarButton>
          <span className="mx-1 h-5 w-px bg-border-subtle" aria-hidden />
          <ToolbarButton
            label="Bullet list"
            active={editor?.isActive("bulletList")}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
          >
            <List strokeWidth={1.75} />
          </ToolbarButton>
          <ToolbarButton
            label="Numbered list"
            active={editor?.isActive("orderedList")}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          >
            <ListOrdered strokeWidth={1.75} />
          </ToolbarButton>
          <ToolbarButton
            label="Link"
            active={editor?.isActive("link")}
            onClick={addLink}
          >
            <Link2 strokeWidth={1.75} />
          </ToolbarButton>

          <Button
            variant="ghost"
            size="sm"
            className="ml-auto"
            onClick={() => setGenOpen(true)}
            data-testid="job-generate-open"
          >
            <Sparkles strokeWidth={1.75} />
            Generate with AI
          </Button>
        </div>

        <EditorContent editor={editor} />

        {generated && (
          <p className="border-t border-border-subtle px-4 py-2 text-xs text-muted">
            Generated draft — review and edit before posting.
          </p>
        )}
      </div>

      {/* Inclusivity check sidebar */}
      <aside className="space-y-3">
        <div
          className={cn(
            "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors duration-200 ease-ease",
            issues.length === 0
              ? "border-border bg-success-soft text-success"
              : "border-border bg-warning-soft text-warning",
          )}
        >
          {issues.length === 0 ? (
            <>
              <ShieldCheck strokeWidth={1.75} className="size-4" aria-hidden />
              Inclusivity check passed
            </>
          ) : (
            <>
              <AlertTriangle strokeWidth={1.75} className="size-4" aria-hidden />
              {issues.length} {issues.length === 1 ? "issue" : "issues"} found
            </>
          )}
        </div>

        {issues.length > 0 && (
          <ul className="space-y-2">
            {issues.map((issue) => (
              <li
                key={issue.term}
                className="rounded-lg border border-border-subtle p-3"
              >
                <span
                  className={cn(
                    "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                    categoryStyle[issue.category],
                  )}
                >
                  {issue.category}
                </span>
                <p className="mt-2 text-sm text-ink-2">
                  <span className="line-through decoration-muted-2">
                    {issue.term}
                  </span>{" "}
                  → <span className="font-medium text-ink">{issue.suggestion}</span>
                </p>
                <button
                  type="button"
                  onClick={() => replaceTerm(issue)}
                  className="mt-2 text-sm font-medium text-accent underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  Replace
                </button>
              </li>
            ))}
          </ul>
        )}

        {issues.length === 0 && (
          <p className="px-1 text-xs text-muted">
            We check for gendered language, jargon, and aggressive phrasing as
            you write.
          </p>
        )}
      </aside>

      <GenerateDialog
        open={genOpen}
        onOpenChange={setGenOpen}
        onGenerate={handleGenerate}
      />
    </div>
  );
}
