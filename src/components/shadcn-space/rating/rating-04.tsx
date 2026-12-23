"use client";

import { useEffect, useState } from "react";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProgressIndicator, ProgressTrack } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type StarValue = 1 | 2 | 3 | 4 | 5;

const STAR_LEVELS: StarValue[] = [5, 4, 3, 2, 1];

const RATING_LABELS = [
  "Tap a star to rate",
  "Poor",
  "Fair",
  "Good",
  "Very good",
  "Excellent",
];

const initialCounts: Record<StarValue, number> = {
  5: 82,
  4: 24,
  3: 9,
  2: 5,
  1: 8,
};

const StarRow = ({
  value,
  className,
}: {
  value: number;
  className?: string;
}) => (
  <div className="flex items-center gap-0.5" aria-hidden="true">
    {Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={cn(
          "size-4",
          index < Math.round(value)
            ? "fill-amber-300 text-amber-300"
            : "text-muted-foreground/30",
          className,
        )}
      />
    ))}
  </div>
);

const ReviewSummaryDemo = () => {
  const [counts, setCounts] = useState(initialCounts);
  const [isWriting, setIsWriting] = useState(false);
  const [draft, setDraft] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [submitted, setSubmitted] = useState<StarValue | null>(null);

  const total = STAR_LEVELS.reduce((sum, level) => sum + counts[level], 0);
  const average =
    STAR_LEVELS.reduce((sum, level) => sum + level * counts[level], 0) / total;

  const previewValue = hovered || draft;

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => setSubmitted(null), 2500);
    return () => clearTimeout(timer);
  }, [submitted]);

  const cancelReview = () => {
    setIsWriting(false);
    setDraft(0);
    setHovered(0);
  };

  const submitReview = () => {
    if (!draft) return;
    const rating = draft as StarValue;
    setCounts((current) => ({ ...current, [rating]: current[rating] + 1 }));
    setSubmitted(rating);
    cancelReview();
  };

  return (
    <Card className="w-full max-w-md border border-border ring-0">
      <CardHeader>
        <CardTitle>Customer reviews</CardTitle>
        <CardDescription>Based on verified purchases</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <div className="flex shrink-0 flex-col gap-1.5">
            <span className="text-4xl font-semibold tabular-nums">
              {average.toFixed(1)}
            </span>
            <StarRow value={average} />
            <span className="sr-only">{average.toFixed(1)} out of 5 stars</span>
            <span className="text-sm text-muted-foreground">
              {total} reviews
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-1">
            {STAR_LEVELS.map((level) => {
              const percent = (counts[level] / total) * 100;

              return (
                <div
                  key={level}
                  className="flex items-center gap-2.5 py-1 text-sm tabular-nums"
                >
                  <span className="flex w-8 items-center gap-0.5 text-muted-foreground">
                    {level}
                    <Star className="size-3 fill-amber-300 text-amber-300" />
                  </span>
                  <ProgressPrimitive.Root value={percent} className="flex-1">
                    <ProgressTrack className="h-2">
                      <ProgressIndicator className="rounded-full" />
                    </ProgressTrack>
                  </ProgressPrimitive.Root>
                  <span className="w-8 text-right text-muted-foreground">
                    {counts[level]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {isWriting ? (
          <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground">
              {RATING_LABELS[previewValue]}
            </p>
            <div
              role="radiogroup"
              aria-label="Your rating"
              className="flex gap-1"
              onMouseLeave={() => setHovered(0)}
            >
              {[1, 2, 3, 4, 5].map((level) => (
                <Button
                  key={level}
                  variant="ghost"
                  size="icon"
                  role="radio"
                  aria-checked={draft === level}
                  aria-label={`${level} star`}
                  onClick={() => setDraft(level)}
                  onMouseEnter={() => setHovered(level)}
                  className="size-9 transition-transform hover:scale-110 hover:cursor-pointer hover:bg-transparent"
                >
                  <Star
                    className={cn(
                      "size-7",
                      level <= previewValue
                        ? "fill-amber-300 text-amber-300"
                        : "text-muted-foreground/30",
                    )}
                  />
                </Button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={cancelReview}
                className="hover:cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                onClick={submitReview}
                disabled={!draft}
                className="hover:cursor-pointer"
              >
                Submit
              </Button>
            </div>
          </div>
        ) : submitted ? (
          <p
            role="status"
            className="rounded-lg bg-muted px-3 py-2 text-center text-sm"
          >
            Thanks! Your {submitted}-star review was added.
          </p>
        ) : (
          <Button
            variant="outline"
            className="w-full hover:cursor-pointer"
            onClick={() => setIsWriting(true)}
          >
            Write a review
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default ReviewSummaryDemo;
