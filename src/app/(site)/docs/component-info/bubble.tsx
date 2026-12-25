import FaqAccordion from "@/components/custom-components/faq-accordion";

export default function BubbleData() {
  const faqData = [
    {
      title: "Which variant should the current user's own messages use?",
      content: (
        <>
          Use <code className="bg-muted px-1 py-0.5 rounded text-sm">default</code>{" "}
          (solid primary) for the message the current user just sent, paired with{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">align=&quot;end&quot;</code>. Received messages typically use{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">secondary</code> or{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">muted</code> at{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">align=&quot;start&quot;</code>. Save{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">tinted</code> and{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">outline</code> for secondary or structured content, and{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">destructive</code> for failed sends.
        </>
      ),
    },
    {
      title: "How do I make a bubble act as a clickable quick reply or suggestion chip?",
      content: (
        <>
          Pass a <code className="bg-muted px-1 py-0.5 rounded text-sm">render</code> prop to{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">BubbleContent</code>, for example{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">render={"{<button />}"}</code>. This isn&apos;t cosmetic: it swaps the underlying element to a real{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">&lt;button&gt;</code> (or an{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">&lt;a&gt;</code>), which is what gives the bubble proper focus handling, keyboard activation, and a visible focus ring. A plain{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">div</code> with an onClick looks the same but is invisible to keyboard and screen reader users.
        </>
      ),
    },
    {
      title: "What is the ghost variant actually for?",
      content:
        "Ghost removes the background, border, and padding, and drops the 80% max-width cap the other six variants share. It exists for content that shouldn't look boxed in, mainly longer assistant replies or markdown output, where a colored pill around several paragraphs would look cramped and out of place next to short chat bubbles.",
    },
    {
      title: "How do I group several consecutive messages from the same sender?",
      content: (
        <>
          Wrap them in <code className="bg-muted px-1 py-0.5 rounded text-sm">BubbleGroup</code>, which is just a tight{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">flex flex-col gap-2</code> column. It doesn&apos;t merge the bubbles or change their corners, it only tightens the spacing so a burst of short messages reads as one turn in the conversation instead of several separate replies.
        </>
      ),
    },
    {
      title: "Is a colored destructive bubble enough to show a message failed to send?",
      content:
        "No. Color alone doesn't reach colorblind users or anyone on a low-contrast display, and it's invisible to screen readers. Keep the failure reason in the message text itself, for example \"Failed to send, tap to retry,\" and treat the destructive tint as reinforcement rather than the only signal.",
    },
    {
      title: "Can BubbleReactions hold more emoji than fit, like a WhatsApp-style +3?",
      content: (
        <>
          Yes, since it just lays out whatever children you give it in a rounded pill. Render your visible emoji, then a{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">+3</code> style overflow span for the rest. If the reactions are purely decorative rather than interactive, give the whole group{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">role=&quot;img&quot;</code> and one{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">aria-label</code> summarizing them, such as &quot;Reactions: thumbs up, fire, and 2 more,&quot; instead of leaving individual emoji spans for a screen reader to read out one by one.
        </>
      ),
    },
  ];

  return (
    <>
      <div className="flex flex-col gap-10">
        {/* Intro */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Build Chat Interfaces with Shadcn Bubble
          </h2>
          <p className="text-foreground/80">
            Shadcn Bubble is a small, focused component for the message bubble itself: the framed shape that holds a single piece of conversational content. Built with React, Tailwind CSS, Base UI, and Radix UI primitives.
          </p>
          <p className="text-foreground/80">
            It deliberately stays narrow in scope. Avatars, sender names, timestamps, and message-level actions belong in the layout around it, not in the bubble, so the same primitive works whether you need a minimal two-sided chat or a fuller message list.
          </p>
        </section>

        {/* Section 01 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            What is Shadcn Bubble?
          </h2>
          <p className="text-foreground/80">
            Shadcn Bubble renders one piece of conversational content as a self-sizing pill, aligned to either side of a chat column. It handles color treatment, alignment, sizing, and edge-anchored reactions, so the surrounding chat UI only has to decide what content goes inside.
          </p>
          <p className="text-foreground/80">
            Bubbles are commonly used for:
          </p>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Sent and received chat messages, aligned to opposite sides</li>
            <li>Clickable quick replies and suggestion chips</li>
            <li>Emoji reactions anchored to a message's corner</li>
            <li>Grouped bursts of consecutive messages from one sender</li>
            <li>Failed-message states that need to stand out from the rest of a thread</li>
          </ul>
        </section>

        {/* Section 02 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Why Developers Use Shadcn Bubble
          </h2>
          <p className="text-foreground/80">
            A chat bubble looks simple but carries a lot of small decisions: which side it sits on, how it truncates or wraps long content, how a reaction pill anchors without covering the text, and how an interactive bubble stays keyboard accessible. Shadcn Bubble bakes those decisions into one primitive with token-based styling, so a new conversation surface starts from a consistent, accessible base instead of another bespoke chat component.
          </p>
        </section>

        {/* Section 03 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Key Features
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Seven color variants, from a solid primary bubble to a borderless ghost style</li>
            <li>Start and end alignment for received and sent messages</li>
            <li>Reactions anchored to the top or bottom corner of a bubble</li>
            <li>Grouping for consecutive messages from the same sender</li>
            <li>Interactive bubbles via a render prop, for real buttons and links</li>
            <li>Content-sized width capped at 80%, with ghost removing the cap entirely</li>
            <li>Dual-theme parity with semantic design tokens</li>
          </ul>
        </section>

        {/* Section 04 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Tips for Implementation
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Reserve the render prop for bubbles that are genuinely clickable, not for styling alone</li>
            <li>Keep failure or error meaning in the message text, not only in the destructive tint</li>
            <li>Use ghost only for longer, unboxed content like assistant replies or markdown</li>
            <li>Give a decorative reaction group one summarizing aria-label instead of per-emoji labels</li>
          </ul>
        </section>

        {/* Section 05 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Common Uses of Bubble
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2">
            <li>Support and customer chat widgets</li>
            <li>AI assistant and copilot conversations</li>
            <li>In-app team messaging and inbox threads</li>
            <li>Quick reply and suggestion chips</li>
            <li>Comment threads with reactions</li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Easy to Integrate with Any Components
          </h2>
          <p className="text-foreground/80">
            Shadcn Bubble works smoothly with other components:
          </p>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2">
            <li>Pair it with <strong className="text-foreground font-semibold">Shadcn Avatar</strong> to show who sent each message.</li>
            <li>Wrap long threads in <strong className="text-foreground font-semibold">Shadcn Scroll Area</strong> so the conversation scrolls smoothly.</li>
            <li>Combine it with <strong className="text-foreground font-semibold">Shadcn Input</strong> and <strong className="text-foreground font-semibold">Button</strong> to build the message composer.</li>
            <li>Use <strong className="text-foreground font-semibold">Shadcn Tooltip</strong> to reveal timestamps on hover.</li>
            <li>Add <strong className="text-foreground font-semibold">Shadcn Skeleton</strong> for a typing or loading state.</li>
          </ul>
        </section>

        {/* section - faq */}
        <section>
          <FaqAccordion faqData={faqData} />
        </section>

        {/* section - free */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Free Shadcn Bubble Components
          </h2>
          <p className="text-foreground/80">
            Our Bubble components are free and open-source. Copy the clean TypeScript and Tailwind CSS code into your project to build chat interfaces in minutes.
          </p>
        </section>
      </div>
    </>
  );
}
