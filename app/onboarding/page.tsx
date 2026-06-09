"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button, Progress } from "@/components/ui";
import {
  StepGoals,
  StepIdentity,
  StepSkills,
  StepExperience,
  StepPreferences,
  StepReview,
} from "@/components/onboarding/steps";
import {
  defaultForm,
  isStepValid,
  STEP_META,
  TOTAL_STEPS,
  type OnboardingForm,
} from "@/components/onboarding/types";
import { cn } from "@/lib/utils";

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

function Wizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const step = clamp(Number(searchParams.get("step")) || 1, 1, TOTAL_STEPS);

  const [form, setForm] = React.useState<OnboardingForm>(defaultForm);
  const [loading, setLoading] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);

  const update = React.useCallback(
    (patch: Partial<OnboardingForm>) =>
      setForm((prev) => ({ ...prev, ...patch })),
    [],
  );

  const goToStep = React.useCallback(
    (next: number) =>
      router.push(`/onboarding?step=${clamp(next, 1, TOTAL_STEPS)}`, {
        scroll: false,
      }),
    [router],
  );

  const meta = STEP_META[step - 1];
  const valid = isStepValid(step, form);
  const isLast = step === TOTAL_STEPS;

  const handleBack = () => {
    if (step > 1) goToStep(step - 1);
    else router.push("/");
  };

  const handleFinish = () => {
    setLoading(true);
    setTimeout(() => {
      setLeaving(true);
      setTimeout(() => router.push("/dashboard"), 240);
    }, 1200);
  };

  return (
    <div
      className={cn(
        "min-h-screen bg-paper transition-opacity [transition-duration:240ms] ease-ease",
        leaving ? "opacity-0" : "opacity-100",
      )}
    >
      <a href="#onboarding-main" className="skip-link">
        Skip to content
      </a>

      {/* Full-width progress bar */}
      <Progress
        value={(step / TOTAL_STEPS) * 100}
        className="h-1 rounded-none"
      />

      <main
        id="onboarding-main"
        className="mx-auto flex min-h-[calc(100vh-4px)] max-w-[640px] flex-col px-6 py-12"
      >
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            Step {step} of {TOTAL_STEPS}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.16 } }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink">
                {meta.title}
              </h1>
              <p className="mt-2 text-base text-muted leading-relaxed">
                {meta.description}
              </p>

              <div className="mt-8">
                {step === 1 && <StepGoals form={form} update={update} />}
                {step === 2 && <StepIdentity form={form} update={update} />}
                {step === 3 && <StepSkills form={form} update={update} />}
                {step === 4 && (
                  <StepExperience
                    form={form}
                    update={update}
                    onSkip={() => goToStep(5)}
                  />
                )}
                {step === 5 && (
                  <StepPreferences form={form} update={update} />
                )}
                {step === 6 && (
                  <StepReview form={form} goToStep={goToStep} />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer nav */}
        <div className="mt-12 flex items-center justify-between">
          <Button variant="ghost" onClick={handleBack}>
            Back
          </Button>
          {isLast ? (
            <Button onClick={handleFinish} loading={loading}>
              Create my profile
            </Button>
          ) : (
            <Button
              onClick={() => goToStep(step + 1)}
              disabled={!valid}
            >
              Continue
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <React.Suspense fallback={null}>
      <Wizard />
    </React.Suspense>
  );
}
