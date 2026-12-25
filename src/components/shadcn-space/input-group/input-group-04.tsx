"use client";

import { useEffect, useRef, useState } from "react";
import { SearchIcon, XIcon } from "lucide-react";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

const pages = ["Dashboard", "Billing", "Members", "Integrations", "API keys", "Audit log"];

export default function InputGroup04() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const results = pages.filter((page) =>
    page.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => event.key === "Escape" && setQuery("")}
          placeholder="Search settings"
          aria-label="Search settings"
        />
        <InputGroupAddon align="inline-end">
          {query ? (
            <InputGroupButton
              size="icon-xs"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="cursor-pointer"
            >
              <XIcon />
            </InputGroupButton>
          ) : (
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          )}
        </InputGroupAddon>
      </InputGroup>

      <ul className="bg-background flex flex-col rounded-lg border border-border p-1" aria-live="polite">
        {results.length > 0 ? (
          results.map((page) => (
            <li key={page} className="text-foreground hover:bg-muted rounded-md px-2.5 py-1.5 text-sm">
              {page}
            </li>
          ))
        ) : (
          <li className="text-muted-foreground px-2.5 py-1.5 text-sm">No results for {query}</li>
        )}
      </ul>
    </div>
  );
}
