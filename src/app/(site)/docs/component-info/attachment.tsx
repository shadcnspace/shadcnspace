import FaqAccordion from "@/components/custom-components/faq-accordion";

export default function AttachmentData() {
  const faqData = [
    {
      title: "What is the best way to manage a color per file type without repeating classes everywhere?",
      content: (
        <>
          Keep a single lookup object outside the component instead of writing tint classes inline on every card, for example{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">
            {"{ xlsx: \"bg-teal-400/15 text-teal-400\", pdf: \"bg-red-500/15 text-red-500\" }"}
          </code>
          . Index it by file extension or MIME type and spread the result onto{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">AttachmentMedia</code>. This way a new file type is one new entry in the map, and every card in your app stays consistent instead of drifting as different developers pick slightly different shades.
        </>
      ),
    },
    {
      title: "Should a pending attachment in a chat composer show a download action?",
      content:
        "No. Before a message is sent, the file only exists in the browser, so there is nothing to download yet; the useful action is removing it from the queue. Use an X icon with aria-label={`Remove ${fileName}`}, not a generic \"Remove\", so screen reader users know which file they are about to drop. Save a download action for attachments that already belong to a sent message or a stored document.",
    },
    {
      title: "How do I keep a long file name from pushing the download button off the card?",
      content: (
        <>
          The truncation on <code className="bg-muted px-1 py-0.5 rounded text-sm">AttachmentTitle</code>{" "}
          only works because its parents are allowed to shrink. If you wrap the attachment in a flex or grid container, give that wrapper{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">min-w-0</code>, the same fix a truncated table cell needs. Without it, a long name like{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">quarterly-financial-summary-2026-final-v3.xlsx</code>{" "}
          forces the row wider instead of ellipsizing, and the action button gets pushed out of view on narrow screens.
        </>
      ),
    },
    {
      title: "Should a file card use an icon tile or a real image preview?",
      content:
        "Use an icon tile for anything that is not visual, such as spreadsheets, PDFs, code, and archives; a colored tile with the right icon is instantly recognizable and costs nothing to render. Switch to variant=\"image\" only for formats people expect to see a thumbnail of, mainly photos and video, and pair it with a real object-fit: cover image rather than a placeholder, since a blank or generic image tile reads as broken.",
    },
    {
      title: "If I generate image previews from a file input, how do I avoid leaking memory?",
      content: (
        <>
          Every call to <code className="bg-muted px-1 py-0.5 rounded text-sm">URL.createObjectURL(file)</code>{" "}
          allocates a blob URL that stays in memory until you explicitly free it. Call{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-sm">URL.revokeObjectURL(url)</code> when the attachment is removed or replaced, and again in a cleanup effect when the component unmounts. In a page that lets people attach and remove several images, skipping this quietly grows memory usage the longer the session runs.
        </>
      ),
    },
    {
      title: "Do the file-type tint colors still read correctly on both light and dark backgrounds?",
      content:
        "A light color like teal-400 or a saturated one like red-500 used at low opacity for the tile background stays subtle in both themes, since it is blended with the surface color rather than shown at full strength. The icon itself is the part to check: a light tint color such as teal-400 can sit under 3:1 contrast against a white card in light mode, so if you are using a light accent for the icon itself rather than just the background wash, verify it against your actual background or fall back to a darker shade in light mode.",
    },
  ];

  return (
    <>
      <div className="flex flex-col gap-10">
        {/* Intro */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Display Files, Images, and Uploads with Shadcn Attachment
          </h2>
          <p className="text-foreground/80">
            Shadcn Attachment is a composable component system for showing files, images, and uploads in chat composers, forms, email clients, and file managers. Built with React, Tailwind CSS, Base UI, and Radix UI primitives.
          </p>
          <p className="text-foreground/80">
            Every part is a small slot you can re-arrange, so the same primitives cover a tinted file icon with an inline preview, a photo card, and a file row with a quick-actions menu.
          </p>
        </section>

        {/* Section 01 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            What is Shadcn Attachment?
          </h2>
          <p className="text-foreground/80">
            Shadcn Attachment gives you a consistent surface for a single file reference, with media, title, description, and actions in one card. Color-tinting the icon and adding a small preview underneath is enough to make a spreadsheet, a photo, or a source file instantly recognizable.
          </p>
          <p className="text-foreground/80">
            Attachments are commonly used for:
          </p>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Spreadsheet and document cards with a small data preview</li>
            <li>Photo and cover image cards in galleries and post composers</li>
            <li>Source file and code snippet cards with a remove action</li>
            <li>Pending attachments in a chat composer, before the message is sent</li>
          </ul>
        </section>

        {/* Section 02 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Why Developers Use Shadcn Attachment
          </h2>
          <p className="text-foreground/80">
            Building attachment UI from scratch means handling truncation, file-type color coding, image previews, and overlaid remove actions. Shadcn Attachment components provide those patterns with accessible foundations and token-based styling, so a new file type is a new icon and tint, not a new layout.
          </p>
        </section>

        {/* Section 03 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Key Features
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Color-tinted icon media for fast file-type recognition</li>
            <li>Room for a custom inline preview, such as a mini data table</li>
            <li>Icon and image media, with vertical orientation for photo cards</li>
            <li>A single remove action for attachments still pending in a composer</li>
            <li>Horizontal and vertical orientations</li>
            <li>Dual-theme parity with semantic design tokens</li>
          </ul>
        </section>

        {/* Section 04 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Tips for Implementation
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>Keep icon tint colors consistent per file type across your app</li>
            <li>Always give icon-only actions and menu triggers an accessible label</li>
            <li>Show file size or type in the description so names can truncate safely</li>
            <li>Use a remove action, not a download action, for files the user just attached themselves</li>
          </ul>
        </section>

        {/* Section 05 */}
        <section>
          <FaqAccordion faqData={faqData} />
        </section>

        {/* Section 06 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Free Shadcn Attachment Components
          </h2>
          <p className="text-foreground/80">
            Our Attachment components are free and open-source. Copy the clean TypeScript and Tailwind CSS code into your project to ship file and upload experiences in minutes.
          </p>
        </section>
      </div>
    </>
  );
}
