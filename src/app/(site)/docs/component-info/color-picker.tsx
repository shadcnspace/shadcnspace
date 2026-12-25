import Link from "next/link";
import FaqAccordion from "@/components/custom-components/faq-accordion";

const linkClassName =
  "text-foreground font-semibold underline-offset-4 hover:underline";

const codeClassName = "bg-muted px-1 py-0.5 rounded text-sm";

export default function ColorPickerData() {
  const faqData = [
    {
      title: "Do these color pickers need an extra color library?",
      content:
        "No. The saturation area, hue slider, and opacity slider are built with plain React pointer and keyboard events, and the color math lives in a small color-utils file that installs with each component. Nothing else is added to your package.json.",
    },
    {
      title: "Which color formats are supported?",
      content: (
        <>
          The format select switches between HEX, RGB, HSL, HSB, and OKLCH. The text inputs also accept{" "}
          <code className={codeClassName}>rgba()</code> and{" "}
          <code className={codeClassName}>hsla()</code>, and{" "}
          <code className={codeClassName}>oklch()</code> strings, and{" "}
          <code className={codeClassName}>formatColor(color, &quot;css&quot;)</code> returns an rgba string ready for inline styles.
        </>
      ),
    },
    {
      title: "Does the eyedropper work in every browser?",
      content:
        "The eyedropper uses the native EyeDropper API, which Chromium browsers support. In browsers without it, the eyedropper button is hidden and the rest of the picker works as usual.",
    },
    {
      title: "Are the color pickers accessible?",
      content:
        "Yes. The color area and sliders expose slider roles with readable values, support arrow keys with Shift for larger steps, and every swatch is a labelled button that reports its pressed state.",
    },
  ];

  return (
    <>
      <div className="flex flex-col gap-10">
        {/* Intro */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Choose Colors Faster with Shadcn Color Picker
          </h2>
          <p className="text-foreground/80">
            Shadcn Color Picker components let users choose any color with a saturation area, hue and opacity sliders, swatches, or a full Tailwind CSS palette. Built with React, Tailwind CSS, and shadcn/ui, they fit theme editors, design tools, and settings pages.
          </p>
          <p className="text-foreground/80">
            Every picker shares the same color primitives, so you can mix the area, sliders, swatches, and format inputs into your own layout.
          </p>
        </section>

        {/* Section 01 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            What is Shadcn Color Picker?
          </h2>
          <p className="text-foreground/80">
            Shadcn Color Picker is a collection of color selection components. shadcn/ui does not ship a color picker, so these components fill the gap with patterns built on its existing primitives.
          </p>
          <p className="text-foreground/80">
            Color pickers are commonly used for:
          </p>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Brand and theme customization in SaaS dashboards</li>
            <li>Design tools, editors, and page builders</li>
            <li>Labels, tags, and calendar colors</li>
            <li>Checking text and background contrast for accessibility</li>
          </ul>
        </section>

        {/* Section 02 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Why Developers Use Shadcn Color Picker
          </h2>
          <p className="text-foreground/80">
            The native color input looks different in every browser and has no opacity support. These components give you a consistent, themeable picker that matches the rest of your shadcn/ui interface, with no extra color library required.
          </p>
        </section>

        {/* Section 03 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Key Features
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Full, minimal, swatch, palette, gradient, and contrast checker layouts</li>
            <li>HEX, RGB, HSL, HSB, and OKLCH inputs with opacity, ready for Tailwind CSS v4 theme tokens</li>
            <li>Native eyedropper support where the browser allows it</li>
            <li>Tailwind CSS palette and gray scale swatches with class name output</li>
            <li>Keyboard support with slider roles and labelled swatches</li>
            <li>Works in light and dark mode with theme tokens</li>
          </ul>
        </section>

        {/* Section 04 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Tips for Implementation
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Store colors as HSVA in state so the hue stays put when saturation or brightness reaches zero</li>
            <li>Save the final value as HEX or an rgba string, depending on whether you need opacity</li>
            <li>Offer saved swatches so users can reuse their brand colors</li>
            <li>Check contrast before using a picked color for text</li>
          </ul>
        </section>

        {/* Section 05 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Common Uses of Color Picker
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2">
            <li>Theme and brand settings</li>
            <li>Website and email builders</li>
            <li>Chart and dashboard customization</li>
            <li>Tag, label, and project colors</li>
            <li>Gradient and background generators</li>
          </ul>
        </section>

        {/* section - integrations */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Integrating with Other Components
          </h2>
          <p className="text-foreground/80">
            Place a Color Picker inside a{" "}
            <Link href="/components/popover" className={linkClassName}>Popover</Link>{" "}
            for a compact trigger, a{" "}
            <Link href="/components/dialog" className={linkClassName}>Dialog</Link>{" "}
            for theme editors, and a{" "}
            <Link href="/components/field" className={linkClassName}>Field</Link>{" "}
            for labels and helper text. Pair it with a{" "}
            <Link href="/components/slider" className={linkClassName}>Slider</Link>{" "}
            for extra controls like gradient angle.
          </p>
        </section>

        {/* section - faq */}
        <section>
          <FaqAccordion faqData={faqData} />
        </section>

        {/* section - free */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Free Shadcn Color Picker Components
          </h2>
          <p className="text-foreground/80">
            Our Color Picker components are free and open-source. Copy the clean TypeScript and Tailwind CSS code into your project to add a polished color selection experience in minutes.
          </p>
        </section>
      </div>
    </>
  );
}
