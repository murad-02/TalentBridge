/** Shared types + defaults for the onboarding wizard (Module 4). */

export type Experience = {
  id: string;
  company: string;
  title: string;
  start: string;
  end: string;
  current: boolean;
  summary: string;
};

export type OnboardingForm = {
  goals: string[];
  fullName: string;
  headline: string;
  location: string;
  phone: string;
  skills: string[];
  experiences: Experience[];
  salary: string;
  currency: string;
  workStyle: string;
  jobTypes: string[];
  stealth: boolean;
};

export function emptyExperience(): Experience {
  return {
    id: Math.random().toString(36).slice(2),
    company: "",
    title: "",
    start: "",
    end: "",
    current: false,
    summary: "",
  };
}

export const defaultForm: OnboardingForm = {
  goals: [],
  fullName: "",
  headline: "",
  location: "",
  phone: "",
  skills: [],
  experiences: [],
  salary: "",
  currency: "USD",
  workStyle: "",
  jobTypes: [],
  stealth: false,
};

export const STEP_META = [
  { title: "What are you looking for?", description: "Pick everything that applies. This shapes the roles we surface first." },
  { title: "The basics", description: "How you'd introduce yourself professionally." },
  { title: "Your skills", description: "Add the skills you want to be matched on." },
  { title: "Recent experience", description: "Optional, but it sharpens your matches." },
  { title: "Your preferences", description: "Tell us what a good role looks like for you." },
  { title: "Review and finish", description: "Check everything over before we build your profile." },
] as const;

export const TOTAL_STEPS = STEP_META.length;

export type StepProps = {
  form: OnboardingForm;
  update: (patch: Partial<OnboardingForm>) => void;
};

/** Required-field gate per step — controls the Continue button. */
export function isStepValid(step: number, form: OnboardingForm): boolean {
  switch (step) {
    case 1:
      return form.goals.length > 0;
    case 2:
      return (
        form.fullName.trim().length > 0 &&
        form.headline.trim().length > 0 &&
        form.location.trim().length > 0
      );
    case 3:
      return form.skills.length >= 5;
    case 4:
      return true; // optional step
    case 5:
      return form.workStyle.length > 0;
    case 6:
      return true;
    default:
      return false;
  }
}
