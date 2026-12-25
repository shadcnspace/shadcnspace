"use client";

import { useState } from "react";
import { HeartIcon } from "lucide-react";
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
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";
import { cn } from "@/lib/utils";

const scale = Array.from({ length: 11 }, (_, index) => String(index));

const group = (score: number) =>
  score >= 9
    ? { label: "Promoter", tint: "bg-teal-400/15 text-teal-400" }
    : score >= 7
      ? { label: "Passive", tint: "bg-amber-300/20 text-amber-300" }
      : { label: "Detractor", tint: "bg-orange-400/15 text-orange-400" };

export default function Questionnaire03() {
  const [score, setScore] = useState<number | null>(null);

  if (score !== null) {
    const result = group(score);
    return (
      <div className="bg-background flex w-full max-w-lg flex-col items-center gap-3 rounded-xl border border-border p-8 text-center">
        <span className="flex size-11 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
          <HeartIcon className="size-5" />
        </span>
        <p className="text-foreground text-base font-semibold">Thanks for the feedback</p>
        <p className="text-muted-foreground text-sm">
          You scored us {score} out of 10.{" "}
          <span className={cn("rounded-md px-1.5 py-0.5 text-xs font-medium", result.tint)}>
            {result.label}
          </span>
        </p>
        <Button variant="ghost" size="sm" onClick={() => setScore(null)} className="cursor-pointer">
          Take the survey again
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-background w-full max-w-lg rounded-xl border border-border p-6">
      <Questionnaire
        defaultItem="score"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setScore(Number(data.get("score") ?? 0));
        }}
        className="gap-5"
      >
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            Quick survey
          </span>
          <QuestionnaireProgress />
        </div>

        <QuestionnaireItem name="score" required>
          <QuestionnaireTitle>How likely are you to recommend us to a friend?</QuestionnaireTitle>
          <QuestionnaireChoices className="grid-cols-6 gap-1.5 sm:grid-cols-11">
            {scale.map((value) => (
              <QuestionnaireChoice
                key={value}
                value={value}
                className="data-checked:bg-foreground data-checked:text-background dark:data-checked:bg-foreground min-h-10 items-center justify-center px-0 py-2 text-center font-medium tabular-nums *:data-[slot=questionnaire-choice-indicator]:hidden *:data-[slot=questionnaire-choice-label]:items-center"
              >
                {value}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <div className="text-muted-foreground flex justify-between text-xs">
            <span>Not likely</span>
            <span>Very likely</span>
          </div>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="reason">
          <QuestionnaireTitle>What is the main reason for your score?</QuestionnaireTitle>
          <QuestionnaireDescription>One sentence is plenty.</QuestionnaireDescription>
          <QuestionnaireInput placeholder="The components save me hours every week" />
        </QuestionnaireItem>

        <QuestionnaireItem name="contact" required>
          <QuestionnaireTitle>Can we follow up with you about your answer?</QuestionnaireTitle>
          <QuestionnaireChoices className="grid-cols-2">
            <QuestionnaireChoice value="yes">Yes, email me</QuestionnaireChoice>
            <QuestionnaireChoice value="no">No, thanks</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious size="sm" variant="outline" className="cursor-pointer" />
          <QuestionnaireSkip size="sm" variant="ghost" className="cursor-pointer" />
          <QuestionnaireNext size="sm" className="cursor-pointer" />
          <QuestionnaireSubmit size="sm" className="cursor-pointer">
            Send feedback
          </QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </div>
  );
}
