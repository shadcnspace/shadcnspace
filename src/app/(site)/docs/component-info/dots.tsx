import FaqAccordion from "@/components/custom-components/faq-accordion";

export default function DotsData() {
  const faqData = [
    {
      title: "How do the blink and look-around animations work?",
      content: (
        <>
          Each dot runs two randomized timers. One sets a new glance direction every 1 to 3 seconds and the other briefly squashes the eyes with{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">scaleY</code> every 2 to 5 seconds. Both are animated with{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">motion/react</code> springs and the timers are cleaned up on unmount.
        </>
      ),
    },
    {
      title: "Does it respect reduced motion?",
      content:
        "Yes. When the user prefers reduced motion, the timers and pointer listeners are skipped and the dot renders with static eyes.",
    },
    {
      title: "How do I change the size of a dot?",
      content: (
        <>
          Pass a{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">size</code> prop in pixels, for example{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">{"<Dot size={64} />"}</code>. The body, eyes, and eye movement all scale together. Use{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">className</code> for spacing or positioning.
        </>
      ),
    },
    {
      title: "Can the eyes follow the cursor?",
      content: (
        <>
          Yes. Pass the{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">followCursor</code> prop as{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">true</code> and the eyes track the pointer. With{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">false</code> they look around on their own.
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
            Add Personality with Shadcn Dots
          </h2>
          <p className="text-foreground/80">
            Shadcn Dots are small, playful characters made of a colorful shape and a pair of eyes that blink and look around on their own. Built with React, Tailwind CSS, and Motion.
          </p>
          <p className="text-foreground/80">
            Each dot is a single self-contained file with no shared primitive, so you can copy one into your project and change its shape, color, or eyes without touching anything else.
          </p>
        </section>

        {/* Section 01 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            What is Shadcn Dots?
          </h2>
          <p className="text-foreground/80">
            Shadcn Dots is a collection of animated avatar-style shapes, from flowers and clovers to teardrops and triangles. Every dot has its own eye style, such as chevrons, carets, plus signs, ovals, or tiny dots, and the eyes come alive with random blinks and glances.
          </p>
          <p className="text-foreground/80">
            Dots are commonly used for:
          </p>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Agent and assistant avatars in chat and inbox lists</li>
            <li>Friendly empty states and onboarding screens</li>
            <li>Loading and status indicators that feel alive</li>
            <li>Brand mascots and decorative hero elements</li>
          </ul>
        </section>

        {/* Section 02 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Why Developers Use Shadcn Dots
          </h2>
          <p className="text-foreground/80">
            A character with moving eyes adds warmth to an interface, but building one usually means hand-tuned SVG, timers, and pointer math. Shadcn Dots packages the shape, the eyes, the blink cycle, and the cursor tracking into one small component, so you get a lively avatar with a single import and two props.
          </p>
        </section>

        {/* Section 03 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Key Features
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Twelve unique shapes, each with its own eye style</li>
            <li>Random blinking and glancing, powered by Motion springs</li>
            <li>Optional cursor tracking with the followCursor prop</li>
            <li>Adjustable diameter with the size prop, scaling body, eyes, and movement together</li>
            <li>Respects prefers-reduced-motion with static eyes</li>
            <li>Pure SVG bodies that stay sharp at any size</li>
            <li>Self-contained files with motion as the only dependency</li>
          </ul>
        </section>

        {/* Section 04 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Tips for Implementation
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Use followCursor on one or two hero dots, and leave it off in long lists so each dot idles independently</li>
            <li>Keep dots decorative or pair them with a visible label, since the eyes carry no meaning on their own</li>
            <li>Change the color by editing the fill and stroke classes on the SVG, keeping both the same</li>
            <li>Start from the shape closest to your brand, then swap the eye markup to change the mood</li>
          </ul>
        </section>

        {/* Section 05 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Common Uses of Dots
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2">
            <li>Agent and assistant avatars in chat lists</li>
            <li>Friendly empty states and onboarding screens</li>
            <li>Loading and status indicators</li>
            <li>Brand mascots and hero decoration</li>
            <li>Team or user placeholders in dashboards</li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Easy to Integrate with Any Components
          </h2>
          <p className="text-foreground/80">
            Shadcn Dots works smoothly with other components:
          </p>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2">
            <li>Pair it with <strong className="text-foreground font-semibold">Shadcn Avatar</strong> to build playful fallback avatars.</li>
            <li>Place it inside a <strong className="text-foreground font-semibold">Shadcn Card</strong> for friendly empty states.</li>
            <li>Use it with <strong className="text-foreground font-semibold">Shadcn Bubble</strong> to give chat assistants a face.</li>
            <li>Add it next to a <strong className="text-foreground font-semibold">Shadcn Badge</strong> to show status with personality.</li>
          </ul>
        </section>

        {/* section - faq */}
        <section>
          <FaqAccordion faqData={faqData} />
        </section>

        {/* section - free */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Free Shadcn Dots Components
          </h2>
          <p className="text-foreground/80">
            Our Dots components are free and open-source. Copy the clean TypeScript and Tailwind CSS code into your project to bring a little personality to your interface in minutes.
          </p>
        </section>
      </div>
    </>
  );
}
