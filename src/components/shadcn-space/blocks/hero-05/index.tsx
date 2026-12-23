import Hero05, {
  type HeroCopy,
  type Hero05Props,
} from "@/components/shadcn-space/blocks/hero-05/hero";
import type { NavLinkItem } from "@/components/shadcn-space/blocks/hero-05/navbar";

const links: NavLinkItem[] = [
  { name: "Home", href: "#" },
  { name: "Collections", href: "#" },
  { name: "Gift guide", href: "#" },
  { name: "Stories", href: "#" },
];

const cta: NavLinkItem = { name: "Shop the season", href: "#" };

const actions: Hero05Props["actions"] = {
  primary: { name: "Shop gifts", href: "#" },
  secondary: { name: "Explore gift guide", href: "#" },
};

const copy: HeroCopy = {
  title: "Merry Christmas",
  subline:
    "Wishing you warmth, wonder and a very bright season.\nMay your home be filled with joy, laughter and light.",
  sceneLabel: "Santa and his reindeer flying across the night sky",
};

const background: Hero05Props["background"] = {
  src: "https://images.shadcnspace.com/assets/hero-img/winter-bg.webp",
  alt: "Snowy mountains and frosted pine trees under an icy blue sky, with wrapped gifts in the snow",
};

const artwork: Hero05Props["artwork"] = {
  reindeer: "https://images.shadcnspace.com/assets/hero-img/reindeer.webp",
  sleigh: "https://images.shadcnspace.com/assets/hero-img/sleigh.webp",
};

const Hero05Page = () => {
  return (
    <Hero05
      links={links}
      cta={cta}
      actions={actions}
      copy={copy}
      background={background}
      artwork={artwork}
    />
  );
};

export default Hero05Page;
