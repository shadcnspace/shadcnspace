import FaqAccordion from "@/components/custom-components/faq-accordion";

export default function AnimationData() {
  const faqData = [
    {
      title: "Do these animations work on touch devices?",
      content: (
        <>
          Yes. Interactions are built on pointer events, so the same drag
          gesture works with a mouse, a trackpad, a pen, or a finger on mobile.
        </>
      ),
    },
    {
      title: "Do they respect reduced motion preferences?",
      content: (
        <>
          Yes. When{" "}
          <strong className="text-foreground font-semibold">
            prefers-reduced-motion
          </strong>{" "}
          is enabled, long transitions are replaced with short fades and
          attention hints are skipped.
        </>
      ),
    },
    {
      title: "Can I use them with keyboard only?",
      content: (
        <>
          Yes. Every animation can be focused and triggered with the keyboard,
          with visible focus rings and descriptive labels for screen readers.
        </>
      ),
    },
    {
      title: "What do they depend on?",
      content: (
        <>
          They use{" "}
          <strong className="text-foreground font-semibold">Motion</strong> for
          motion values and springs, and Tailwind CSS for styling. No canvas or
          WebGL is required.
        </>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-10">
      <section>
        <p className="text-foreground/80">
          <strong className="text-foreground font-semibold">
            Shadcn Animation components
          </strong>{" "}
          are interactive, physics-inspired motion effects built with{" "}
          <strong className="text-foreground font-semibold">
            React, Motion, and Tailwind CSS
          </strong>
          . They respond directly to the user&apos;s hand, like dragging the
          corner of a book cover to peel it open, instead of simply playing on
          a timer.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-foreground text-xl sm:text-2xl font-bold">
          What is Shadcn Animation?
        </h2>
        <p className="text-foreground/80">
          Shadcn Animation is a collection of motion components that react to
          the user instead of looping on their own. You grab, drag, or tap an
          element and it follows your input, then settles with natural easing.
        </p>
        <p className="text-foreground/80">
          Think of it like a{" "}
          <span className="text-foreground font-semibold">
            physical object on the screen
          </span>{" "}
          that responds to touch. It adds depth and delight without a heavy
          animation library or canvas setup.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-foreground text-xl sm:text-2xl font-bold">
          Why Developers Use Shadcn Animation
        </h2>
        <p className="text-foreground/80">
          Gesture-driven motion is hard to get right. Pointer tracking, spring
          physics, and reduced motion fallbacks all take time to build and
          test. Shadcn Animation handles those details so you can focus on the
          experience.
        </p>
        <p className="text-foreground/80">
          Developers prefer Shadcn Animation because it:
        </p>
        <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
          <li>Feels natural thanks to physics-based springs</li>
          <li>Works with mouse, trackpad, pen, and touch out of the box</li>
          <li>Needs only Motion and Tailwind CSS, with no canvas or WebGL</li>
          <li>Is easy to customize using Tailwind CSS</li>
          <li>Respects reduced motion preferences by default</li>
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-foreground text-xl sm:text-2xl font-bold">
          Key Features
        </h2>
        <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
          <li>
            <strong className="text-foreground font-semibold">
              Direct Manipulation:
            </strong>{" "}
            Motion follows the pointer in real time, then settles with natural
            easing when released.
          </li>
          <li>
            <strong className="text-foreground font-semibold">
              Mouse and Touch:
            </strong>{" "}
            One pointer-based implementation for desktop and mobile.
          </li>
          <li>
            <strong className="text-foreground font-semibold">
              Theme Aware:
            </strong>{" "}
            Built on semantic design tokens for seamless light and dark mode.
          </li>
          <li>
            <strong className="text-foreground font-semibold">
              Accessible:
            </strong>{" "}
            Keyboard support, focus states, and reduced motion handling built
            in.
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-foreground text-xl sm:text-2xl font-bold">
          Tips for Using Shadcn Animation
        </h2>
        <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
          <li>Use one interactive animation per view so it stays a highlight</li>
          <li>Leave enough space around the element for the full gesture</li>
          <li>Test on touch devices to confirm the drag feels responsive</li>
          <li>Keep surrounding content static so the motion stands out</li>
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-foreground text-xl sm:text-2xl font-bold">
          Common Uses of Animation
        </h2>
        <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
          <li>Product and book cover reveals</li>
          <li>Interactive hero sections and landing pages</li>
          <li>Portfolio and showcase cards</li>
          <li>Onboarding and empty state delights</li>
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-foreground text-xl sm:text-2xl font-bold">
          Easy to Integrate with Any Components
        </h2>
        <p className="text-foreground/80">
          Shadcn Animation works smoothly with other components:
        </p>
        <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
          <li>Place it inside a <strong className="text-foreground font-semibold">Shadcn Card</strong> to build interactive showcase tiles.</li>
          <li>Pair it with <strong className="text-foreground font-semibold">Shadcn Button</strong> for a clear call to action next to the motion.</li>
          <li>Add <strong className="text-foreground font-semibold">Shadcn Badge</strong> to label new or featured items.</li>
        </ul>
      </section>

      <section>
        <FaqAccordion faqData={faqData} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-foreground text-xl sm:text-2xl font-bold">
          Free Shadcn Animation Components
        </h2>
        <p className="text-foreground/80">
          Our Animation components are free and open-source. Copy the clean
          TypeScript and Tailwind CSS code into your project to add interactive
          motion in minutes.
        </p>
      </section>
    </div>
  );
}
