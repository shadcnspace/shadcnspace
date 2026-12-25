"use client";

import { useState } from "react";
import { SearchIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

const faqs = [
  {
    value: "refund",
    question: "Can I get a refund?",
    answer: "Yes. Ask within 14 days of any payment and we refund it in full, no questions asked.",
  },
  {
    value: "seats",
    question: "How are seats counted?",
    answer: "A seat is any member who signed in during the billing period. Guests and viewers are free.",
  },
  {
    value: "export",
    question: "Can I export my data?",
    answer: "Export any project as CSV or JSON from project settings. Full workspace exports run in the background.",
  },
  {
    value: "sso",
    question: "Do you support SSO?",
    answer: "SAML and OIDC single sign on are included on the Business plan, with SCIM provisioning.",
  },
  {
    value: "limits",
    question: "What happens when I hit a limit?",
    answer: "Nothing breaks. We email the workspace owner and give you seven days to upgrade or clean up.",
  },
];

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <mark className="bg-amber-300/40 text-foreground rounded-sm">
        {text.slice(index, index + query.length)}
      </mark>
      {text.slice(index + query.length)}
    </>
  );
}

export default function Accordion09() {
  const [query, setQuery] = useState("");
  const term = query.trim();

  const results = faqs.filter((faq) =>
    `${faq.question} ${faq.answer}`.toLowerCase().includes(term.toLowerCase()),
  );

  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search questions"
          aria-label="Search questions"
        />
        <InputGroupAddon align="inline-end">
          <span className="text-muted-foreground text-xs tabular-nums" aria-live="polite">
            {results.length} found
          </span>
        </InputGroupAddon>
      </InputGroup>

      {results.length > 0 ? (
        <Accordion
          key={term}
          defaultValue={term ? results.map((faq) => faq.value) : ["refund"]}
          multiple
          className="bg-background rounded-xl border border-border px-4"
        >
          {results.map((faq) => (
            <AccordionItem key={faq.value} value={faq.value}>
              <AccordionTrigger className="cursor-pointer py-3.5 hover:no-underline">
                <Highlight text={faq.question} query={term} />
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-3.5">
                <Highlight text={faq.answer} query={term} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div className="text-muted-foreground rounded-xl border border-dashed border-border p-6 text-center text-sm">
          No questions match {term}. Try another word.
        </div>
      )}
    </div>
  );
}
