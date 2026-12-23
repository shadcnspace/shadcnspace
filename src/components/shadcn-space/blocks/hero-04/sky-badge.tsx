import { TreePalm } from "lucide-react";

type SkyBadgeProps = {
  place: string;
};

// A small pill that names the resort
const SkyBadge = ({ place }: SkyBadgeProps) => (
  <div className="flex items-center gap-3 rounded-full border border-white/25 bg-black/25 py-1 pr-4 pl-1 backdrop-blur-md">
    <span
      aria-hidden="true"
      className="flex size-8 items-center justify-center rounded-full bg-amber-300 text-neutral-950"
    >
      <TreePalm className="size-4" />
    </span>
    <p className="text-xs font-medium tracking-widest uppercase">{place}</p>
  </div>
);

export default SkyBadge;
