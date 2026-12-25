import { Kbd, KbdGroup } from "@/components/ui/kbd";

type Shortcut = { label: string; keys: string[]; sequence?: boolean };

const groups: { title: string; items: Shortcut[] }[] = [
  {
    title: "General",
    items: [
      { label: "Open command menu", keys: ["⌘", "K"] },
      { label: "Toggle sidebar", keys: ["⌘", "B"] },
      { label: "Open settings", keys: ["⌘", ","] },
    ],
  },
  {
    title: "Editing",
    items: [
      { label: "Bold", keys: ["⌘", "B"] },
      { label: "Insert link", keys: ["⌘", "K"] },
      { label: "Undo", keys: ["⌘", "Z"] },
      { label: "Redo", keys: ["⌘", "⇧", "Z"] },
    ],
  },
  {
    title: "Navigation",
    items: [
      { label: "Go to inbox", keys: ["G", "I"], sequence: true },
      { label: "Go to projects", keys: ["G", "P"], sequence: true },
    ],
  },
];

export default function Kbd06() {
  return (
    <div className="bg-background w-full max-w-md rounded-xl border border-border p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-foreground text-base font-semibold">Keyboard shortcuts</p>
        <KbdGroup>
          <Kbd>?</Kbd>
        </KbdGroup>
      </div>
      <div className="flex flex-col gap-5">
        {groups.map((group) => (
          <section key={group.title} className="flex flex-col gap-1">
            <h3 className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              {group.title}
            </h3>
            <ul className="flex flex-col">
              {group.items.map((item) => (
                <li
                  key={`${group.title}-${item.label}`}
                  className="flex items-center justify-between border-b border-border py-2 text-sm last:border-b-0"
                >
                  <span className="text-foreground">{item.label}</span>
                  <KbdGroup>
                    {item.keys.map((key, index) => (
                      <span key={key + index} className="flex items-center gap-1">
                        {item.sequence && index > 0 && (
                          <span className="text-muted-foreground text-xs">then</span>
                        )}
                        <Kbd>{key}</Kbd>
                      </span>
                    ))}
                  </KbdGroup>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
