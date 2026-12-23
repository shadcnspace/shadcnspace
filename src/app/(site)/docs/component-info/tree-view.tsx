import Link from "next/link";
import FaqAccordion from "@/components/custom-components/faq-accordion";

const linkClassName =
  "text-foreground font-semibold underline-offset-4 hover:underline";

export default function TreeViewData() {
  const faqData = [
    {
      title: "What is a tree view component?",
      content: (
        <>
          A tree view shows nested data as branches that can be opened and
          closed, such as folders and files, team structures, or grouped
          permissions.
        </>
      ),
    },
    {
      title: "Do these tree views work with the keyboard?",
      content: (
        <>
          Yes. Every node, checkbox and button can be reached with Tab
          and used with Enter or Space.
        </>
      ),
    },
  ];

  return (
    <>
      <div className="flex flex-col gap-10">
        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Shadcn Tree View: Nested Data Made Clear
          </h2>
          <p className="text-foreground/80">
            Our <strong className="text-foreground">Shadcn Tree View</strong>{" "}
            components show nested data as a site map, a task
            hierarchy, a workflow, an organization chart, a mind map and a file
            explorer. They use
            theme tokens, so they match light and dark mode.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Common Use Cases
          </h2>
          <ul className="text-foreground/80 ml-8 list-disc space-y-2 lg:max-w-5/6">
            <li>
              <strong className="text-foreground">Site maps:</strong> Show how
              pages and sections connect.
            </li>
            <li>
              <strong className="text-foreground">Catalogs:</strong> Browse
              categories and the items inside them.
            </li>
            <li>
              <strong className="text-foreground">Projects:</strong> Track
              tasks, subtasks, progress and owners.
            </li>
            <li>
              <strong className="text-foreground">Automation:</strong> Preview
              workflow steps and conditional branches.
            </li>
            <li>
              <strong className="text-foreground">Teams and ideas:</strong> Map
              reporting lines or brainstorm topics.
            </li>
            <li>
              <strong className="text-foreground">Code and files:</strong>{" "}
              Browse folders, search by name and copy a file path.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-foreground text-xl sm:text-2xl font-bold">
            Integrating with Other Components
          </h2>
          <p className="text-foreground/80">
            Pair a tree with{" "}
            <Link href="/components/button" className={linkClassName}>Button</Link>{" "}
            or{" "}
            <Link href="/components/collapsible" className={linkClassName}>Collapsible</Link>{" "}
            for richer layouts.
          </p>
        </section>

        <section>
          <FaqAccordion faqData={faqData} />
        </section>
      </div>
    </>
  );
}
