"use client";

import { useState } from "react";
import { RotateCcwIcon, SparklesIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";

type Plan = "starter" | "pro" | "team";

const plans: Record<Plan, { name: string; price: string; pitch: string }> = {
  starter: { name: "Starter", price: "Free", pitch: "Everything you need to ship a side project." },
  pro: { name: "Pro", price: "$24 / month", pitch: "All blocks and templates for one developer." },
  team: { name: "Team", price: "$69 / month", pitch: "Shared access, roles, and priority support." },
};

const questions: {
  name: string;
  title: string;
  choices: { value: Plan; label: string; hint: string }[];
}[] = [
  {
    name: "who",
    title: "Who will use the components?",
    choices: [
      { value: "starter", label: "Just me, for fun", hint: "Hobby or learning projects" },
      { value: "pro", label: "Just me, for clients", hint: "Freelance or solo work" },
      { value: "team", label: "My team", hint: "Two or more developers" },
    ],
  },
  {
    name: "need",
    title: "What do you need most?",
    choices: [
      { value: "starter", label: "Core components", hint: "Buttons, inputs, dialogs" },
      { value: "pro", label: "Full page blocks", hint: "Heroes, pricing, dashboards" },
      { value: "team", label: "A shared design system", hint: "One source of truth" },
    ],
  },
  {
    name: "speed",
    title: "How soon do you launch?",
    choices: [
      { value: "starter", label: "No rush", hint: "Exploring for now" },
      { value: "pro", label: "This month", hint: "A real deadline" },
      { value: "team", label: "This week", hint: "Everyone is on it" },
    ],
  },
];

export default function Questionnaire04() {
  const [result, setResult] = useState<Plan | null>(null);

  if (result) {
    const plan = plans[result];
    return (
      <div className="bg-background flex w-full max-w-md flex-col gap-4 rounded-xl border border-border p-6">
        <Badge className="self-start bg-blue-500/10 text-blue-500">
          <SparklesIcon />
          Best match
        </Badge>
        <div className="flex items-end justify-between">
          <p className="text-foreground text-2xl font-semibold">{plan.name}</p>
          <p className="text-muted-foreground text-sm">{plan.price}</p>
        </div>
        <p className="text-muted-foreground text-sm">{plan.pitch}</p>
        <div className="flex gap-2">
          <Button className="flex-1 cursor-pointer">Choose {plan.name}</Button>
          <Button variant="outline" onClick={() => setResult(null)} className="cursor-pointer">
            <RotateCcwIcon />
            Retake
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background w-full max-w-md rounded-xl border border-border p-6">
      <Questionnaire
        defaultItem="who"
        shortcuts="letters"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const tally: Record<Plan, number> = { starter: 0, pro: 0, team: 0 };
          questions.forEach((question) => {
            const value = data.get(question.name) as Plan | null;
            if (value) tally[value] += 1;
          });
          const best = (Object.keys(tally) as Plan[]).sort((a, b) => tally[b] - tally[a])[0];
          setResult(best);
        }}
        className="gap-5"
      >
        <div className="flex items-center justify-between">
          <span className="text-foreground text-sm font-medium">Find your plan</span>
          <QuestionnaireProgress />
        </div>

        {questions.map((question) => (
          <QuestionnaireItem key={question.name} name={question.name} required>
            <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
            <QuestionnaireChoices>
              {question.choices.map((choice) => (
                <QuestionnaireChoice key={choice.value} value={choice.value}>
                  {choice.label}
                  <QuestionnaireChoiceDescription>{choice.hint}</QuestionnaireChoiceDescription>
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
        ))}

        <QuestionnaireActions>
          <QuestionnairePrevious size="sm" variant="outline" className="cursor-pointer" />
          <QuestionnaireNext size="sm" className="cursor-pointer" />
          <QuestionnaireSubmit size="sm" className="cursor-pointer">
            See my plan
          </QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </div>
  );
}
