"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  Button,
  Switch,
  Avatar,
  useToast,
} from "@/components/ui";
import type { Profile } from "./data";

const TEMPLATES = ["Classic", "Modern", "Compact", "Editorial"] as const;
type Template = (typeof TEMPLATES)[number];

const COLORS = [
  { key: "ink", label: "Ink", value: "var(--ink)" },
  { key: "grey", label: "Grey", value: "var(--muted)" },
  { key: "accent", label: "Accent blue", value: "var(--accent)" },
  { key: "green", label: "Dark green", value: "var(--success)" },
] as const;

export function ResumeDrawer({
  profile,
  open,
  onOpenChange,
}: {
  profile: Profile;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { toast } = useToast();
  const [template, setTemplate] = React.useState<Template>("Classic");
  const [color, setColor] = React.useState<string>(COLORS[0].value);
  const [includePhoto, setIncludePhoto] = React.useState(false);
  const [includeScores, setIncludeScores] = React.useState(true);
  const [downloading, setDownloading] = React.useState(false);

  function download() {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      toast({
        title: "Resume downloaded",
        description: `${template} template, ready to send.`,
        variant: "success",
      });
    }, 900);
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="w-full max-w-full sm:w-[720px] sm:max-w-[720px]">
        <DrawerHeader className="pr-12">
          <DrawerTitle>Download as PDF</DrawerTitle>
          <DrawerDescription>
            Pick a template and style. The preview updates live.
          </DrawerDescription>
        </DrawerHeader>

        <DrawerBody className="grid gap-6 lg:grid-cols-[240px_1fr]">
          {/* Options */}
          <div className="space-y-6">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-muted">
                Template
              </p>
              <div className="grid grid-cols-2 gap-3">
                {TEMPLATES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTemplate(t)}
                    aria-pressed={template === t}
                    className={cn(
                      "rounded-lg border bg-surface p-1.5 text-left transition-[border-color,box-shadow] duration-fast ease-ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink",
                      template === t
                        ? "border-2 border-ink"
                        : "border-border hover:border-border-strong",
                    )}
                  >
                    <TemplateThumb template={t} />
                    <span className="mt-1.5 block px-0.5 text-xs font-medium text-ink-2">
                      {t}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-muted">
                Accent color
              </p>
              <div className="flex gap-2.5">
                {COLORS.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setColor(c.value)}
                    aria-label={c.label}
                    aria-pressed={color === c.value}
                    className={cn(
                      "inline-flex size-7 items-center justify-center rounded-full ring-offset-2 ring-offset-surface transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink",
                      color === c.value && "ring-2 ring-ink",
                    )}
                  >
                    <span
                      className="size-5 rounded-full"
                      style={{ backgroundColor: c.value }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Toggle
                label="Include photo"
                checked={includePhoto}
                onChange={setIncludePhoto}
              />
              <Toggle
                label="Include match scores"
                checked={includeScores}
                onChange={setIncludeScores}
              />
            </div>
          </div>

          {/* Live preview */}
          <div className="rounded-lg border border-border bg-surface-2 p-4">
            <ResumePreview
              profile={profile}
              template={template}
              color={color}
              includePhoto={includePhoto}
              includeScores={includeScores}
            />
          </div>
        </DrawerBody>

        <DrawerFooter className="justify-end">
          <Button onClick={download} loading={downloading}>
            Download PDF
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-sm text-ink-2">
      {label}
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  );
}

/** A 1:1.4 mini document preview (no real text — abstract lines). */
function TemplateThumb({ template }: { template: Template }) {
  const centered = template === "Modern" || template === "Editorial";
  return (
    <div className="flex aspect-[1/1.4] flex-col gap-1 rounded-sm bg-surface-2 p-2">
      <div
        className={cn(
          "h-1.5 rounded-full bg-border-strong",
          centered ? "mx-auto w-2/3" : "w-1/2",
        )}
      />
      <div
        className={cn(
          "h-1 rounded-full bg-border",
          centered ? "mx-auto w-1/2" : "w-2/3",
        )}
      />
      <div className="mt-1 space-y-1">
        {Array.from({ length: template === "Compact" ? 6 : 4 }).map((_, i) => (
          <div key={i} className="h-0.5 rounded-full bg-border" />
        ))}
      </div>
    </div>
  );
}

function ResumePreview({
  profile,
  template,
  color,
  includePhoto,
  includeScores,
}: {
  profile: Profile;
  template: Template;
  color: string;
  includePhoto: boolean;
  includeScores: boolean;
}) {
  const centered = template === "Modern" || template === "Editorial";
  return (
    <div className="mx-auto aspect-[1/1.32] w-full max-w-sm overflow-hidden rounded-md bg-surface p-6 shadow-card">
      <div className={cn(centered && "text-center")}>
        <div
          className={cn(
            "flex items-center gap-3",
            centered && "flex-col gap-2",
          )}
        >
          {includePhoto && (
            <Avatar name={profile.name} size="md" className="size-12" />
          )}
          <div className={cn(centered && "text-center")}>
            <h3
              className={cn(
                "font-bold tracking-tight",
                template === "Editorial" ? "text-xl" : "text-lg",
              )}
              style={{ color }}
            >
              {profile.name}
            </h3>
            <p className="text-xs text-muted">{profile.headline}</p>
            <p className="text-[10px] text-muted-2">{profile.location}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-3 text-left">
        <Block color={color} heading="About">
          <p className="line-clamp-3 text-[10px] leading-relaxed text-ink-2">
            {profile.about}
          </p>
        </Block>

        <Block color={color} heading="Experience">
          <div className="space-y-1.5">
            {profile.experience.slice(0, 2).map((e) => (
              <div key={e.id}>
                <p className="text-[10px] font-semibold text-ink">
                  {e.title} · {e.org}
                </p>
                <p className="text-[9px] text-muted-2">
                  {e.start} – {e.current ? "Present" : e.end}
                </p>
              </div>
            ))}
          </div>
        </Block>

        <Block color={color} heading="Skills">
          <p className="text-[10px] text-ink-2">
            {profile.skills.slice(0, 6).map((s) => s.name).join(" · ")}
          </p>
          {includeScores && (
            <p className="mt-1 text-[9px] text-muted">
              Verified: {profile.skills.filter((s) => s.verified).length} skills
            </p>
          )}
        </Block>
      </div>
    </div>
  );
}

function Block({
  heading,
  color,
  children,
}: {
  heading: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p
        className="mb-1 text-[9px] font-bold uppercase tracking-widest"
        style={{ color }}
      >
        {heading}
      </p>
      {children}
    </div>
  );
}
