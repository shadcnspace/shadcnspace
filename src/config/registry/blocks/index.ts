import React, { JSX } from "react";
import { categories } from "./categories";
import { masterCategoriesArray } from "./masterCategories";

export type BlockCategory = {
  name: string
  title: string
  slug?: string
  metaTitle?: string
  metaDescription?: string
  metaKeywords?: string
}

export interface RegistryBlock {
  name: string;
  title: string;
  description: string;
  type?: string;
  categories: BlockCategory[];
  masterCategory: BlockCategory;
  dependencies?: string[];
  registryDependencies?: string[];
  component: React.LazyExoticComponent<() => JSX.Element>;
  files: { path: string; target?: string; type?: string }[];
  layout?: React.FC<{ children: React.ReactNode }>;
  isPro?: boolean;
  isDraft?: boolean;
  figmaLink?: string;
  created_at?: string;
  iframeHeight?: string | number;
}

const MasterCatWebsite = masterCategoriesArray[0];
const MasterCatEcommerce = masterCategoriesArray[1];
const MasterCatAdmin = masterCategoriesArray[2];

export const blocks: RegistryBlock[] = [
  {
    name: 'hero-01',
    title: 'Hero 01 - Agency Hero Section',
    description: 'Clean agency hero section designed for SaaS and startup websites, featuring bold headline, gradient background, trust badges, client logos, and high converting CTAs for lead generation.',
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2262-8794&t=1YcME6jZvCdiVSmg-1",
    dependencies: ["@iconify/react", "motion"],
    registryDependencies: ["button", "sheet", "navigation-menu"],
    iframeHeight: "770px",
    files: [
      {
        path: 'src/components/shadcn-space/blocks/hero-01/page.tsx',
        type: "registry:page",
        target: 'app/hero-01/page.tsx',
      },
      {
        path: 'src/assets/logo/logo.tsx',
        type: "registry:component",
        target: 'assets/logo/logo.tsx',
      },
      {
        path: 'src/components/shadcn-space/blocks/hero-01/index.tsx',
        type: "registry:page",
        target: 'components/shadcn-space/blocks/hero-01/index.tsx',
      },
      {
        path: 'src/components/shadcn-space/blocks/hero-01/hero.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/blocks/hero-01/hero.tsx',
      },
      {
        path: 'src/components/shadcn-space/blocks/hero-01/header.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/blocks/hero-01/header.tsx',
      },
      {
        path: 'src/components/shadcn-space/blocks/hero-01/brand-slider.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/blocks/hero-01/brand-slider.tsx',
      },
      {
        path: 'src/components/shadcn-space/animations/splash-cursor.jsx',
        type: "registry:component",
        target: 'components/shadcn-space/animations/splash-cursor.tsx',
      },
      {
        path: 'src/components/shadcn-space/animations/marquee.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/animations/marquee.tsx',
      }
    ],
    component: React.lazy(
      () => import('@/components/shadcn-space/blocks/hero-01/page')
    ),
    created_at: '2025-12-09T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.hero],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'hero-02',
    title: 'Hero 02 - Real Estate Hero Section',
    description: 'Luxury real estate hero section crafted for property listings, featuring immersive imagery, location highlight, key amenities, pricing details, and prominent Schedule a tour CTA for faster inquiries.',
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2262-9246&t=1YcME6jZvCdiVSmg-1",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["sheet", "button", "separator"],
    files: [{
      path: 'src/components/shadcn-space/blocks/hero-02/page.tsx',
      type: "registry:page",
      target: 'app/hero-02/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/hero-02/hero.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/hero-02/hero.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/hero-02/seamless-cloud.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/hero-02/seamless-cloud.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/hero-02/navbar.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/hero-02/navbar.tsx',
    },
    {
      path: 'src/components/shadcn-space/animations/marquee.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/animations/marquee.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/hero-02/index.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/hero-02/index.tsx',
    }],
    component: React.lazy(
      () => import('@/components/shadcn-space/blocks/hero-02/page')
    ),
    created_at: '2025-12-10T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.hero],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'hero-03',
    title: 'Hero 03 - Digital Agency Hero Section',
    description: 'High-impact digital agency hero section with cinematic background video, bold typography, brand driven headline, and clear CTA, perfect for creative studios and performance-focused marketing websites.',
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2262-9928&t=1YcME6jZvCdiVSmg-1",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: [
      "dropdown-menu",
    ],
    files: [{
      path: 'src/components/shadcn-space/blocks/hero-03/page.tsx',
      type: "registry:page",
      target: 'app/hero-03/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/hero-03/hero.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/hero-03/hero.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/hero-03/navbar.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/hero-03/navbar.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/hero-03/navlink.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/hero-03/navlink.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/hero-03/index.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/hero-03/index.tsx',
    },
    ],
    component: React.lazy(
      () => import('@/components/shadcn-space/blocks/hero-03/page')
    ),
    created_at: '2025-12-11T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.hero],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'feature-01',
    title: 'Feature 01 - Feature with Testimonials',
    description: 'A trust focused feature section combining a highlighted customer testimonial with supporting benefit cards, perfect for product or SaaS pages to showcase social proof and reinforce key advantages.',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2577-3409&t=1YcME6jZvCdiVSmg-1",
    type: "registry:block",
    dependencies: ["lucide-react"],
    iframeHeight: "800px",
    registryDependencies: [
      "card",
      "avatar"
    ],
    files: [{
      path: 'src/components/shadcn-space/blocks/feature-01/page.tsx',
      type: "registry:page",
      target: 'app/feature-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/feature-01/index.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/feature-01/index.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/feature-01/feature.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/feature-01/feature.tsx',
    },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/feature-01/page.tsx')),
    created_at: '2026-01-06T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.feature],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'feature-02',
    title: 'Feature 02 - Three Columns Feature with Icons',
    description: 'A clean three card feature grid with icons and concise copy, built for product or SaaS pages to communicate core benefits clearly while maintaining a developer friendly, scalable layout.',
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2570-1748&t=1YcME6jZvCdiVSmg-1",
    dependencies: ["lucide-react", "motion"],
    iframeHeight: "750px",
    registryDependencies: [
      "card",
      "badge",
      "button",
    ],
    files: [{
      path: 'src/components/shadcn-space/blocks/feature-02/page.tsx',
      type: "registry:page",
      target: 'app/feature-02/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/feature-02/index.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/feature-02/index.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/feature-02/feature.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/feature-02/feature.tsx',
    },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/feature-02/page.tsx')),
    created_at: '2026-01-07T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.feature],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'about-us-section-01',
    title: 'About Us 01 - Impact Metrics',
    description: 'A bold about us section combining value pillars, headline messaging, and performance counters, perfect for agencies or studios to highlight expertise, achievements, and credibility at a glance.',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2652-2629&t=1YcME6jZvCdiVSmg-1",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [{
      path: 'src/components/shadcn-space/blocks/about-us-01/page.tsx',
      type: "registry:page",
      target: 'app/about-us-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/about-us-01/index.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/about-us-01/index.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/about-us-01/about-us.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/about-us-01/about-us.tsx',
    },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/about-us-01/page')),
    created_at: '2026-01-08T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.aboutus],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'pricing-01',
    title: 'Pricing 01 - Startup Pricing Plans',
    description: 'A clean two tier pricing section with feature comparison, highlighted plans, and strong CTAs, suited for agencies, Startups & SaaS to convert visitors by clearly presenting value and monthly subscription options.',
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2547-18349&t=1YcME6jZvCdiVSmg-1",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: [
      "card",
      "badge",
      "separator",
      "button"
    ],
    files: [{
      path: 'src/components/shadcn-space/blocks/pricing-01/page.tsx',
      type: "registry:page",
      target: 'app/pricing-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/pricing-01/pricing.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/pricing-01/pricing.tsx',
    },
    ],
    component: React.lazy(
      () => import('@/components/shadcn-space/blocks/pricing-01/page')
    ),
    created_at: '2026-01-09T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.pricing],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "pricing-02",
    title: "Pricing 02 - Scalable Pricing Table",
    description:
      "A three tier pricing layout with a highlighted recommended plan, feature checklists, and clear CTAs, perfect for any website having pricing section to guide users toward the most valuable subscription option.",
    type: "registry:block",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["card", "badge", "separator", "button"],
    iframeHeight: "948px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/pricing-02/page.tsx",
        type: "registry:page",
        target: "app/pricing-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/pricing-02/pricing.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/pricing-02/pricing.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/pricing-02/page")
    ),
    created_at: "2026-01-10T17:42:25+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.pricing],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'testimonial-01',
    title: 'Testimonial 01 - Bentro Grid Testimonials',
    description: 'A multi card testimonial section combining customer quotes, imagery, and performance stats, ideal for showcasing social proof, building trust, and reinforcing brand credibility across product or agency websites.',
    type: "registry:block",
    dependencies: ["motion"],
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3024-8207&t=1YcME6jZvCdiVSmg-1",
    registryDependencies: [
      "card",
      "badge",
    ],
    iframeHeight: "1202px",
    files: [{
      path: 'src/components/shadcn-space/blocks/testimonial-01/page.tsx',
      type: "registry:page",
      target: 'app/testimonial-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/testimonial-01/testimonial.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/testimonial-01/testimonial.tsx',
    },
    ],
    component: React.lazy(
      () => import('@/components/shadcn-space/blocks/testimonial-01/page')
    ),
    created_at: '2026-01-11T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.testimonials],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'testimonial-02',
    title: 'Testimonial 02 - Testimonial Slider Showcase',
    description: 'A clean testimonial slider with customer photo, detailed quote, navigation controls, and partner logos—perfect for highlighting success stories and building instant trust on landing pages.',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2652-2639&t=1YcME6jZvCdiVSmg-1",
    type: "registry:block",
    dependencies: ["@iconify/react", "motion"],
    registryDependencies: [
      "badge",
      "carousel"
    ],
    files: [{
      path: 'src/components/shadcn-space/blocks/testimonial-02/page.tsx',
      type: "registry:page",
      target: 'app/testimonial-02/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/testimonial-02/testimonial.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/testimonial-02/testimonial.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/testimonial-02/index.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/testimonial-02/index.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/testimonial-02/brand-slider.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/testimonial-02/brand-slider.tsx',
    },
    {
      path: 'src/components/shadcn-space/animations/marquee.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/animations/marquee.tsx',
    }],
    iframeHeight: "800px",
    component: React.lazy(() => import('@/components/shadcn-space/blocks/testimonial-02/page')),
    created_at: '2026-01-12T18:53:10+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.testimonials],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'portfolio-01',
    title: 'Portfolio 01 - Clean Portfolio Grid',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2671-616&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A modern portfolio section displaying featured projects with tags, visuals, and categories, ideal for agencies or freelancers to showcase real-world transformations, expertise, and design impact.',
    type: "registry:block",
    dependencies: ["motion"],
    registryDependencies: [
      "card",
      "badge",
    ],
    iframeHeight: "1280px",
    files: [{
      path: 'src/components/shadcn-space/blocks/portfolio-01/page.tsx',
      type: "registry:page",
      target: 'app/portfolio-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/portfolio-01/portfolio.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/portfolio-01/portfolio.tsx',
    },
    ],
    component: React.lazy(
      () => import('@/components/shadcn-space/blocks/portfolio-01/page')
    ),
    created_at: '2026-01-13T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.portfolio],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "team-01",
    title: "Team 01 - Creative Team Showcase",
    description:
      "A vibrant team section featuring profile cards with roles and social links, perfect for agencies or startups to humanize their brand, highlight talent, and build authentic connections.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge"],
    iframeHeight: "800px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/team-01/page.tsx",
        type: "registry:page",
        target: "app/team-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/team-01/team.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/team-01/team.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/team-01/page.tsx")
    ),
    created_at: "2026-01-14T17:42:25+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.team],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "team-02",
    title: "Team 02 - Modern Team Grid",
    description:
      "A clean team grid with large profile cards, roles, and social icons, ideal for agencies or SaaS companies to introduce key members and strengthen brand authenticity.",
    type: "registry:block",
    dependencies: [],
    registryDependencies: ["badge"],
    iframeHeight: "800px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/team-02/page.tsx",
        type: "registry:page",
        target: "app/team-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/team-02/team.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/team-02/team.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/team-02/page.tsx")
    ),
    created_at: "2026-01-16T17:42:25+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.team],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'cta-01',
    title: 'CTA 01 - Gradient Call-to-Action Banner',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2683-1804&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A minimal full width CTA section with soft gradient background, persuasive headline, and primary action button, perfect for converting visitors into leads at the end of any page.',
    type: "registry:block",
    dependencies: ["@iconify/react", "motion"],
    registryDependencies: ["button"],
    files: [{
      path: 'src/components/shadcn-space/blocks/cta-01/page.tsx',
      type: "registry:page",
      target: 'app/cta-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/cta-01/cta.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/cta-01/cta.tsx',
    }],
    iframeHeight: "550px",
    component: React.lazy(() => import('@/components/shadcn-space/blocks/cta-01/page')),
    created_at: '2026-01-17T18:53:10+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.cta],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'cta-02',
    title: 'CTA 02 - Video Background CTA',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2683-1856&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A high impact call-to-action section with autoplay background video, bold overlay headline, primary button, and rotating ticker text, perfect for luxury brands or real estate to capture attention instantly.',
    type: "registry:block",
    dependencies: ["@iconify/react"],
    registryDependencies: ["separator"],
    files: [{
      path: 'src/components/shadcn-space/blocks/cta-02/page.tsx',
      type: "registry:page",
      target: 'app/cta-02/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/cta-02/cta.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/cta-02/cta.tsx',
    },
    {
      path: 'src/components/shadcn-space/animations/marquee.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/animations/marquee.tsx',
    }],
    iframeHeight: "620px",
    component: React.lazy(() => import('@/components/shadcn-space/blocks/cta-02/page')),
    created_at: '2026-01-18T18:53:10+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.cta],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'services-01',
    title: 'Services 01 - Creative Services Overview',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2683-2124&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A colorful services section with icon cards and dual CTAs, perfect for agencies to present core offerings, guide visitors to portfolios, and drive collaboration with clear next steps.',
    type: "registry:block",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: [
      "card",
      "badge",
      "button",
    ],
    files: [{
      path: 'src/components/shadcn-space/blocks/services-01/page.tsx',
      type: "registry:page",
      target: 'app/services-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/services-01/services.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/services-01/services.tsx',
    },
    ],
    component: React.lazy(
      () => import('@/components/shadcn-space/blocks/services-01/page')
    ),
    created_at: '2026-01-19T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.services],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'services-02',
    title: 'Services 02 - Services Animated Block',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2683-2562&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A premium dark mode services section with interactive list, visual preview, and detailed descriptions, ideal for creative agencies to showcase capabilities while maintaining a bold, modern brand presence.',
    type: "registry:block",
    dependencies: ["@iconify/react"],
    registryDependencies: ["badge", "button"],
    files: [{
      path: 'src/components/shadcn-space/blocks/services-02/page.tsx',
      type: "registry:page",
      target: 'app/services-02/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/services-02/services.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/services-02/services.tsx',
    }],
    iframeHeight: "950px",
    component: React.lazy(() => import('@/components/shadcn-space/blocks/services-02/page')),
    created_at: '2026-01-20T18:53:10+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.services],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'faq-01',
    title: 'FAQ 01 - Expandable FAQ Section',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2683-2701&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A clean accordion style FAQ section with expandable answers, ideal for agencies or SaaS sites to address common questions, reduce friction, and improve user confidence before conversion.',
    type: "registry:block",
    dependencies: ["@iconify/react"],
    registryDependencies: ["badge", "accordion"],
    files: [{
      path: 'src/components/shadcn-space/blocks/faq-01/page.tsx',
      type: "registry:page",
      target: 'app/faq-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/faq-01/faq.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/faq-01/faq.tsx',
    }],
    iframeHeight: "900px",
    component: React.lazy(() => import('@/components/shadcn-space/blocks/faq-01/page')),
    created_at: '2026-01-22T18:53:10+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.Faqs],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'newsletter-01',
    title: 'Newsletter 01 - Newsletter Subscription CTA',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2683-2897&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A minimal newsletter signup section with bold headline, social-proof subtext, and inline email form, ideal for capturing leads and growing your audience with a frictionless experience.',
    type: "registry:block",
    dependencies: ["@iconify/react"],
    registryDependencies: ["input-group"],
    files: [{
      path: 'src/components/shadcn-space/blocks/newsletter-01/page.tsx',
      type: "registry:page",
      target: 'app/newsletter-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/newsletter-01/newsletter.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/newsletter-01/newsletter.tsx',
    }],
    iframeHeight: "578px",
    component: React.lazy(() => import('@/components/shadcn-space/blocks/newsletter-01/page')),
    created_at: '2026-01-23T18:53:10+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.newsletter],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'blog-01',
    title: 'Blog 01 - Latest Blog & News Grid',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-1278&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A modern blog section with featured posts, large thumbnails, publish dates, and headlines, ideal for sharing agency updates, design insights, and thought leadership to keep visitors engaged.',
    type: "registry:block",
    dependencies: ["motion"],
    registryDependencies: [
      "card",
      "badge",
    ],
    iframeHeight: "820px",
    files: [{
      path: 'src/components/shadcn-space/blocks/blog-01/page.tsx',
      type: "registry:page",
      target: 'app/blog-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/blog-01/blog.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/blog-01/blog.tsx',
    },
    ],
    component: React.lazy(
      () => import('@/components/shadcn-space/blocks/blog-01/page')
    ),
    created_at: '2025-12-07T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.blog],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'contact-01',
    title: 'Contact 01 - Project Inquiry Contact Form',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-5036&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A conversion focused contact section with project inquiry form, contact details, and trust badges, ideal for agencies or freelancers to capture qualified leads and start meaningful client conversations.',
    type: "registry:block",
    dependencies: [""],
    registryDependencies: [
      "card",
      "button",
      "input",
      "textarea",
      "checkbox",
      "label",
      "select",
      "separator",
    ],
    files: [{
      path: 'src/components/shadcn-space/blocks/contact-01/page.tsx',
      type: "registry:page",
      target: 'app/contact-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/contact-01/index.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/contact-01/index.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/contact-01/contact-info.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/contact-01/contact-info.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/contact-01/contact-form.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/contact-01/contact-form.tsx',
    },
    {
      path: 'src/components/shadcn-space/animations/marquee.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/animations/marquee.tsx',
    },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/contact-01/page.tsx')),
    created_at: '2025-12-08T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.contact],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "navbar-01",
    title: "Navbar 01 - Minimal Agency Navbar",
    description:
      "A clean top navigation bar with logo, page links, and standout CTA button, ideal for agency or SaaS websites to guide users and drive collaboration effortlessly.",
    type: "registry:block",
    dependencies: ["@iconify/react"],
    registryDependencies: ["button", "dropdown-menu", "navigation-menu"],
    iframeHeight: "300px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/navbar-01/page.tsx",
        type: "registry:page",
        target: "app/navbar-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/navbar-01/navbar.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/navbar-01/navbar.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/navbar-01/page.tsx")
    ),
    created_at: "2025-12-09T17:42:25+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.navbar],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'footer-01',
    title: 'Footer 01 - Agency Footer Layout',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=2683-5671&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A clean multi column footer with brand summary, sitemap links, legal pages, contact details, and social icons, perfect for agencies to provide clarity, trust, and easy navigation.',
    type: "registry:block",
    dependencies: [],
    registryDependencies: [
      "separator",
    ],
    iframeHeight: "516px",
    files: [{
      path: 'src/components/shadcn-space/blocks/footer-01/page.tsx',
      type: "registry:page",
      target: 'app/footer-01/page.tsx',
    },
    {
      path: 'src/assets/logo/logo.tsx',
      type: "registry:component",
      target: 'assets/logo/logo.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/footer-01/footer.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/footer-01/footer.tsx',
    },
    ],
    component: React.lazy(
      () => import('@/components/shadcn-space/blocks/footer-01/page')
    ),
    created_at: '2025-12-10T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.footer],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'footer-02',
    title: 'Footer 02 - Dark Conversion Footer',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-5041&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A bold dark themed footer with newsletter signup, strong contact CTA, navigation links, and legal pages, ideal for real estate or SaaS websites to drive engagement at the page end.',
    type: "registry:block",
    dependencies: [],
    registryDependencies: ["button", "input", "separator"],
    files: [{
      path: 'src/components/shadcn-space/blocks/footer-02/page.tsx',
      type: "registry:page",
      target: 'app/footer-02/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/footer-02/footer.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/footer-02/footer.tsx',
    }],
    iframeHeight: "656px",
    component: React.lazy(() => import('@/components/shadcn-space/blocks/footer-02/page')),
    created_at: '2025-12-11T18:53:10+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.footer],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'footer-03',
    title: 'Footer 03 - Minimal Brand Footer',
    description: 'A minimal footer with a brand mark and tagline, three link columns, and a bottom bar with copyright and a short notice, in light and dark mode.',
    type: "registry:block",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [{
      path: 'src/components/shadcn-space/blocks/footer-03/page.tsx',
      type: "registry:page",
      target: 'app/footer-03/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/footer-03/footer.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/footer-03/footer.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/footer-03/subfooter.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/footer-03/subfooter.tsx',
    }],
    iframeHeight: "400px",
    component: React.lazy(() => import('@/components/shadcn-space/blocks/footer-03/page')),
    created_at: '2026-11-03T13:00:00+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.footer],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "sidebar-01",
    title: "Sidebar 01 - Admin Dashboard Sidebar",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-4995&t=s6w7yYhqg5U0ajyZ-1",
    description:
      "A collapsible sidebar navigation with grouped menus, icons, and upgrade CTA, perfect for admin dashboards to organize pages, widgets, and apps while keeping workflows fast and intuitive.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["sidebar", "scroll-area", "collapsible", "card", "button"],
    files: [
      {
        path: "src/components/shadcn-space/blocks/sidebar-01/page.tsx",
        type: "registry:page",
        target: "app/sidebar-01/page.tsx",
      },
      {
        path: "src/assets/logo/logo.tsx",
        type: "registry:component",
        target: "assets/logo/logo.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/sidebar-01/nav-main.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/sidebar-01/nav-main.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/sidebar-01/page")
    ),
    created_at: "2025-12-12T18:53:10+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.sidebars],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'statistics-01',
    title: 'Statistics 01 - KPI Summary Cards',
    description: 'A compact statistics section with KPI cards highlighting earnings, expenses, weekly sales, and orders, ideal for admin dashboards to surface key business metrics at a glance.',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-4897&t=s6w7yYhqg5U0ajyZ-1",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "button", "card", "separator"],
    files: [
      {
        path: 'src/components/shadcn-space/blocks/statistics-01/page.tsx',
        type: "registry:page",
        target: 'app/statistics-01/page.tsx',
      },
      {
        path: 'src/components/shadcn-space/blocks/statistics-01/statistics.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/blocks/statistics-01/statistics.tsx',
      },
    ],
    component: React.lazy(
      () =>
        import('@/components/shadcn-space/blocks/statistics-01/page')
    ),
    created_at: '2025-12-13T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.statistics],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'statistics-02',
    title: 'Statistics 02 - Business Metrics Bar',
    description: 'A horizontal KPI bar displaying orders, sales, profit, and expenses with weekly change indicators, ideal for dashboards to monitor short-term performance and trends at a glance.',
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-4896&t=s6w7yYhqg5U0ajyZ-1",
    dependencies: ["@iconify/react"],
    registryDependencies: ["card", "badge"],
    files: [
      {
        path: 'src/components/shadcn-space/blocks/statistics-02/page.tsx',
        type: "registry:page",
        target: 'app/statistics-02/page.tsx',
      },
      {
        path: 'src/components/shadcn-space/blocks/statistics-02/statistics.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/blocks/statistics-02/statistics.tsx'
      },
    ],
    component: React.lazy(
      () =>
        import('@/components/shadcn-space/blocks/statistics-02/page')
    ),
    created_at: '2025-12-14T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.statistics],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'chart-01',
    title: 'Chart 01 - Sales Performance Bar Chart',
    description: 'An interactive stacked bar chart displaying monthly earnings, profit, and expenses, ideal for admin dashboards to visualize financial trends, track growth, and support data-driven business decisions.',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3380-11076&t=s6w7yYhqg5U0ajyZ-1",
    type: "registry:block",
    dependencies: ["recharts"],
    registryDependencies: ["card", "chart", "badge"],
    files: [{
      path: 'src/components/shadcn-space/blocks/chart-01/page.tsx',
      type: "registry:page",
      target: 'app/chart-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/chart-01/chart.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/chart-01/chart.tsx',
    }],
    component: React.lazy(
      () =>
        import('@/components/shadcn-space/blocks/chart-01/page')
    ),
    created_at: '2025-12-15T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.charts],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'chart-02',
    title: 'Chart 02 - Earnings Pie Chart',
    description: 'A clean donut chart widget summarizing total earnings with source-wise breakdown, perfect for admin dashboards to compare revenue streams, monitor growth, and highlight performance insights.',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-4895&t=s6w7yYhqg5U0ajyZ-1",
    type: "registry:block",
    dependencies: ["recharts"],
    registryDependencies: ["card", "chart", "badge"],
    files: [{
      path: 'src/components/shadcn-space/blocks/chart-02/page.tsx',
      type: "registry:page",
      target: 'app/chart-02/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/chart-02/chart.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/chart-02/chart.tsx',
    }],
    component: React.lazy(
      () =>
        import('@/components/shadcn-space/blocks/chart-02/page')
    ),
    created_at: '2025-12-16T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.charts],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'chart-03',
    title: 'Chart 03 - Yearly Sales Comparison',
    description: 'A smooth line chart comparing this year versus last year sales with summary stats, ideal for dashboards to visualize performance trends and identify seasonal growth patterns quickly.',
    type: "registry:block",
    dependencies: ["lucide-react", "recharts"],
    registryDependencies: ["card", "chart", "badge"],
    files: [{
      path: 'src/components/shadcn-space/blocks/chart-03/page.tsx',
      type: "registry:page",
      target: 'app/chart-03/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/chart-03/chart.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/chart-03/chart.tsx',
    }],
    component: React.lazy(
      () =>
        import('@/components/shadcn-space/blocks/chart-03/page')
    ),
    created_at: '2025-12-17T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.charts],
    masterCategory: MasterCatAdmin,
  },

  {
    name: 'charts-04',
    title: 'Chart 04 - Weekly Sales',
    description: 'A compact bar chart widget showing daily sales for the past week with trend indicator, perfect for dashboards to highlight short-term performance and spot high-activity days instantly.',
    type: "registry:block",
    dependencies: ["lucide-react", "recharts"],
    registryDependencies: ["card", "badge", "dropdown-menu"],
    files: [{
      path: 'src/components/shadcn-space/blocks/chart-04/page.tsx',
      type: "registry:page",
      target: 'app/chart-04/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/chart-04/chart.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/chart-04/chart.tsx',
    }],
    component: React.lazy(
      () =>
        import('@/components/shadcn-space/blocks/chart-04/page')
    ),
    created_at: '2025-12-18T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.charts],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'bentogrid-01',
    title: 'Bento Grid 01 - Bento Grid Section',
    description: 'A visually rich bento grid that brings the world closer—highlighting stunning locations, cultural moments, and unforgettable experiences in a dynamic, bite-sized layout.',
    type: "registry:block",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [],
    iframeHeight: "1240px",
    files: [{
      path: 'src/components/shadcn-space/blocks/bento-grid-01/page.tsx',
      type: "registry:page",
      target: 'app/bento-grid-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/bento-grid-01/bentogrid.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/bento-grid-01/bentogrid.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/bento-grid-01/AnimatedUiBlock.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/bento-grid-01/AnimatedUiBlock.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/bento-grid-01/ReminderAnimation.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/bento-grid-01/ReminderAnimation.tsx',
    },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/bento-grid-01/page')),
    created_at: '2025-12-19T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.bentogrid],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "dashboard-shell-01",
    title: "Dashboard Shell 01",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=4119-1651&t=s6w7yYhqg5U0ajyZ-1",
    description: "A modern dashboard shell with a sidebar and header, ideal for admin dashboards to organize and navigate through different sections.",
    type: "registry:block",
    dependencies: ["lucide-react", "recharts", "motion"],
    registryDependencies: ["sidebar", "scroll-area", "card", "button", "badge", "chart", "collapsible", "dropdown-menu", "separator", "checkbox", "progress", "table"],
    files: [{
      path: 'src/components/shadcn-space/blocks/dashboard-shell-01/page.tsx',
      type: "registry:page",
      target: 'app/dashboard-shell-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/dashboard-shell-01/salesbycountrywidget.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/dashboard-shell-01/salesbycountrywidget.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/dashboard-shell-01/site-header.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/dashboard-shell-01/site-header.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/dashboard-shell-01/top-product-table.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/dashboard-shell-01/top-product-table.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/dashboard-shell-01/statistics.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/dashboard-shell-01/statistics.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/dashboard-shell-01/sales-overview-chart.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/dashboard-shell-01/sales-overview-chart.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/dashboard-shell-01/nav-main.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/dashboard-shell-01/nav-main.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/dashboard-shell-01/earning-report-chart.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/dashboard-shell-01/earning-report-chart.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/dashboard-shell-01/app-sidebar.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/dashboard-shell-01/app-sidebar.tsx',
    },
    ],
    iframeHeight: "656px",
    component: React.lazy(() => import('@/components/shadcn-space/blocks/dashboard-shell-01/page')),
    created_at: '2025-12-20T18:53:10+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.dashboardShell],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'dialog-block-01',
    title: 'Dialog 01 - Newsletter Subscription Dialog',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-6027&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A modern modal popup for capturing newsletter signups with a friendly hero image, email field, opt-out checkbox, and clear call-to-action to boost conversions.',
    type: "registry:block",
    dependencies: [""],
    registryDependencies: [
      "dialog",
      "button",
      "input",
      "field",
      "checkbox"
    ],
    iframeHeight: "600px",
    files: [{
        path: "src/components/shadcn-space/blocks/dialog-block-01/page.tsx",
        type: "registry:page",
        target: "app/dialog-block-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/dialog-block-01/dialog.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/dialog-block-01/dialog.tsx",
      },

    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/dialog-block-01/page')),
    created_at: '2025-12-21T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.dialog],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'forgot-password-01',
    title: 'Forgot Password 01 - Forgot Your Password Page',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-6013&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A minimal password recovery page that lets users request a secure reset link via email, helping reduce friction and support issues in authentication flows.',
    type: "registry:block",
    dependencies: [""],
    registryDependencies: [
      "button",
      "card",
      "input",
      "field",
    ],
    files: [{
      path: 'src/components/shadcn-space/blocks/forgot-password-01/page.tsx',
      type: "registry:page",
      target: 'app/forgot-password-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/forgot-password-01/forgot-password.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/forgot-password-01/forgot-password.tsx',
    },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/forgot-password-01/page')),
    created_at: '2025-12-24T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.forgotPassword],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'forms-01',
    title: 'Forms 01 - Edit Profile Form',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-6032&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A user-friendly profile editing form with avatar upload, personal details, privacy controls, and action toggles, perfect for managing account information inside modern SaaS dashboards.',
    type: "registry:block",
    dependencies: [],
    registryDependencies: [
      "card",
      "button",
      "input",
      "field",
      "switch",
      "label"
    ],
    iframeHeight: "800px",
    files: [{
      path: 'src/components/shadcn-space/blocks/forms-01/page.tsx',
      type: "registry:page",
      target: 'app/forms-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/forms-01/profile-form.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/forms-01/profile-form.tsx',
    },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/forms-01/page')),
    created_at: '2025-12-25T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.forms],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'gallery-01',
    title: 'Gallery 01 - Image Gallery Section',
    description: 'Explore a curated collection of breathtaking destinations and unforgettable experiences from around the world.',
    type: "registry:block",
    dependencies: [],
    registryDependencies: ["card"],
    iframeHeight: "900px",
    files: [{
      path: 'src/components/shadcn-space/blocks/gallery-01/page.tsx',
      type: "registry:page",
      target: 'app/gallery-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/gallery-01/gallery.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/gallery-01/gallery.tsx',
    },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/gallery-01/page')),
    created_at: '2025-12-26T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.gallery],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'login-01',
    title: 'Login 01 - Developer-Friendly Login Page',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-6003&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A clean, secure login page with Google and GitHub authentication, remember-me support, and password recovery, built for modern SaaS products using shadcn UI.',
    type: "registry:block",
    dependencies: [""],
    registryDependencies: [
      "card",
      "button",
      "input",
      "checkbox",
      "field"
    ],
    iframeHeight: "780px",
    files: [{
      path: 'src/components/shadcn-space/blocks/login-01/page.tsx',
      type: "registry:page",
      target: 'app/login-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/login-01/login.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/login-01/login.tsx',
    },

    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/login-01/page')),
    created_at: '2025-12-27T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.login],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'logo-cloud-01',
    title: 'Logo Cloud 01',
    description: 'A simple logo cloud built with Shadcn styling, using a subtle background, underlined heading, and a flexible grid of brand images that adapts smoothly across screen sizes.',
    type: "registry:block",
    dependencies: [""],
    registryDependencies: [],
    iframeHeight: "500px",
    files: [{
      path: 'src/components/shadcn-space/blocks/logo-cloud-01/page.tsx',
      type: "registry:page",
      target: 'app/logo-cloud-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/logo-cloud-01/logo-cloud.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/logo-cloud-01/logo-cloud.tsx',
    },
    {
      path: 'src/components/shadcn-space/animations/marquee.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/animations/marquee.tsx',
    }
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/logo-cloud-01/page')),
    created_at: '2025-12-28T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.logoCloud],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'register-01',
    title: 'Register 01 - Simple & Secure Signup Page',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-6008&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A streamlined signup page with Google and GitHub authentication, clean form fields, and conversion-focused layout, perfect for SaaS onboarding built with shadcn UI.',
    type: "registry:block",
    dependencies: [""],
    registryDependencies: [
      "card",
      "button",
      "input",
      "field"
    ],
    iframeHeight: "810px",
    files: [{
      path: 'src/components/shadcn-space/blocks/register-01/page.tsx',
      type: "registry:page",
      target: 'app/register-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/register-01/register.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/register-01/register.tsx',
    },

    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/register-01/page')),
    created_at: '2025-12-29T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.register],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'table-01',
    title: 'Table 01 - Project Management Table',
    description: 'A sortable projects table with manager, team avatars, progress indicators, search, and pagination, ideal for admin dashboards to track project status and streamline team workflows efficiently.',
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-5025&t=s6w7yYhqg5U0ajyZ-1",
    dependencies: ["lucide-react", "simplebar-react"],
    registryDependencies: ["card", "progress", "checkbox", "table", "dropdown-menu"],
    files: [{
      path: 'src/components/shadcn-space/blocks/table-01/page.tsx',
      type: "registry:page",
      target: 'app/table-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/table-01/table.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/table-01/table.tsx',
    }],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/table-01/table')),
    created_at: '2025-12-10T18:53:10+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.tables],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "topbar-01",
    title: "Topbar 01 - Simple Navigation Topbar",
    description:
      "Clean navigation topbar with brand logo, navigation menu, notifications, language switcher, and user profile. Ideal for admin panels, SaaS platforms, internal tools, and business applications.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "badge",
      "sidebar",
      "button",
      "separator",
      "avatar",
      "dropdown-menu",
      "navigation-menu",
    ],
    files: [
      {
        path: "src/components/shadcn-space/blocks/topbar-01/page.tsx",
        type: "registry:page",
        target: "app/topbar-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-01/dropdown-language.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-01/dropdown-language.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-01/dropdown-profile.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-01/dropdown-profile.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-01/notification-dropdown.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-01/notification-dropdown.tsx",
      },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/topbar-01/page')),
    created_at: "2025-12-17T18:53:10+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.topbars],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "topbar-02",
    title: "Topbar 02 - Navigation Mega Menu Topbar",
    description:
      "Multi level topbar with categorized navigation, quick access links, notifications, and user profile in a clean horizontal layout. Ideal for documentation sites, design systems, developer platforms, and large web applications.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "sidebar",
      "sheet",
      "button",
      "separator",
      "avatar",
      "accordion",
      "dropdown-menu",
      "navigation-menu",
      "badge",
      "scroll-area",
    ],
    iframeHeight: "710px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/topbar-02/page.tsx",
        type: "registry:page",
        target: "app/topbar-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-02/data.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-02/data.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-02/types.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-02/types.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-02/header/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-02/header/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-02/header/sidebar.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-02/header/sidebar.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-02/header/desktop-nav.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-02/header/desktop-nav.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-02/header/dropdown-language.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-02/header/dropdown-language.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-02/header/dropdown-profile.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-02/header/dropdown-profile.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-02/header/notification-dropdown.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-02/header/notification-dropdown.tsx",
      },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/topbar-02/page')),
    created_at: "2026-02-17T06:14:38+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.topbars],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "topbar-03",
    title: "Topbar 03 - Login Action Topbar",
    description:
      "Navigation topbar with primary links, login action, notifications, and user profile for quick access. Ideal for SaaS products, documentation portals, developer tools, and web applications.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "sidebar",
      "sheet",
      "button",
      "separator",
      "avatar",
      "accordion",
      "dropdown-menu",
      "navigation-menu",
      "badge",
      "scroll-area",
    ],
    files: [
      {
        path: "src/components/shadcn-space/blocks/topbar-03/page.tsx",
        type: "registry:page",
        target: "app/topbar-03/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-03/data.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-03/data.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-03/types.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-03/types.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-03/header/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-03/header/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-03/header/sidebar.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-03/header/sidebar.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-03/header/desktop-nav.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-03/header/desktop-nav.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-03/header/dropdown-language.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-03/header/dropdown-language.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-03/header/dropdown-profile.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-03/header/dropdown-profile.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-03/header/notification-dropdown.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-03/header/notification-dropdown.tsx",
      },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/topbar-03/page')),
    created_at: "2026-02-17T06:15:38+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.topbars],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "topbar-04",
    title: "Topbar 04 - Centered Navigation Topbar",
    description:
      "Centered navigation topbar with brand logo, quick access links, notifications, and profile actions. Ideal for SaaS products, documentation websites, and modern web applications.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "sidebar",
      "sheet",
      "button",
      "separator",
      "avatar",
      "accordion",
      "dropdown-menu",
      "scroll-area",
      "navigation-menu",
      "badge",
    ],
    files: [
      {
        path: "src/components/shadcn-space/blocks/topbar-04/page.tsx",
        type: "registry:page",
        target: "app/topbar-04/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-04/data.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-04/data.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-04/types.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-04/types.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-04/header/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-04/header/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-04/header/sidebar.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-04/header/sidebar.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-04/header/desktop-nav.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-04/header/desktop-nav.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-04/header/dropdown-language.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-04/header/dropdown-language.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-04/header/dropdown-profile.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-04/header/dropdown-profile.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-04/header/notification-dropdown.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-04/header/notification-dropdown.tsx",
      },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/topbar-04/page')),
    created_at: "2026-02-17T06:16:38+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.topbars],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "topbar-05",
    title: "Topbar 05 - Sidebar Integrated Topbar",
    description:
      "Topbar paired with a collapsible sidebar, combining primary navigation, quick actions, notifications, and user controls in a unified workspace layout.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "sidebar",
      "sheet",
      "button",
      "separator",
      "avatar",
      "accordion",
      "dropdown-menu",
      "scroll-area",
      "navigation-menu",
      "badge",
    ],
    files: [
      {
        path: "src/components/shadcn-space/blocks/topbar-05/page.tsx",
        type: "registry:page",
        target: "app/topbar-05/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-05/data.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-05/data.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-05/types.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-05/types.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-05/header/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-05/header/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-05/header/desktop-nav.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-05/header/desktop-nav.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-05/header/dropdown-language.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-05/header/dropdown-language.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-05/header/dropdown-profile.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-05/header/dropdown-profile.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-05/header/notification-dropdown.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-05/header/notification-dropdown.tsx",
      },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/topbar-05/page')),
    created_at: "2026-02-17T06:17:38+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.topbars],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "topbar-06",
    title: "Topbar 06 - Search Focused Topbar",
    description:
      "Clean topbar with a prominent search bar, sidebar toggle, notifications, and profile actions for faster navigation and content discovery.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "sidebar",
      "sheet",
      "button",
      "separator",
      "avatar",
      "accordion",
      "dropdown-menu",
      "scroll-area",
      "navigation-menu",
      "badge",
      "dialog",
      "input",
    ],
    files: [
      {
        path: "src/components/shadcn-space/blocks/topbar-06/page.tsx",
        type: "registry:page",
        target: "app/topbar-06/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-06/data.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-06/data.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-06/header/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-06/header/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-06/header/search.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/topbar-06/header/search.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-06/header/dropdown-language.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-06/header/dropdown-language.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-06/header/dropdown-profile.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-06/header/dropdown-profile.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/topbar-06/header/notification-dropdown.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/topbar-06/header/notification-dropdown.tsx",
      },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/topbar-06/page')),
    created_at: "2026-02-17T06:18:38+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.topbars],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'two-factor-authentication-01',
    title: 'Two Factor Authentication 01 - Two-Factor Authentication Page',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-6022&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A secure two-factor authentication screen with one-time code inputs and resend option, adding an extra protection layer to your SaaS login and user accounts.',
    type: "registry:block",
    dependencies: [""],
    registryDependencies: [
      "card",
      "button",
      "field",
      "inputotp"
    ],
    iframeHeight: "555px",
    files: [{
      path: 'src/components/shadcn-space/blocks/two-factor-authentication-01/page.tsx',
      type: "registry:page",
      target: 'app/two-factor-authentication-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/two-factor-authentication-01/two-factor-auth.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/two-factor-authentication-01/two-factor-auth.tsx',
    },

    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/two-factor-authentication-01/page')),
    created_at: '2026-01-15T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.twoFactorAuth],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'verify-email-01',
    title: 'Verify Email 01 - Email Verification Page',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-6018&t=s6w7yYhqg5U0ajyZ-1",
    description: 'A clean email verification screen that confirms account activation, guides users to check their inbox, and offers resend functionality for a smooth onboarding experience.',
    type: "registry:block",
    dependencies: [""],
    registryDependencies: [
      "button",
      "card",
      "field",
    ],
    files: [{
      path: 'src/components/shadcn-space/blocks/verify-email-01/page.tsx',
      type: "registry:page",
      target: 'app/verify-email-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/verify-email-01/verify-email.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/verify-email-01/verify-email.tsx',
    },
    ],
    component: React.lazy(() => import('@/components/shadcn-space/blocks/verify-email-01/page')),
    created_at: '2026-01-15T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.verifyEmail],
    masterCategory: MasterCatWebsite,
  },
  {
    name: 'widget-01',
    title: 'Widget 01 - Analytics Overview Widget',
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-4924&t=1YcME6jZvCdiVSmg-1",
    description: 'A compact analytics widget displaying earnings and expenses with growth indicators, perfect for admin dashboards to provide quick financial insights without overwhelming the interface.',
    type: "registry:block",
    dependencies: ["@iconify/react"],
    registryDependencies: ["card", "separator", "badge"],
    files: [{
      path: 'src/components/shadcn-space/blocks/widget-01/page.tsx',
      type: "registry:page",
      target: 'app/widget-01/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/widget-01/widget.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/widget-01/widget.tsx',
    }],
    component: React.lazy(
      () =>
        import('@/components/shadcn-space/blocks/widget-01/page')
    ),
    created_at: '2026-01-13T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.widgets],
    masterCategory: MasterCatAdmin,
  },
  {
    name: 'widget-02',
    title: 'Widget 02 - Sales by Country Widget',
    description: 'A ranked country wise sales widget with flags, revenue values, and growth indicators, ideal for dashboards to monitor geographic performance and spot emerging market trends quickly.',
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-4925&t=s6w7yYhqg5U0ajyZ-1",
    dependencies: ["@iconify/react", "motion"],
    registryDependencies: ["card", "badge", "dropdown-menu", "separator"],
    files: [{
      path: 'src/components/shadcn-space/blocks/widget-02/page.tsx',
      type: "registry:page",
      target: 'app/widget-02/page.tsx',
    },
    {
      path: 'src/components/shadcn-space/blocks/widget-02/widget.tsx',
      type: "registry:component",
      target: 'components/shadcn-space/blocks/widget-02/widget.tsx',
    }],
    component: React.lazy(
      () =>
        import('@/components/shadcn-space/blocks/widget-02/page')
    ),
    created_at: '2026-01-14T17:42:25+05:30',
    isPro: false,
    isDraft: false,
    categories: [categories.widgets],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "product-overview-01",
    title: "Product Overview 01 - For Skincare Product",
    description: "A structured skincare layout featuring image grid previews, descriptive content, pricing details, size selection, and collapsible sections for ingredients, shipping, and product overview information.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "button", "separator", "accordion", "sonner"],
    iframeHeight: "966px",
    figmaLink: "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=12984-78&m=dev",
    files: [
      {
        path: "src/components/shadcn-space/blocks/product-overview-01/page.tsx",
        type: "registry:page",
        target: "app/product-overview-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/product-overview-01/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/product-overview-01/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/product-overview-01/product-overview.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/product-overview-01/product-overview.tsx",
      }
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/product-overview-01/page"),
    ),
    created_at: "2026-05-12T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.productoverview],
    masterCategory: MasterCatEcommerce,
  },
  {
    name: "product-category-01",
    title: "Product Category 01 - Horizontal List",
    description: "A horizontal category list displaying product groups with icons, item counts, and quick links, enabling users to scan categories quickly and navigate products efficiently.",
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=13099-1600&t=KGvaYGGej1bAHRtQ-1",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [],
    iframeHeight: "370px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/product-category-01/page.tsx",
        type: "registry:page",
        target: "app/product-category-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/product-category-01/product-category.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/product-category-01/product-category.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/product-category-01/page"),
    ),
    created_at: "2026-05-12T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.productCategory],
    masterCategory: MasterCatEcommerce,
  },
  {
    name: "product-category-02",
    title: "Product Category 02 - Image Based",
    description: "A product category section built with image-driven cards and filters, enabling faster discovery through visuals and improving navigation across different product groups.",
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=13099-1600&t=KGvaYGGej1bAHRtQ-1",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    iframeHeight: "820px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/product-category-02/page.tsx",
        type: "registry:page",
        target: "app/product-category-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/product-category-02/product-category.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/product-category-02/product-category.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/product-category-02/page"),
    ),
    created_at: "2026-05-12T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.productCategory],
    masterCategory: MasterCatEcommerce,
  },
  {
    name: "product-listing-01",
    title: "Product Listing 01 - Multi Column Grid",
    description: "A multi-column layout featuring product cards with images, reviews, and pricing details, helping users scan, compare, and select products quickly.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "badge", "card"],
    iframeHeight: "680px",
    figmaLink: "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=12984-78&m=dev",
    files: [
      {
        path: "src/components/shadcn-space/blocks/product-listing-01/page.tsx",
        type: "registry:page",
        target: "app/product-listing-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/product-listing-01/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/product-listing-01/index.tsx"
      },
      {
        path: "src/components/shadcn-space/blocks/product-listing-01/product-card.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/product-listing-01/product-card.tsx",
      }
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/product-listing-01/page"),
    ),
    created_at: "2026-05-12T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.productlisting],
    masterCategory: MasterCatEcommerce,
  },
  {
    name: "checkout-01",
    title: "Checkout 01 - Tabbed Billing Checkout",
    description: "A clean checkout interface with tab-based payment selection, subscription pricing details, and streamlined billing inputs for smooth transaction flows.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "card", "input", "label", "select", "tabs"],
    iframeHeight: "1118px",
    figmaLink: "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=15236-792&t=KznLsT53HQRhTgNz-1",
    files: [
      {
        path: "src/components/shadcn-space/blocks/checkout-01/page.tsx",
        type: "registry:page",
        target: "app/checkout-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/checkout-01/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/checkout-01/index.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/checkout-01/page"),
    ),
    created_at: "2026-05-26T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.checkout],
    masterCategory: MasterCatEcommerce,
  },
  {
    name: "empty-state-01",
    title: "Empty State 01 - No Projects Yet",
    description:
      "A compact, bordered card empty state with a folder icon, heading, description, and a single primary call-to-action, ideal for project lists and dashboards before anything has been created.",
    type: "registry:block",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button", "empty"],
    iframeHeight: "450px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/empty-state-01/page.tsx",
        type: "registry:page",
        target: "app/empty-state-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/empty-state-01/empty-state.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/empty-state-01/empty-state.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/empty-state-01/page"),
    ),
    created_at: "2026-07-21T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.emptyState],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "empty-state-02",
    title: "Empty State 02 - Invite Your Team",
    description:
      "A centered empty state with a custom illustration, heading, description, and two calls-to-action for inviting teammates or copying a shareable invite link, complete with an animated copy confirmation.",
    type: "registry:block",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button", "empty"],
    iframeHeight: "450px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/empty-state-02/page.tsx",
        type: "registry:page",
        target: "app/empty-state-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/empty-state-02/empty-state.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/empty-state-02/empty-state.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/empty-state-02/page"),
    ),
    created_at: "2026-07-21T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.emptyState],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "empty-state-03",
    title: "Empty State 03 - Chart Data Empty State",
    description:
      "A simple card-based empty state with a chart-themed icon, title, description, and primary connection CTA button, perfect for dashboards before metric data sources are connected.",
    type: "registry:block",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button", "empty", "card"],
    iframeHeight: "430px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/empty-state-03/page.tsx",
        type: "registry:page",
        target: "app/empty-state-03/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/empty-state-03/empty-state.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/empty-state-03/empty-state.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/empty-state-03/page"),
    ),
    created_at: "2026-07-21T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.emptyState],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "dashboard-header-01",
    title: "Dashboard Header 01 - Simple Navigation Header",
    description:
      "Clean dashboard header with brand logo, navigation menu, notifications, language switcher, and user profile. Ideal for admin panels, SaaS platforms, internal tools, and business applications.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "badge",
      "sidebar",
      "button",
      "separator",
      "avatar",
      "dropdown-menu",
      "navigation-menu",
    ],
    files: [
      {
        path: "src/components/shadcn-space/blocks/dashboard-header-01/page.tsx",
        type: "registry:page",
        target: "app/dashboard-header-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/dashboard-header-01/dropdown-language.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/dashboard-header-01/dropdown-language.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/dashboard-header-01/dropdown-profile.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/dashboard-header-01/dropdown-profile.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/dashboard-header-01/notification-dropdown.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/dashboard-header-01/notification-dropdown.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/dashboard-header-01/page"),
    ),
    created_at: "2026-12-23T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.dashboardHeader],
    masterCategory: MasterCatAdmin,
    figmaLink:
      "https://www.figma.com/design/xN0ICHXEd4moz5sfE5no4r/shadcnspace-figma-uikit-free?node-id=3678-5031&t=nWxZRVHEH2CgRxan-0",
  },
  {
    name: "dashboard-header-02",
    title: "Dashboard Header 02 - Dashboard Page Header with Tabs & Actions",
    description:
      "A dashboard page header with breadcrumb, title, live status badge, last-updated time, a date range picker, data refresh, export to CSV, PDF, or PNG, share and layout actions, and sub-navigation tabs for Overview, Revenue, Customers, Products, and Reports.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "breadcrumb", "button", "dropdown-menu", "select", "separator", "sidebar", "tabs"],
    files: [
      {
        path: "src/components/shadcn-space/blocks/dashboard-header-02/page.tsx",
        type: "registry:page",
        target: "app/dashboard-header-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/dashboard-header-02/dashboard-header-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/dashboard-header-02/dashboard-header-02.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/dashboard-header-02/data.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/dashboard-header-02/data.ts",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/dashboard-header-02/page"),
    ),
    created_at: "2026-12-23T00:01:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.dashboardHeader],
    masterCategory: MasterCatAdmin,
    iframeHeight: "720px",
  },
  {
    name: "empty-state-04",
    title: "Empty State 04 - Upload First File",
    description:
      "A drag-and-drop upload empty state for file libraries and document pages. Highlights the drop zone on drag, validates file size, and shows each upload with a progress bar and remove action.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "card", "empty", "progress", "input"],
    iframeHeight: "600px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/empty-state-04/page.tsx",
        type: "registry:page",
        target: "app/empty-state-04/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/empty-state-04/empty-state.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/empty-state-04/empty-state.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/empty-state-04/page"),
    ),
    created_at: "2026-12-23T00:02:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.emptyState],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "forms-02",
    title: "Forms 02 - Two-Factor Authentication Setup",
    description:
      "A complete two-factor authentication setup flow: choose authenticator app or SMS, scan a QR code or copy the setup key, verify a 6-digit code with error handling, then save recovery codes with copy and download. Includes an enabled state with change method, regenerate codes, and a confirmation before turning 2FA off.",
    type: "registry:block",
    dependencies: ["lucide-react", "sonner"],
    registryDependencies: ["alert-dialog", "badge", "button", "card", "checkbox", "field", "input", "input-otp", "label", "sonner", "radio-group"],
    files: [
      {
        path: "src/components/shadcn-space/blocks/forms-02/page.tsx",
        type: "registry:page",
        target: "app/forms-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/forms-02/two-factor-setup.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/forms-02/two-factor-setup.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/forms-02/page"),
    ),
    created_at: "2026-12-23T00:03:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.forms],
    masterCategory: MasterCatAdmin,
    iframeHeight: "420px",
  },
  {
    name: "hero-04",
    title: "Hero 04 - Sun Cycle Resort Hero",
    description: "A resort hero that moves through a day: one view crossfades from sunrise to stargazing while a sun and moon icon travels a dotted arc across the sky, with a floating glass navbar and ringing concierge bell, a dotted timeline of the day, a booking bar for dates and guests, and a room sheet that slides over the hero and drifts sideways on scroll, built with shadcn components and motion.",
    type: "registry:block",
    dependencies: ["lucide-react", "motion", "react-day-picker"],
    registryDependencies: ["badge", "button", "calendar", "drawer", "popover", "sheet"],
    iframeHeight: "900px",
    files: [
      { path: "src/components/shadcn-space/blocks/hero-04/index.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/index.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-04/hero.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/hero.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-04/day-sky.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/day-sky.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-04/sky-badge.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/sky-badge.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-04/rooms-panel.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/rooms-panel.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-04/time-bar.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/time-bar.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-04/navbar.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/navbar.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-04/booking-bar.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/booking-bar.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-04/icon-badge.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/icon-badge.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-04/data.ts", type: "registry:component", target: "components/shadcn-space/blocks/hero-04/data.ts" },
      { path: "src/components/shadcn-space/blocks/hero-04/page.tsx", type: "registry:page", target: "app/hero-04/page.tsx" },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/hero-04/page"),
    ),
    created_at: "2026-12-23T00:04:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.hero],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "calendar-application-01",
    title: "Calendar 07 - Room Booking Calendar",
    description:
      "A room booking calendar with a column for every room, an hourly day grid, status colors for booked, in use and cleaning, a live time indicator and day navigation. Click any slot or use Add booking to open a dialog that blocks overlapping bookings, and click a booking to edit or delete it.",
    type: "registry:block",
    dependencies: ["lucide-react", "date-fns"],
    registryDependencies: ["button", "dialog", "field", "input", "native-select"],
    iframeHeight: "760px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/calendar-application-01/page.tsx",
        type: "registry:page",
        target: "app/calendar-application-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/calendar-application-01/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/calendar-application-01/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/calendar-application-01/booking-dialog.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/calendar-application-01/booking-dialog.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/calendar-application-01/data.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/calendar-application-01/data.ts",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/calendar-application-01/page"),
    ),
    created_at: "2026-12-23T00:05:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.calendarApplication],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "calendar-application-02",
    title: "Calendar 08 - Drag to Book Appointments",
    description:
      "An appointment schedule for one provider with 30 minute slots. Drag over free time to book a slot with a live preview that turns red when it overlaps, then rename or cancel it from the side panel. Includes client avatars, a free slot count and day navigation.",
    type: "registry:block",
    dependencies: ["lucide-react", "date-fns"],
    registryDependencies: ["avatar", "button", "input"],
    iframeHeight: "700px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/calendar-application-02/page.tsx",
        type: "registry:page",
        target: "app/calendar-application-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/calendar-application-02/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/calendar-application-02/index.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/calendar-application-02/page"),
    ),
    created_at: "2026-12-23T00:06:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.calendarApplication],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "hero-05",
    title: "Hero 05 - Santa Sleigh Christmas Hero",
    description: "A cinematic Christmas hero with a navbar, a twilight winter scene with aurora and mist, layered realistic snowfall, and Santa's sleigh gliding from the top right into the centre in a sparkle trail, then sending a Merry Christmas greeting out of the sleigh letter by letter in sparkles, built with shadcn components, motion and canvas.",
    type: "registry:block",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button", "sheet"],
    iframeHeight: "900px",
    files: [
      { path: "src/components/shadcn-space/blocks/hero-05/index.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-05/index.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-05/hero.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-05/hero.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-05/team.ts", type: "registry:component", target: "components/shadcn-space/blocks/hero-05/team.ts" },
      { path: "src/components/shadcn-space/blocks/hero-05/navbar.tsx", type: "registry:component", target: "components/shadcn-space/blocks/hero-05/navbar.tsx" },
      { path: "src/assets/logo/logo.tsx", type: "registry:component", target: "assets/logo/logo.tsx" },
      { path: "src/components/shadcn-space/blocks/hero-05/page.tsx", type: "registry:page", target: "app/hero-05/page.tsx" },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/hero-05/page"),
    ),
    created_at: "2026-12-23T00:07:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.hero],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "timeline-01",
    title: "Timeline 01 - Animated Milestones",
    description:
      "An alternating milestone timeline with date cards, photos, tags, and a team member highlight. The center line fills on scroll and cards slide in from each side.",
    type: "registry:block",
    dependencies: ["motion"],
    registryDependencies: ["avatar", "badge"],
    iframeHeight: "760px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/timeline-01/page.tsx",
        type: "registry:page",
        target: "app/timeline-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/timeline-01/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/timeline-01/index.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/timeline-01/page"),
    ),
    created_at: "2026-12-23T00:08:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.timeline],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "bento-grid-02",
    title: "Bento Grid 02 - Automation Platform",
    description:
      "An automation-focused bento layout pairing a workflow canvas visual with feature highlights covering visual workflow building, AI intelligence, real-time execution, and tool integrations.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge"],
    iframeHeight: "860px",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=19762-425",
    files: [
      {
        path: "src/components/shadcn-space/blocks/bento-grid-02/page.tsx",
        type: "registry:page",
        target: "app/bento-grid-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/bento-grid-02/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/bento-grid-02/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/bento-grid-02/bento-grid-header.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/bento-grid-02/bento-grid-header.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/bento-grid-02/feature-grid.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/bento-grid-02/feature-grid.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/bento-grid-02/workflow-tag-cloud.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/bento-grid-02/workflow-tag-cloud.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/bento-grid-02/page"),
    ),
    created_at: "2026-12-25T00:00:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.bentogrid],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "bio-link-01",
    title: "Bio Link 01 - Founder Bio Link",
    description:
      "A clean founder-focused bio links layout with profile image, quick access buttons, social links, and CTA section, perfect for showcasing products and updates.",
    type: "registry:block",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=11337-1088&m=dev",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["avatar", "card", "button"],
    iframeHeight: "796px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/bio-link-01/page.tsx",
        type: "registry:page",
        target: "app/bio-link-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/bio-link-01/bio-link.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/bio-link-01/bio-link.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/bio-link-01/page"),
    ),
    created_at: "2026-12-25T00:01:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.biolink],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "blog-02",
    title: "Blog 02 - Insights Feed",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=90-2112&p=f&t=gZRI8lldijH5DplO-0",
    description:
      "A dynamic blog layout highlighting featured insights alongside recent articles, designed to improve content discovery, boost readership, and position your brand as a reliable source.",
    type: "registry:block",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["card", "badge", "button"],
    iframeHeight: "786px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/blog-02/page.tsx",
        type: "registry:page",
        target: "app/blog-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/blog-02/blog.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/blog-02/blog.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/blog-02/page"),
    ),
    created_at: "2026-12-25T00:02:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.blog],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "chat-application-01",
    title: "Chat 01 - Modern Chat User Interface",
    description:
      "A full-featured chat application shell with a searchable conversation list, message thread view, media and attachment sidebar, and a message composer, ideal for building messaging and support applications.",
    type: "registry:block",
    dependencies: ["lucide-react", "date-fns", "lodash"],
    registryDependencies: [
      "card",
      "sheet",
      "separator",
      "button",
      "input",
      "dropdown-menu",
      "scroll-area",
    ],
    iframeHeight: "670px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/chat-application-01/page.tsx",
        type: "registry:page",
        target: "app/chat-application-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/chat-application-01/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/chat-application-01/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/chat-application-01/chat-listing.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/chat-application-01/chat-listing.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/chat-application-01/chat-content.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/chat-application-01/chat-content.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/chat-application-01/chat-msgsent.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/chat-application-01/chat-msgsent.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/chat-application-01/chatinside-sidebar.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/chat-application-01/chatinside-sidebar.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/chat-application-01/data.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/chat-application-01/data.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/chat-application-01/types.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/chat-application-01/types.ts",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/chat-application-01/page"),
    ),
    created_at: "2026-12-25T00:03:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.chatApplication],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "cookie-consent-01",
    title: "Cookie Consent 01 - Footer Consent Bar",
    description:
      "A minimal floating cookie consent banner with clear messaging, preference controls, and quick accept or reject actions.",
    type: "registry:block",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=17623-9567&t=NikW8pjH755NkCtE-1",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    iframeHeight: "670px",
    files: [
      { path: "src/components/ui/toast.tsx", type: "registry:component", target: "components/ui/toast.tsx" },
      {
        path: "src/components/ui/toast.tsx",
        type: "registry:component",
        target: "components/ui/toast.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/cookie-consent-01/page.tsx",
        type: "registry:page",
        target: "app/cookie-consent-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/cookie-consent-01/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/cookie-consent-01/index.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/cookie-consent-01/page"),
    ),
    created_at: "2026-12-25T00:04:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.cookieConcent],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "datatable-01",
    title: "Datatable 01 - Exportable Datatable",
    description:
      "A full-featured datatable/tanstack table with built-in one-click CSV export, letting users instantly download the current view as a spreadsheet — ideal for reporting dashboards and data-heavy admin panels.",
    type: "registry:block",
    figmaLink: "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=18212-76&t=Yim18phcVC58n457-1",
    dependencies: ["@tanstack/react-table", "lucide-react"],
    registryDependencies: ["button", "badge", "table"],
    iframeHeight: "644px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/datatable-01/page.tsx",
        type: "registry:page",
        target: "app/datatable-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/datatable-01/datatable.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/datatable-01/datatable.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/datatable-01/page"),
    ),
    created_at: "2026-12-25T00:05:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.datatable],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "download-01",
    title: "Download 01 - Multi-Platform Download Grid",
    description:
      "A structured platform showcase featuring dedicated download cards for every device, helping users quickly access applications and extensions.",
    type: "registry:block",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=17109-5712&t=DVxvrHthVxPGVEeG-1",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["badge", "button"],
    iframeHeight: "1290px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/download-01/page.tsx",
        type: "registry:page",
        target: "app/download-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/download-01/download.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/download-01/download.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/download-01/page"),
    ),
    created_at: "2026-12-25T00:06:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.download],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "feature-03",
    title: "Feature 03 - AI Product Feature Section",
    description:
      "A balanced layout combining engaging visuals and structured content to showcase scalable AI solutions, helping modern teams streamline workflows and drive smarter business decisions.",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=9166-9030&t=wCSOwLirNErdqOl0-0",
    type: "registry:block",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["badge", "button", "input"],
    iframeHeight: "1211px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/feature-03/page.tsx",
        type: "registry:page",
        target: "app/feature-03/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/feature-03/feature.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/feature-03/feature.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/feature-03/page"),
    ),
    created_at: "2026-12-25T00:07:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.feature],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "feature-04",
    title: "Feature 04 - Bento Grid with Animated Waves",
    description:
      "A bento-style feature grid highlighting service benefits with icon cards, capped off by an animated gradient wave card for the standout highlight.",
    type: "registry:block",
    dependencies: ["motion", "lucide-react", "ogl"],
    registryDependencies: ["badge"],
    iframeHeight: "962px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/feature-04/page.tsx",
        type: "registry:page",
        target: "app/feature-04/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/feature-04/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/feature-04/index.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/GradientWaves.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/GradientWaves.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/feature-04/page"),
    ),
    created_at: "2026-12-25T00:08:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.feature],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "hero-06",
    title: "Hero 06 - Real Estate Hero Section",
    description:
      "A full-bleed real estate hero section with a looping background video, a frosted-glass navbar with contact details, and a two-column headline layout.",
    type: "registry:block",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=662-66322&t=PW2AZa4LNbuVorvl-1",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button", "badge", "sheet", "separator"],
    iframeHeight: "768px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/hero-06/page.tsx",
        type: "registry:page",
        target: "app/hero-06/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/hero-06/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/hero-06/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/hero-06/hero.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/hero-06/hero.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/hero-06/navbar.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/hero-06/navbar.tsx",
      },
      {
        path: "src/assets/logo/logo.tsx",
        type: "registry:component",
        target: "assets/logo/logo.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/hero-06/page"),
    ),
    created_at: "2026-12-25T00:09:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.hero],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "kanban-application-01",
    title: "Kanban 01 - Simple Task Board",
    description:
      "A complete drag-and-drop kanban board with To Do, In Progress, and Done columns, task creation, deletion, and reordering across columns.",
    type: "registry:block",
    dependencies: [
      "lucide-react",
      "@dnd-kit/core",
      "@dnd-kit/sortable",
      "@dnd-kit/utilities",
    ],
    registryDependencies: ["card", "input", "button"],
    iframeHeight: "670px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/kanban-application-01/page.tsx",
        type: "registry:page",
        target: "app/kanban-application-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/kanban-application-01/index.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/kanban-application-01/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/kanban-application-01/kanban-column.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/kanban-application-01/kanban-column.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/kanban-application-01/task-card.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/blocks/kanban-application-01/task-card.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/kanban-application-01/data.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/kanban-application-01/data.ts",
      },
      {
        path: "src/components/shadcn-space/blocks/kanban-application-01/types.ts",
        type: "registry:component",
        target: "components/shadcn-space/blocks/kanban-application-01/types.ts",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/kanban-application-01/page"),
    ),
    created_at: "2026-12-25T00:10:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.kanbanApplication],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "receipt-01",
    title: "Receipt 01 - Colorful Order Confirmation Receipt",
    description:
      "A detailed order confirmation layout with product cards, order status, payment summary, delivery and billing addresses, discounts, taxes, final total, and estimated arrival details for ecommerce purchases.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "card", "separator"],
    iframeHeight: "1187px",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=21238-17891&m=dev",
    files: [
      {
        path: "src/components/shadcn-space/blocks/receipt-01/page.tsx",
        type: "registry:page",
        target: "app/receipt-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/receipt-01/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/receipt-01/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/receipt-01/receipt.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/receipt-01/receipt.tsx",
      },
      {
        path: "src/assets/logo/logo.tsx",
        type: "registry:component",
        target: "assets/logo/logo.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/receipt-01/page"),
    ),
    created_at: "2026-12-25T00:11:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.receipt],
    masterCategory: MasterCatEcommerce,
  },
  {
    name: "receipt-02",
    title: "Receipt 02 - Order Tracking Receipt",
    description:
      "A split-screen order confirmation receipt with parcel contents, shipping and billing details on one side, and a receipt overview with shipping journal and tracking actions on the other.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["breadcrumb", "button", "separator"],
    iframeHeight: "900px",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=21238-17891&m=dev",
    files: [
      {
        path: "src/components/shadcn-space/blocks/receipt-02/page.tsx",
        type: "registry:page",
        target: "app/receipt-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/receipt-02/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/receipt-02/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/receipt-02/receipt.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/receipt-02/receipt.tsx",
      },
      {
        path: "src/assets/logo/logo.tsx",
        type: "registry:component",
        target: "assets/logo/logo.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/receipt-02/page"),
    ),
    created_at: "2026-12-25T00:12:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.receipt],
    masterCategory: MasterCatEcommerce,
  },
  {
    name: "receipt-03",
    title: "Receipt 03 - Compact Printable Receipt",
    description:
      "A compact receipt design with order summary, product details, subtotal, shipping, tax, total amount, shipping address, payment information, tracking number, and shipment tracking for quick reference.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["breadcrumb", "button", "separator"],
    iframeHeight: "1273px",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=21238-17891&m=dev",
    files: [
      {
        path: "src/components/shadcn-space/blocks/receipt-03/page.tsx",
        type: "registry:page",
        target: "app/receipt-03/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/receipt-03/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/receipt-03/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/receipt-03/receipt.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/receipt-03/receipt.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/receipt-03/social-icons.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/receipt-03/social-icons.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/receipt-03/page"),
    ),
    created_at: "2026-12-25T00:13:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.receipt],
    masterCategory: MasterCatEcommerce,
  },
  {
    name: "receipt-04",
    title: "Receipt 04 - Complete Order Status Receipt",
    description:
      "A full order summary with payment status, order journey, shipment tracking, billing and shipping details, itemized products, totals, and actions for tracking, reordering, returns, and customer support.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "button", "separator"],
    iframeHeight: "1250px",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=21238-17891&m=dev",
    files: [
      {
        path: "src/components/shadcn-space/blocks/receipt-04/page.tsx",
        type: "registry:page",
        target: "app/receipt-04/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/receipt-04/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/receipt-04/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/receipt-04/receipt.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/receipt-04/receipt.tsx",
      },
      {
        path: "src/assets/logo/logo.tsx",
        type: "registry:component",
        target: "assets/logo/logo.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/receipt-04/page"),
    ),
    created_at: "2026-12-25T00:14:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.receipt],
    masterCategory: MasterCatEcommerce,
  },
  {
    name: "sidebar-02",
    title: "Sidebar 02 - Card Layout Admin Dashboard Sidebar",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=6614-27884&t=SMf4WOSYmVD8TLmT-0",
    description:
      "A responsive admin sidebar paired with a modern card-based dashboard layout. Features grouped navigation, icons, and collapsible menus, making it ideal for SaaS platforms, analytics dashboards, CRM systems, and enterprise applications.",
    type: "registry:block",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "sidebar",
      "scroll-area",
      "collapsible",
      "card",
      "button",
    ],
    files: [
      {
        path: "src/components/shadcn-space/blocks/sidebar-02/page.tsx",
        type: "registry:page",
        target: "app/sidebar-02/page.tsx",
      },
      {
        path: "src/assets/logo/logo.tsx",
        type: "registry:component",
        target: "assets/logo/logo.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/sidebar-02/app-sidebar.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/sidebar-02/app-sidebar.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/sidebar-02/nav-main.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/sidebar-02/nav-main.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/sidebar-02/page"),
    ),
    created_at: "2026-12-25T00:15:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.sidebars],
    masterCategory: MasterCatAdmin,
  },
  {
    name: "timeline-02",
    title: "Timeline 02 - Vertical Progress Timeline",
    description:
      "A modern two-column timeline featuring alternating content blocks, visual storytelling elements, and chronological progression—designed to highlight growth and achievements.",
    type: "registry:block",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=17128-6605&t=DVxvrHthVxPGVEeG-1",
    dependencies: ["motion"],
    registryDependencies: ["badge"],
    iframeHeight: "600px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/timeline-02/page.tsx",
        type: "registry:page",
        target: "app/timeline-02/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/timeline-02/timeline/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/timeline-02/timeline/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/timeline-02/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/timeline-02/index.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/timeline-02/page"),
    ),
    created_at: "2026-12-25T00:16:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.timeline],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "timeline-03",
    title: "Timeline 03 - Interactive Timeline",
    description:
      "An engaging timeline layout featuring key milestones, chronological progression, and supporting visuals, crafted to communicate company evolution effectively.",
    type: "registry:block",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=17128-6605&t=DVxvrHthVxPGVEeG-1",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["badge", "button"],
    iframeHeight: "612px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/timeline-03/page.tsx",
        type: "registry:page",
        target: "app/timeline-03/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/timeline-03/timeline/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/timeline-03/timeline/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/timeline-03/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/timeline-03/index.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/timeline-03/page"),
    ),
    created_at: "2026-12-25T00:17:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.timeline],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "timeline-04",
    title: "Timeline 04 - Horizontal Journey Timeline",
    description:
      "A visually structured timeline layout highlighting key milestones, supporting content, and rich imagery, helping users explore progress year by year.",
    type: "registry:block",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=17128-6605&t=DVxvrHthVxPGVEeG-1",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button"],
    iframeHeight: "834px",
    files: [
      {
        path: "src/components/shadcn-space/blocks/timeline-04/page.tsx",
        type: "registry:page",
        target: "app/timeline-04/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/timeline-04/timeline/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/timeline-04/timeline/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/timeline-04/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/timeline-04/index.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/timeline-04/page"),
    ),
    created_at: "2026-12-25T00:18:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.timeline],
    masterCategory: MasterCatWebsite,
  },
  {
    name: "waitlist-01",
    title: "Waitlist 01 -  Get Early Access",
    description:
      "A split-screen waitlist section featuring a compelling product story, announcement badge, email signup form, social proof, and branded call-to-action. Designed to maximize early access registrations before launch.",
    type: "registry:block",
    figmaLink:
      "https://www.figma.com/design/ULwX3CvyKShG8y7jtc9f8z/shadcnspace-figma-uikit-pro?node-id=21219-12070&m=dev",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "badge", "avatar"],
    iframeHeight: "800px",
    files: [
      { path: "src/components/shadcn-space/blocks/waitlist-01/animated-gradient-background.tsx", type: "registry:component", target: "components/shadcn-space/blocks/waitlist-01/animated-gradient-background.tsx" },
      {
        path: "src/components/shadcn-space/blocks/waitlist-01/page.tsx",
        type: "registry:page",
        target: "app/waitlist-01/page.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/waitlist-01/index.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/waitlist-01/index.tsx",
      },
      {
        path: "src/components/shadcn-space/blocks/waitlist-01/waitlist.tsx",
        type: "registry:component",
        target: "components/shadcn-space/blocks/waitlist-01/waitlist.tsx",
      },
      {
        path: "src/assets/logo/logo.tsx",
        type: "registry:component",
        target: "assets/logo/logo.tsx",
      },
    ],
    component: React.lazy(
      () => import("@/components/shadcn-space/blocks/waitlist-01/page"),
    ),
    created_at: "2026-12-25T00:19:00+05:30",
    isPro: false,
    isDraft: false,
    categories: [categories.waitlist],
    masterCategory: MasterCatWebsite,
  },
];
