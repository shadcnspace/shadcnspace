"use client";

import { useId, useState } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Person = { photo: number; name: string; role: string };
type Team = Person & { team: string; band: string; ring: string; line: string; reports: Person[] };

const boss: Person = { photo: 1, name: "Ava Carter", role: "Chief Executive" };

const teams: Team[] = [
  {
    photo: 2,
    name: "Noah Kim",
    role: "Head of Design",
    team: "Design",
    band: "bg-chart-3",
    ring: "ring-chart-3",
    line: "border-chart-3",
    reports: [
      { photo: 5, name: "Zoe Park", role: "Product Designer" },
      { photo: 6, name: "Eli Stone", role: "Brand Designer" },
    ],
  },
  {
    photo: 3,
    name: "Mia Lopez",
    role: "Head of Engineering",
    team: "Build",
    band: "bg-chart-2",
    ring: "ring-chart-2",
    line: "border-chart-2",
    reports: [
      { photo: 7, name: "Ivy Chen", role: "Frontend Engineer" },
      { photo: 8, name: "Kai Moore", role: "Platform Engineer" },
    ],
  },
  {
    photo: 4,
    name: "Liam Shah",
    role: "Head of Growth",
    team: "Growth",
    band: "bg-chart-5",
    ring: "ring-chart-5",
    line: "border-chart-5",
    reports: [{ photo: 9, name: "Uma Reed", role: "Content Lead" }],
  },
];

const spring = { type: "spring", stiffness: 360, damping: 28 } as const;

function Face({ person, className }: { person: Person; className?: string }) {
  return (
    <Avatar size="lg" className={className}>
      <AvatarImage src={`https://images.shadcnspace.com/assets/profiles/user-${person.photo}.jpg`} alt="" />
      <AvatarFallback>{person.name[0]}</AvatarFallback>
    </Avatar>
  );
}

export default function OrgTree() {
  const group = useId();
  const [open, setOpen] = useState(0);
  const [picked, setPicked] = useState<Person>(teams[0]);

  const team = teams[open];
  /* The reporting line from the top down to the chosen person. */
  const chain =
    picked === boss ? [boss] : teams.some((lead) => lead === picked) ? [boss, picked] : [boss, team, picked];

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id={group}>
        <div className="flex w-80 max-w-full flex-col items-center">
          <Button
            variant="ghost"
            render={<motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} />}
            onClick={() => setPicked(boss)}
            aria-pressed={picked === boss}
            className={cn(
              "h-auto cursor-pointer gap-3 rounded-2xl border-border bg-card py-2 pr-5 pl-2 text-left font-normal shadow-md transition-colors hover:bg-card dark:hover:bg-card",
              picked === boss && "border-primary",
            )}
          >
            <Face person={boss} />
            <span>
              <span className="block text-sm font-semibold">{boss.name}</span>
              <span className="block text-xs text-muted-foreground">{boss.role}</span>
            </span>
          </Button>

          <span aria-hidden className="h-4 border-l" />
          <span aria-hidden className="h-4 w-54.5 rounded-t-xl border-x border-t" />

          <div className="flex w-80 gap-2">
            {teams.map((lead, index) => {
              const current = index === open;
              return (
                <Button
                  key={lead.name}
                  variant="ghost"
                  render={<motion.button whileHover={{ y: -4 }} whileTap={{ scale: 0.95 }} />}
                  onClick={() => {
                    setOpen(index);
                    setPicked(lead);
                  }}
                  aria-expanded={current}
                  className={cn(
                    "relative h-auto min-w-0 flex-1 shrink cursor-pointer flex-col gap-0 overflow-hidden rounded-2xl border-border bg-card p-0 pb-2.5 font-normal transition-shadow hover:bg-card aria-expanded:bg-card dark:hover:bg-card",
                    current && "shadow-lg",
                  )}
                >
                  <motion.span
                    aria-hidden
                    initial={false}
                    animate={{ height: current ? 40 : 24 }}
                    transition={spring}
                    className={cn("block w-full", lead.band)}
                  />
                  <Face person={lead} className={cn("-mt-5 ring-3", lead.ring)} />
                  <span className="mt-1.5 max-w-full truncate px-1 text-xs font-semibold">{lead.name}</span>
                  <span className="text-xs text-muted-foreground">{lead.team}</span>
                  {current && (
                    <motion.span layoutId="org-marker" className={cn("absolute bottom-0 h-1 w-10 rounded-t-full", lead.band)} />
                  )}
                </Button>
              );
            })}
          </div>

          <div className="flex h-37 w-full flex-col items-center">
            <motion.span
              aria-hidden
              initial={false}
              animate={{ x: (open - 1) * 109 }}
              transition={spring}
              className={cn("h-4 border-l-2", team.line)}
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={team.name}
                initial="hidden"
                animate="shown"
                exit="hidden"
                transition={{ staggerChildren: 0.07 }}
                aria-label={`${team.team} team`}
                className={cn("flex w-full flex-col gap-2 rounded-2xl border-2 border-dashed p-2", team.line)}
              >
                {team.reports.map((person) => (
                  <motion.li key={person.name} variants={{ hidden: { opacity: 0, y: -10 }, shown: { opacity: 1, y: 0 } }}>
                    <Button
                      variant="ghost"
                      onClick={() => setPicked(person)}
                      aria-pressed={picked === person}
                      className={cn(
                        "h-auto w-full cursor-pointer justify-start gap-2.5 rounded-xl border-border bg-card px-2 py-1.5 text-left font-normal transition-transform hover:translate-x-1 hover:bg-card dark:hover:bg-card",
                        picked === person && "border-primary bg-muted hover:bg-muted dark:hover:bg-muted",
                      )}
                    >
                      <Face person={person} className="size-8" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold">{person.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{person.role}</span>
                      </span>
                      <Badge variant="outline">{team.team}</Badge>
                    </Button>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          <div aria-live="polite" className="mt-2 flex w-full items-center gap-3 rounded-xl bg-muted px-3 py-2">
            <div className="flex -space-x-2">
              <AnimatePresence mode="popLayout" initial={false}>
                {chain.map((person) => (
                  <motion.span
                    key={person.name}
                    layout
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="rounded-full ring-2 ring-muted"
                  >
                    <Face person={person} className="size-7" />
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
            <p className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
              {picked === boss ? "Leads the whole company" : (
                <>
                  Reports to <span className="font-semibold text-foreground">{chain[chain.length - 2].name}</span>
                </>
              )}
            </p>
          </div>
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
