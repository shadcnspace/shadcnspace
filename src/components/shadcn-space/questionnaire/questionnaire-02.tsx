"use client";

import { useState } from "react";
import { CheckCircle2Icon, RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";

const roles = ["Founder", "Engineer", "Designer", "Product manager", "Marketing"];
const goals = ["Build a landing page", "Ship a dashboard", "Prototype an idea", "Grow a design system"];
const sizes = ["Just me", "2 to 10", "11 to 50", "51 or more"];

type Answers = { role: string; goals: string[]; size: string; company: string };

export default function Questionnaire02() {
  const [answers, setAnswers] = useState<Answers | null>(null);

  if (answers) {
    return (
      <div className="bg-background flex w-full max-w-md flex-col gap-5 rounded-xl border border-border p-6">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-teal-400/15 text-teal-400">
            <CheckCircle2Icon className="size-5" />
          </span>
          <div className="flex flex-col">
            <p className="text-foreground text-base font-semibold">Your workspace is ready</p>
            <p className="text-muted-foreground text-sm">We tuned the starter kit to your answers.</p>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-y-2 text-sm">
          <dt className="text-muted-foreground">Role</dt>
          <dd className="text-foreground col-span-2">{answers.role}</dd>
          <dt className="text-muted-foreground">Goals</dt>
          <dd className="text-foreground col-span-2">{answers.goals.join(", ") || "None picked"}</dd>
          <dt className="text-muted-foreground">Team</dt>
          <dd className="text-foreground col-span-2">{answers.size}</dd>
          <dt className="text-muted-foreground">Company</dt>
          <dd className="text-foreground col-span-2">{answers.company || "Not shared"}</dd>
        </dl>
        <Button variant="outline" size="sm" onClick={() => setAnswers(null)} className="self-start cursor-pointer">
          <RotateCcwIcon />
          Start over
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-background w-full max-w-md rounded-xl border border-border p-6">
      <Questionnaire
        defaultItem="role"
        shortcuts="numbers"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setAnswers({
            role: String(data.get("role") ?? ""),
            goals: data.getAll("goals").map(String),
            size: String(data.get("size") ?? ""),
            company: String(data.get("company") ?? ""),
          });
        }}
        className="gap-5"
      >
        <div className="flex items-center justify-between">
          <span className="text-foreground text-sm font-medium">Set up your workspace</span>
          <QuestionnaireProgress />
        </div>

        <QuestionnaireItem name="role" required>
          <QuestionnaireTitle>What best describes your role?</QuestionnaireTitle>
          <QuestionnaireChoices>
            {roles.map((role) => (
              <QuestionnaireChoice key={role} value={role}>
                {role}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="goals" multiple>
          <QuestionnaireTitle>What do you want to build first?</QuestionnaireTitle>
          <QuestionnaireDescription>Pick as many as you like.</QuestionnaireDescription>
          <QuestionnaireChoices>
            {goals.map((goal) => (
              <QuestionnaireChoice key={goal} value={goal}>
                {goal}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
        </QuestionnaireItem>

        <QuestionnaireItem name="size" required>
          <QuestionnaireTitle>How big is your team?</QuestionnaireTitle>
          <QuestionnaireChoices className="grid-cols-2">
            {sizes.map((size) => (
              <QuestionnaireChoice key={size} value={size}>
                {size}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="company">
          <QuestionnaireTitle>What is your company called?</QuestionnaireTitle>
          <QuestionnaireDescription>Optional. We use it to name your workspace.</QuestionnaireDescription>
          <QuestionnaireInput placeholder="Acme Inc." autoComplete="organization" />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious size="sm" variant="outline" className="cursor-pointer" />
          <QuestionnaireNext size="sm" className="cursor-pointer" />
          <QuestionnaireSubmit size="sm" className="cursor-pointer">
            Create workspace
          </QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </div>
  );
}
