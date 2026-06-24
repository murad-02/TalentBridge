"use client";

import * as React from "react";
import { Button, Card, Input, Label } from "@/components/ui";
import { cn } from "@/lib/utils";
import { skillsGap } from "./data";

export function SkillsGapTab() {
  const [target, setTarget] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const haveSet = new Set(skillsGap.have);

  return (
    <div className="mx-auto max-w-reading space-y-6">
      <Card>
        <Card.Body>
          <form
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
            onSubmit={(e) => {
              e.preventDefault();
              if (target.trim()) setSubmitted(true);
            }}
          >
            <div className="flex-1 space-y-2">
              <Label htmlFor="sg-role">Tell us a role you want</Label>
              <Input
                id="sg-role"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="e.g. Senior Product Designer"
                data-testid="coach-skillsgap-role"
              />
            </div>
            <Button
              type="submit"
              disabled={!target.trim()}
              data-testid="coach-skillsgap-submit"
            >
              Compare skills
            </Button>
          </form>
        </Card.Body>
      </Card>

      {submitted && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SkillColumn
              title="Skills you have"
              skills={skillsGap.have}
              renderChip={(skill) => (
                <SkillChip key={skill} skill={skill} tone="have" />
              )}
            />
            <SkillColumn
              title="Typically required"
              skills={skillsGap.required}
              renderChip={(skill) => (
                <SkillChip
                  key={skill}
                  skill={skill}
                  tone={haveSet.has(skill) ? "have" : "gap"}
                />
              )}
            />
          </div>

          <div>
            <h3 className="mb-3 text-base font-semibold text-ink">
              Recommended learning path
            </h3>
            <div className="space-y-3">
              {skillsGap.learningPath.map((course) => (
                <Card key={course.id} interactive>
                  <Card.Body className="flex items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {course.title}
                      </p>
                      <p className="text-xs text-muted">
                        {course.provider} · {course.duration}
                      </p>
                    </div>
                    <Button variant="secondary" size="sm">
                      View
                    </Button>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function SkillColumn({
  title,
  skills,
  renderChip,
}: {
  title: string;
  skills: string[];
  renderChip: (skill: string) => React.ReactNode;
}) {
  return (
    <Card>
      <Card.Header>
        <Card.Title className="text-sm">{title}</Card.Title>
      </Card.Header>
      <Card.Body className="flex flex-wrap gap-2">
        {skills.map(renderChip)}
      </Card.Body>
    </Card>
  );
}

function SkillChip({
  skill,
  tone,
}: {
  skill: string;
  tone: "have" | "gap";
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-sm font-medium",
        tone === "have"
          ? "bg-success-soft text-success"
          : "bg-warning-soft text-warning",
      )}
    >
      {skill}
    </span>
  );
}
