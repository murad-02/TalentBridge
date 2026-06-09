"use client";

import * as React from "react";
import {
  ArrowRight,
  Bell,
  Briefcase,
  Download,
  Inbox,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
  Checkbox,
  Chip,
  DataTable,
  type Column,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  EmptyState,
  FieldHint,
  Input,
  Label,
  PageHeader,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ThemeToggle,
  Tooltip,
  useToast,
} from "@/components/ui";

/* ---------- layout helpers (local to this showcase) ---------- */

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-ink">{title}</h2>
        {description && (
          <p className="mt-1.5 max-w-reading text-base text-muted leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

function Row({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8 last:mb-0">
      {label && (
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted">
          {label}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  );
}

/* ---------- color tokens ---------- */

const surfaceTokens = [
  ["--paper", "paper"],
  ["--surface", "surface"],
  ["--surface-2", "surface-2"],
  ["--border", "border"],
  ["--border-subtle", "border-subtle"],
  ["--border-strong", "border-strong"],
];
const inkTokens = [
  ["--ink", "ink"],
  ["--ink-2", "ink-2"],
  ["--muted", "muted"],
  ["--muted-2", "muted-2"],
];
const accentTokens = [
  ["--accent", "accent"],
  ["--accent-hover", "accent-hover"],
  ["--accent-soft", "accent-soft"],
];
const semanticTokens = [
  ["--success", "success"],
  ["--success-soft", "success-soft"],
  ["--warning", "warning"],
  ["--warning-soft", "warning-soft"],
  ["--danger", "danger"],
  ["--danger-soft", "danger-soft"],
];

function Swatch({ token, name }: { token: string; name: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="h-14 w-full rounded-lg border border-border"
        style={{ backgroundColor: `var(${token})` }}
      />
      <span className="text-xs font-medium text-ink">{name}</span>
      <span className="font-mono text-xs text-muted">{token}</span>
    </div>
  );
}

function SwatchGrid({ tokens }: { tokens: string[][] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {tokens.map(([token, name]) => (
        <Swatch key={token} token={token} name={name} />
      ))}
    </div>
  );
}

/* ---------- data table sample ---------- */

type Applicant = {
  id: number;
  name: string;
  role: string;
  stage: "Applied" | "Reviewing" | "Interview" | "Offer";
  days: number;
};

const applicants: Applicant[] = [
  { id: 1, name: "Dana Whitmore", role: "Staff Engineer", stage: "Interview", days: 3 },
  { id: 2, name: "Leon Park", role: "Product Designer", stage: "Reviewing", days: 6 },
  { id: 3, name: "Amara Osei", role: "Data Scientist", stage: "Offer", days: 1 },
  { id: 4, name: "Tomás Rivera", role: "Frontend Engineer", stage: "Applied", days: 9 },
];

const stageVariant: Record<
  Applicant["stage"],
  "default" | "warning" | "accent" | "success"
> = {
  Applied: "default",
  Reviewing: "warning",
  Interview: "accent",
  Offer: "success",
};

const columns: Column<Applicant>[] = [
  {
    key: "name",
    header: "Candidate",
    sortValue: (r) => r.name,
    cell: (r) => (
      <div className="flex items-center gap-3">
        <Avatar size="sm" name={r.name} />
        <span className="font-medium text-ink">{r.name}</span>
      </div>
    ),
  },
  { key: "role", header: "Role", sortValue: (r) => r.role, cell: (r) => r.role },
  {
    key: "stage",
    header: "Stage",
    sortValue: (r) => r.stage,
    cell: (r) => <Badge variant={stageVariant[r.stage]}>{r.stage}</Badge>,
  },
  {
    key: "days",
    header: "Days open",
    align: "right",
    sortValue: (r) => r.days,
    cell: (r) => <span className="font-mono tabular-nums">{r.days}</span>,
  },
];

/* ---------- page ---------- */

export default function DesignSystemPage() {
  const { toast } = useToast();
  const [progress, setProgress] = React.useState(78);
  const [loading, setLoading] = React.useState(false);

  return (
    <div className="min-h-screen bg-paper">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* Corner theme toggle — §1.3 companion dark theme */}
      <div className="fixed right-6 top-6 z-50">
        <ThemeToggle />
      </div>

      <main id="main" className="mx-auto max-w-container px-6 py-16">
        <header className="mb-4">
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            TalentBridge — Module 1
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-ink">
            Design system
          </h1>
          <p className="mt-2 max-w-reading text-lg text-muted leading-relaxed">
            The visual contract. Every component, every variant — restrained,
            editorial, content-first. Toggle the theme in the corner to verify
            both palettes.
          </p>
        </header>

        {/* TYPOGRAPHY */}
        <Section
          id="typography"
          title="Typography"
          description="Inter for everything, JetBrains Mono for numeric and code. Headings cap at 48px on desktop."
        >
          <div className="space-y-4">
            <p className="text-5xl font-bold tracking-tight text-ink">
              Hero heading — text-5xl / 700
            </p>
            <p className="text-4xl font-bold tracking-tight text-ink">
              Hero secondary — text-4xl / 700
            </p>
            <p className="text-3xl font-bold tracking-tight text-ink">
              Page heading — text-3xl / 700
            </p>
            <p className="text-2xl font-semibold text-ink">
              Section heading — text-2xl / 600
            </p>
            <p className="text-xl font-semibold text-ink">
              Small heading — text-xl / 600
            </p>
            <p className="text-lg text-ink-2">Sub-heading — text-lg / 400</p>
            <p className="max-w-reading text-base text-ink-2 leading-relaxed">
              Body — text-base / 400. The interface should feel like reading a
              well-designed newspaper or working in a high-end professional
              tool. Restrained, confident, content-first.
            </p>
            <p className="text-sm text-muted">
              Secondary UI text — text-sm / 400, --muted.
            </p>
            <p className="text-xs font-medium uppercase tracking-widest text-muted">
              Caption label — text-xs / 500 uppercase
            </p>
            <p className="font-mono text-sm text-ink-2">
              Mono — 12% interview rate · $145,000 · 2026-06-08
            </p>
          </div>
        </Section>

        {/* COLOR */}
        <Section
          id="color"
          title="Color"
          description="Exact tokens from §1.3 as CSS variables. Pages live on --paper, cards on --surface."
        >
          <div className="space-y-8">
            <Row label="Surfaces & borders">
              <div className="w-full">
                <SwatchGrid tokens={surfaceTokens} />
              </div>
            </Row>
            <Row label="Ink & text">
              <div className="w-full">
                <SwatchGrid tokens={inkTokens} />
              </div>
            </Row>
            <Row label="Accent — used sparingly">
              <div className="w-full">
                <SwatchGrid tokens={accentTokens} />
              </div>
            </Row>
            <Row label="Semantic — chips only">
              <div className="w-full">
                <SwatchGrid tokens={semanticTokens} />
              </div>
            </Row>
          </div>
        </Section>

        {/* BUTTONS */}
        <Section
          id="buttons"
          title="Buttons"
          description="One CTA color per screen. Primary is --ink; secondary is outlined. 6–8px radius, never pills."
        >
          <Row label="Variants — medium">
            <Button variant="primary">Browse jobs</Button>
            <Button variant="secondary">For employers</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="danger">Delete account</Button>
          </Row>
          <Row label="Sizes">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Row>
          <Row label="With icons">
            <Button>
              <Plus /> Add experience
            </Button>
            <Button variant="secondary">
              Continue <ArrowRight />
            </Button>
            <Button variant="ghost">
              <Download /> Export
            </Button>
          </Row>
          <Row label="States">
            <Button disabled>Disabled</Button>
            <Button
              loading={loading}
              onClick={() => {
                setLoading(true);
                setTimeout(() => setLoading(false), 1600);
              }}
            >
              Submit application
            </Button>
          </Row>
        </Section>

        {/* FORMS */}
        <Section
          id="forms"
          title="Forms"
          description="Every input has a visible label. Errors appear on blur or submit, never on every keystroke."
        >
          <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="email">Work email</Label>
              <Input id="email" type="email" placeholder="you@company.com" />
              <FieldHint>We&apos;ll never share this address.</FieldHint>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="salary" optional>
                Salary expectation
              </Label>
              <Input id="salary" inputMode="numeric" placeholder="145,000" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="err">Phone</Label>
              <Input id="err" invalid defaultValue="not-a-number" />
              <FieldHint error>Enter a valid phone number.</FieldHint>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="role">Role type</Label>
              <Select>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select a role type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="part">Part-time</SelectItem>
                  <SelectItem value="intern">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="bio">What you did</Label>
              <Textarea
                id="bio"
                rows={4}
                placeholder="One short paragraph about your most recent role."
              />
            </div>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-muted">
                Checkbox
              </p>
              <label className="flex items-center gap-2.5 text-sm text-ink-2">
                <Checkbox defaultChecked /> Remember this device
              </label>
              <label className="flex items-center gap-2.5 text-sm text-ink-2">
                <Checkbox /> Email me about new matches
              </label>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-muted">
                Radio
              </p>
              <RadioGroup defaultValue="remote">
                <label className="flex items-center gap-2.5 text-sm text-ink-2">
                  <RadioGroupItem value="remote" /> Remote
                </label>
                <label className="flex items-center gap-2.5 text-sm text-ink-2">
                  <RadioGroupItem value="hybrid" /> Hybrid
                </label>
                <label className="flex items-center gap-2.5 text-sm text-ink-2">
                  <RadioGroupItem value="onsite" /> On-site
                </label>
              </RadioGroup>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-muted">
                Switch
              </p>
              <label className="flex items-center gap-3 text-sm text-ink-2">
                <Switch defaultChecked /> Stealth mode
              </label>
              <label className="flex items-center gap-3 text-sm text-ink-2">
                <Switch /> Open to relocation
              </label>
            </div>
          </div>
        </Section>

        {/* BADGES, CHIPS, AVATARS */}
        <Section
          id="badges"
          title="Badges, chips & avatars"
          description="Status colors live only in small chips. Pills are reserved for chips and tags — never buttons."
        >
          <Row label="Badges">
            <Badge>Default</Badge>
            <Badge variant="accent">Interview</Badge>
            <Badge variant="success">Offer</Badge>
            <Badge variant="warning">Reviewing</Badge>
            <Badge variant="danger">Closed</Badge>
          </Row>
          <Row label="Chips — selectable & removable">
            <Chip interactive selected>
              React
            </Chip>
            <Chip interactive>TypeScript</Chip>
            <Chip interactive>Node.js</Chip>
            <Chip onRemove={() => toast({ title: "Removed GraphQL" })}>
              GraphQL
            </Chip>
          </Row>
          <Row label="Avatars">
            <Avatar size="sm" name="Dana Whitmore" />
            <Avatar size="md" name="Leon Park" />
            <Avatar size="lg" name="Amara Osei" />
            <Avatar
              size="lg"
              name="With image"
              src="https://i.pravatar.cc/96?img=12"
            />
          </Row>
        </Section>

        {/* CARDS */}
        <Section
          id="cards"
          title="Cards"
          description="1px --border, no shadow. Interactive cards gain --border-strong and a subtle shadow on hover."
        >
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Static card</CardTitle>
                <CardDescription>
                  Default treatment with header, body, and footer.
                </CardDescription>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-ink-2 leading-relaxed">
                  Cards live on --surface and never carry a shadow at rest.
                </p>
              </CardBody>
              <CardFooter>
                <Button size="sm">Primary</Button>
                <Button size="sm" variant="ghost">
                  Dismiss
                </Button>
              </CardFooter>
            </Card>

            <Card interactive>
              <CardBody className="flex items-start gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-surface-2 text-ink">
                  <Briefcase className="size-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="font-semibold text-ink">Interactive card</p>
                  <p className="mt-1 text-sm text-muted leading-relaxed">
                    Hover me — border strengthens and a quiet shadow appears.
                    Scale tops out at 1.01.
                  </p>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-ink">Match score</p>
                  <Badge variant="accent">New today</Badge>
                </div>
                <p className="font-mono text-3xl font-bold text-ink tabular-nums">
                  92%
                </p>
                <Progress value={92} />
              </CardBody>
            </Card>
          </div>
        </Section>

        {/* FEEDBACK */}
        <Section
          id="feedback"
          title="Feedback"
          description="Skeletons over spinners. Toasts in the corner. Tooltips appear deliberately (300ms)."
        >
          <Row label="Progress">
            <div className="w-full max-w-md space-y-3">
              <Progress value={progress} />
              <div className="flex items-center gap-3">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setProgress((p) => Math.max(0, p - 10))}
                >
                  -10
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setProgress((p) => Math.min(100, p + 10))}
                >
                  +10
                </Button>
                <span className="font-mono text-sm text-muted tabular-nums">
                  {progress}%
                </span>
              </div>
            </div>
          </Row>

          <Row label="Skeleton">
            <Card className="w-full max-w-md">
              <CardBody className="flex items-center gap-4">
                <Skeleton className="size-12 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-1/3" />
                </div>
              </CardBody>
            </Card>
          </Row>

          <Row label="Toasts">
            <Button
              variant="secondary"
              onClick={() =>
                toast({
                  title: "Application submitted",
                  description: "We notified the hiring team.",
                  variant: "success",
                })
              }
            >
              Success toast
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast({
                  title: "Resume is large",
                  description: "Consider trimming it under 2 MB.",
                  variant: "warning",
                })
              }
            >
              Warning toast
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast({
                  title: "We couldn't reach the server",
                  description: "Check your connection and try again.",
                  variant: "danger",
                })
              }
            >
              Error toast
            </Button>
          </Row>

          <Row label="Tooltip & dialog & drawer">
            <Tooltip content="Notifications">
              <Button variant="ghost" size="sm" aria-label="Notifications">
                <Bell />
              </Button>
            </Tooltip>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary">Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Withdraw application</DialogTitle>
                  <DialogDescription>
                    This removes your application from the hiring team&apos;s
                    queue. You can re-apply later.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost">Keep it</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button variant="danger">
                      <Trash2 /> Withdraw
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="secondary">Open drawer</Button>
              </DrawerTrigger>
              <DrawerContent side="right">
                <DrawerHeader>
                  <DrawerTitle>Filters</DrawerTitle>
                  <DrawerDescription>
                    Narrow the job list to what matters to you.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody className="space-y-4">
                  <label className="flex items-center gap-2.5 text-sm text-ink-2">
                    <Checkbox defaultChecked /> Remote only
                  </label>
                  <label className="flex items-center gap-2.5 text-sm text-ink-2">
                    <Checkbox /> Posted this week
                  </label>
                  <label className="flex items-center gap-2.5 text-sm text-ink-2">
                    <Checkbox /> Verified employers
                  </label>
                </DrawerBody>
                <DrawerFooter>
                  <DrawerClose asChild>
                    <Button className="w-full">Apply filters</Button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </Row>

          <Row label="Empty state">
            <div className="w-full max-w-lg">
              <EmptyState
                icon={Inbox}
                title="No applications yet"
                description="Browse open roles to get started. We'll track every application here."
                action={
                  <Button>
                    <Search /> Browse jobs
                  </Button>
                }
              />
            </div>
          </Row>
        </Section>

        {/* NAVIGATION */}
        <Section
          id="navigation"
          title="Navigation"
          description="Tabs use an underline indicator — no rounded background pills."
        >
          <Tabs defaultValue="best" className="max-w-xl">
            <TabsList>
              <TabsTrigger value="best">Best matches</TabsTrigger>
              <TabsTrigger value="new">New today</TabsTrigger>
              <TabsTrigger value="saved">Saved</TabsTrigger>
            </TabsList>
            <TabsContent value="best">
              <p className="text-sm text-ink-2 leading-relaxed">
                Roles ranked by how well they fit your profile and preferences.
              </p>
            </TabsContent>
            <TabsContent value="new">
              <p className="text-sm text-ink-2 leading-relaxed">
                Fresh listings posted in the last 24 hours.
              </p>
            </TabsContent>
            <TabsContent value="saved">
              <p className="text-sm text-ink-2 leading-relaxed">
                Roles you bookmarked to revisit.
              </p>
            </TabsContent>
          </Tabs>
        </Section>

        {/* DATA TABLE */}
        <Section
          id="table"
          title="Data table"
          description="Sortable columns, sticky header, zebra rows on --surface-2. Click a header to sort."
        >
          <DataTable
            columns={columns}
            data={applicants}
            rowKey={(r) => r.id}
            caption="Sample candidate pipeline"
            onRowClick={(r) =>
              toast({ title: r.name, description: `${r.role} · ${r.stage}` })
            }
          />
        </Section>

        {/* PAGE HEADER */}
        <Section
          id="page-header"
          title="Page header"
          description="Title, description, and an optional actions row — reused at the top of authenticated pages."
        >
          <PageHeader
            title="Applications"
            description="Track every role you've applied to and where it stands."
            actions={
              <>
                <Button variant="secondary">
                  <Download /> Export
                </Button>
                <Button>
                  <Plus /> New application
                </Button>
              </>
            }
          />
        </Section>

        <footer className="border-t border-border py-10">
          <p className="text-sm text-muted">
            TalentBridge design system · Module 1 · Light and dark themes
            verified.
          </p>
        </footer>
      </main>
    </div>
  );
}
