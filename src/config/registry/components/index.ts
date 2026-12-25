import { categories } from "./categories";

export const components = [
  {
    name: "apple-dock",
    title: "Default",
    description: "Apple Dock component",
    type: "registry:component",
    dependencies: ["motion", "lucide-react", "class-variance-authority"],
    files: [
      {
        path: "src/components/shadcn-space/apple-dock/apple-dock.tsx",
        type: "registry:component",
        target: "components/shadcn-space/apple-dock/apple-dock.tsx",
      },
    ],
    category: categories["apple-dock"],
  },
  {
    name: "orbiting-circles",
    title: "Default",
    description: "Orbiting Circles component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/orbiting-circles/orbiting-circles.tsx",
        type: "registry:component",
        target: "components/shadcn-space/orbiting-circles/orbiting-circles.tsx",
      },
      {
        path: "src/components/shadcn-space/orbiting-circles/orbiting-circles.css",
        type: "registry:style",
        target: "components/shadcn-space/orbiting-circles/orbiting-circles.css",
      },
    ],
    category: categories["orbiting-circles"],
  },
  {
    name: "animated-list-01",
    title: "Animated List 01 - Default",
    description: "Animated List component",
    type: "registry:component",
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/animated-list/animated-list-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-list/animated-list-01.tsx",
      },
    ],
    category: categories["animated-list"],
  },
  {
    name: "animated-list-02",
    title: "Animated List 02 - Setup Steps",
    description: "Setup Steps component",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/animated-list/animated-list-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-list/animated-list-02.tsx",
      },
    ],
    category: categories["animated-list"],
  },
  {
    name: "animated-list-03",
    title: "Animated List 03 - Expandable Stack",
    description:
      "Expandable stack of cards showing notifications with dynamic spring layouts",
    type: "registry:component",
    registryDependencies: ["button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/animated-list/animated-list-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-list/animated-list-03.tsx",
      },
    ],
    category: categories["animated-list"],
  },
  {
    name: "marquee-01",
    title: "Marquee 01 - Testimonials",
    description: "Testimonials marquee component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["card"],
    files: [
      {
        path: "src/components/shadcn-space/marquee/marquee-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/marquee/marquee-01.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    category: categories["marquee"],
  },
  {
    name: "marquee-02",
    title: "Marquee 02 - Brands",
    description: "Brands marquee component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/marquee/marquee-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/marquee/marquee-02.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    category: categories["marquee"],
  },
  {
    name: "marquee-03",
    title: "Marquee 03 - Vertical Testimonials",
    description: "Vertical Testimonials marquee component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["card"],
    files: [
      {
        path: "src/components/shadcn-space/marquee/marquee-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/marquee/marquee-03.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    category: categories["marquee"],
    
  },
  {
    name: "marquee-04",
    title: "Marquee 04 - Fashion Video Showcase",
    description: "Fashion video showcase marquee component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["card"],
    files: [
      {
        path: "src/components/shadcn-space/marquee/marquee-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/marquee/marquee-04.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    category: categories["marquee"],
  },
  {
    name: "marquee-05",
    title: "Marquee 05 - Trending Stocks",
    description: "Trending stocks marquee component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/marquee/marquee-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/marquee/marquee-05.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    category: categories["marquee"],
  },
  {
    name: "accordion-01",
    title: "Accordion-01 - Default",
    description: "Default accordion component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["accordion"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-01.tsx",
      },
    ],
    category: categories["accordion"],
  },
  {
    name: "accordion-02",
    title: "Accordion-02 - Multi-level",
    description: "Multi-level accordion component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["accordion", "collapsible"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-02.tsx",
      },
    ],
    category: categories["accordion"],
  },
  {
    name: "accordion-03",
    title: "Accordion-03 - Numbered FAQ",
    description:
      "FAQ accordion with numbered items, background fill on open, and +/- toggle",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["accordion"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-03.tsx",
      },
    ],
    category: categories["accordion"],
  },
  {
    name: "accordion-04",
    title: "Accordion-04 - Card",
    description:
      "Accordion wrapped in a rounded card with left-aligned +/- icons and border dividers",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["accordion"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-04.tsx",
      },
    ],
    category: categories["accordion"],
  },
  {
    name: "accordion-05",
    title: "Accordion-05 - Media",
    description:
      "Accordion with icon trigger, description, and an image revealed on open",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["accordion"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-05.tsx",
      },
    ],
    category: categories["accordion"],
  },
  {
    name: "accordion-06",
    title: "Accordion-06 - Filled Trigger",
    description:
      "Accordion with a filled accent background on the trigger header",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["accordion"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-06.tsx",
      },
    ],
    category: categories["accordion"],
  },
  {
    name: "accordion-07",
    title: "Accordion-07 - Motion Services",
    description:
      "Animated accordion with a number bubble, sliding title shift, and an expanding bottom line on hover and active states — built with motion/react for fluid spring transitions.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["accordion"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-07.tsx",
      },
    ],
    category: categories["accordion"],    
  },
  {
    name: "avatar-01",
    title: "Avatar-01 - Default",
    description: "Default avatar component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-01.tsx",
      },
    ],
    category: categories["avatar"],
  },

  {
    name: "avatar-02",
    title: "Avatar-02 - Group",
    description: "Group avatar component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-02.tsx",
      },
    ],
    category: categories["avatar"],
  },

  {
    name: "avatar-03",
    title: "Avatar-03 - Badge",
    description: "Badge avatar component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-03.tsx",
      },
    ],
    category: categories["avatar"],
  },

  {
    name: "avatar-04",
    title: "Avatar-04 - Border",
    description: "Border avatar component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-04.tsx",
      },
    ],
    category: categories["avatar"],
  },

  {
    name: "avatar-05",
    title: "Avatar-05 - Counter",
    description: "Counter avatar component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-05.tsx",
      },
    ],
    category: categories["avatar"],
  },
  {
    name: "avatar-06",
    title: "Avatar-06 - Fallback",
    description: "Fallback avatar component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-06.tsx",
      },
    ],
    category: categories["avatar"],
  },
  {
    name: "avatar-07",
    title: "Avatar-07 - Selectable Avatar",
    description: "Animated selectable avatar button with optional badge and name label",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-07.tsx",
      },
    ],
    category: categories["avatar"],
  },
  {
    name: "avatar-08",
    title: "Avatar-08 - Avatar stack",
    description: "Stacked avatar group with overflow count and popularity indicator",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-08.tsx",
      },
    ],
    category: categories["avatar"],
  },
  {
    name: "avatar-09",
    title: "Avatar 09 - Status Indicators",
    description:
      "Avatars with online, away, do not disturb, and offline status badges, a grayscale offline photo, and status labels.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-09.tsx",
      },
    ],
    category: categories["avatar"],
    isNew: true,
  },
  {
    name: "avatar-10",
    title: "Avatar 10 - Upload with Preview",
    description:
      "Profile photo uploader with instant preview, a camera hover overlay, file type and size validation, and a remove option that falls back to initials.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["avatar", "button"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-10.tsx",
      },
    ],
    category: categories["avatar"],
    isNew: true,
  },
  {
    name: "avatar-11",
    title: "Avatar 11 - Group with Tooltips",
    description:
      "Avatar group with name tooltips on hover and a +N counter that opens a popover listing the remaining members and their roles.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["avatar", "popover", "tooltip"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-11.tsx",
      },
    ],
    category: categories["avatar"],
    isNew: true,
  },
  {
    name: "avatar-12",
    title: "Avatar 12 - Instagram Story Rings",
    description:
      "Instagram style story row with gradient rings for new stories, gray rings once viewed, an add story button, and a new story count.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["avatar"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-12.tsx",
      },
    ],
    category: categories["avatar"],
    isNew: true,
  },
  {
    name: "avatar-13",
    title: "Avatar 13 - Generated Initials",
    description:
      "Initials avatars with a color picked from the name, so each person keeps the same color, shown in three sizes and a square shape.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["avatar", "input", "label"],
    files: [
      {
        path: "src/components/shadcn-space/avatar/avatar-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/avatar/avatar-13.tsx",
      },
    ],
    category: categories["avatar"],
    isNew: true,
  },
  {
    name: "button-01",
    title: "Button 01 - With Icon",
    description: "With Icon button component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-01.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-02",
    title: "Button 02 - Shiny Text",
    description: "Shiny Text button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-02.tsx",
      },
      {
        path: "src/components/shadcn-space/button/button-02.css",
        type: "registry:style",
        target: "components/shadcn-space/button/button-02.css",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-03",
    title: "Button 03 - Shine Hover",
    description: "Shine Hover button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-03.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-04",
    title: "Button 04 - Heartbeat Effect",
    description: "Heartbeat Effect button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-04.tsx",
      },
      {
        path: "src/components/shadcn-space/button/button-04.css",
        type: "registry:style",
        target: "components/shadcn-space/button/button-04.css",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-05",
    title: "Button 05 - Get Figma File",
    description: "Get Figma File button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-05.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-06",
    title: "Button 06 - Animated Border",
    description: "Animated Border button component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-06.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-07",
    title: "Button 07 - Social",
    description: "Social button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-07.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-08",
    title: "Button 08 - Social Icon",
    description: "Social Icon button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-08.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-09",
    title: "Button 09 - Outline With Icon",
    description: "Outline With Icon button component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-09.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-10",
    title: "Button 10 - Save",
    description: "Save button component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-10.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-11",
    title: "Button 11 - Cancel",
    description: "Cancel button component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-11.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-12",
    title: "Button 12 - Default",
    description: "Default button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-12.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-13",
    title: "Button 13 - Size xs",
    description: "Size xs button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-13.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-14",
    title: "Button 14 - Size sm",
    description: "Size sm button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-14.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-15",
    title: "Button 15 - Size lg",
    description: "Size lg button component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-15.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-15.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-16",
    title: "Button 16 - Ripple Spotlight",
    description: "Mouse-tracking ripple spotlight effect button",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-16.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-16.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-17",
    title: "Button 17 - Blob Fill",
    description: "Circle blob expands from bottom center on hover to fill the button",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-17.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-17.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-18",
    title: "Button 18 - Promo Code Copy",
    description: "Animated promo code copy button with blur transition and progress fill",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-18.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-18.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-19",
    title: "Button 19 - Interactive Hover",
    description:
      "Interactive Hover button",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-19.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-19.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-20",
    title: "Button 20 - Animated Like Button",
    description: "Like button with burst particle effect and sliding count",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/button/button-20.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-20.tsx",
      },
    ],
    category: categories["button"],
    
  },
  {
    name: "button-21",
    title: "Button 21 - Animated Upvote Button",
    description:
      "Upvote button with ripple, upward particles, and sliding count",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/button/button-21.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-21.tsx",
      },
    ],
    category: categories["button"],
    
  },
  {
    name: "button-22",
    title: "Button 22 - Loading Button",
    description: "Loading button component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-22.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-22.tsx",
      },
    ],
    category: categories["button"],
    
  },
  {
    name: "button-23",
    title: "Button 23 - Permissions Button",
    description: "Animated Permissions button component",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-23.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-23.tsx",
      },
    ],
    category: categories["button"],
    
  },
  {
    name: "button-24",
    title: "Button 24 - Copy Button",
    description: "Animated copy button component with spring transitions",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-24.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-24.tsx",
      },
    ],
    category: categories["button"],
    
  },
  {
    name: "button-25",
    title: "Button 25 - Ripple Button",
    description: "Animated ripple button component with mouse-click tracking",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-25.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-25.tsx",
      },
    ],
    category: categories["button"],
    
  },
  {
    name: "button-26",
    title: "Button 26 - Encrypt",
    description:
      "Hover text scramble decrypt effect with animated sweep highlight",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/button/button-26.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-26.tsx",
      },
    ],
    category: categories["button"],
    isPro: false,
    
  },
  {
    name: "button-27",
    title: "Button 27 - Slide to Confirm",
    description:
      "Interactive drag-to-confirm slider track for high-security actions, payments, and deployments",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/button/button-27.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-27.tsx",
      },
    ],
    category: categories["button"],
    isPro: false,
    
  },
  {
    name: "button-28",
    title: "Button 28 - Hold to Charge",
    description:
      "Press and hold button with circular SVG progress meter for critical actions and confirmations",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/button/button-28.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-28.tsx",
      },
    ],
    category: categories["button"],
    isPro: false,
    
  },
  {
    name: "button-29",
    title: "Button 29 - Multi-State Send",
    description:
      "Interactive form submission button with state transitions (Idle -> Loading -> Success)",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/button/button-29.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-29.tsx",
      },
    ],
    category: categories["button"],
    isPro: false,
    
  },
   {
    name: "button-30",
    title: "Button 30 - Confetti",
    description:
      "Celebration button that fires a confetti burst from the button and springs on click",
    type: "registry:component",
    dependencies: ["motion", "canvas-confetti"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-30.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-30.tsx",
      },
    ],
    category: categories["button"],

  },
  {
    name: "button-31",
    title: "Button 31 - Emoji Burst",
    description:
      "Like/react button that launches emoji particles that arc, collide with the button, and settle on top, built with a lightweight canvas physics loop",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-31.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-31.tsx",
      },
    ],
    category: categories["button"],

  },
  {
    name: "button-32",
    title: "Button 32 - Generate AI",
    description:
      "AI generate button with a continuously spinning conic-gradient border",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-32.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-32.tsx",
      },
    ],
    category: categories["button"],
  },

{
    name: "button-33",
    title: "Button 33 - Liquid Metal",
    description:
      "Pill button with an animated liquid metal shader border that flows faster on hover",
    type: "registry:component",
    dependencies: ["@paper-design/shaders-react", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-33.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-33.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-34",
    title: "Button 34 - Kids Play",
    description:
      "Playful chunky 3D candy button for kids websites with a press-down effect, bouncing icon, and pop-out stars on hover",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-34.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-34.tsx",
      },
    ],
    category: categories["button"],
  },
  {
    name: "button-35",
    title: "Button 35 - Level Up",
    description:
      "Gaming button with a segmented XP bar that fills up segment by segment on hover",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-35.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-35.tsx",
      },
    ],
    category: categories["button"],
  },

  {
    name: "button-group-01",
    title: "Button Group-01 - Basic",
    description: "Basic button group component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-01.tsx",
      },
    ],
    category: categories["button-group"],
  },
  {
    name: "button-group-02",
    title: "Button Group-02 - Vertical",
    description: "Vertical button group component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-02.tsx",
      },
    ],
    category: categories["button-group"],
  },
  {
    name: "button-group-03",
    title: "Button Group-03 - Pagination",
    description: "Pagination style button group component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-03.tsx",
      },
    ],
    category: categories["button-group"],
  },
  {
    name: "button-group-04",
    title: "Button Group-04 - Separator",
    description: "Button group with separators",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-04.tsx",
      },
    ],
    category: categories["button-group"],
  },
  {
    name: "button-group-05",
    title: "Button Group-05 - Currency",
    description: "Currency style button group component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-05.tsx",
      },
    ],
    category: categories["button-group"],
  },
  {
    name: "button-group-06",
    title: "Button Group-06 - Vercel",
    description: "Vercel style button group component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-06.tsx",
      },
    ],
    category: categories["button-group"],
  },
  {
    name: "button-group-07",
    title: "Button Group 07 - Alignment",
    description: "Alignment style button group component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-07.tsx",
      },
    ],
    category: categories["button-group"],
    
  },
  {
    name: "button-group-08",
    title: "Button Group 08 - Github star bar",
    description: "Github star bar style button group component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-08.tsx",
      },
    ],
    category: categories["button-group"],
    
  },
  {
    name: "button-group-09",
    title: "Button Group 09 - Follow",
    description: "Follow style button group component",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-09.tsx",
      },
    ],
    category: categories["button-group"],
    
  },
  {
    name: "button-group-10",
    title: "Button Group 10 - Editor Toolbar",
    description: "Rich-text formatting toolbar button group component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-10.tsx",
      },
    ],
    category: categories["button-group"],
    
  },
  {
    name: "button-group-11",
    title: "Button Group 11 - Deploy Environment",
    description: "Button group component used for selecting deploy environment",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-11.tsx",
      },
    ],
    category: categories["button-group"],
    
  },
  {
    name: "button-group-12",
    title: "Button Group 12 - Action Dropdown",
    description:
      "Button group with a split action dropdown menu, featuring micro-animations and smooth open transitions",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button", "button-group", "dropdown-menu"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-12.tsx",
      },
    ],
    category: categories["button-group"],
    
  },
  {
    name: "button-group-13",
    title: "Button Group 13 - Star Rating",
    description:
      "Interactive star rating button group with hover preview and pop animation",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button", "button-group"],
    files: [
      {
        path: "src/components/shadcn-space/button-group/button-group-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button-group/button-group-13.tsx",
      },
    ],
    category: categories["button-group"],
    
  },
  {
    name: "badge-01",
    title: "Badge-01 - Default",
    description: "Badge component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-01.tsx",
      },
    ],
    category: categories["badge"],
  },

  {
    name: "badge-02",
    title: "Badge-02 - Count",
    description: "Badge component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-02.tsx",
      },
    ],
    category: categories["badge"],
  },
  {
    name: "badge-03",
    title: "Badge-03 - Outline",
    description: "Badge component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-03.tsx",
      },
    ],
    category: categories["badge"],
  },
  {
    name: "badge-04",
    title: "Badge-04 - With Icon",
    description: "Badge component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-04.tsx",
      },
    ],
    category: categories["badge"],
  },
  {
    name: "badge-05",
    title: "Badge-05 - Link",
    description: "Badge component",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-05.tsx",
      },
    ],
    category: categories["badge"],
  },
  {
    name: "badge-06",
    title: "Badge-06 - Error",
    description: "Badge component",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-06.tsx",
      },
    ],
    category: categories["badge"],
  },
  {
    name: "badge-07",
    title: "Badge-07 - Success",
    description: "Animated success badge with top glow and letter-by-letter reveal",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-07.tsx",
      },
    ],
    category: categories["badge"],
    isAnimate: true,
  },
  {
    name: "badge-08",
    title: "Badge-08 - Pending",
    description: "Animated pending badge with spinning loader and top glow",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-08.tsx",
      },
    ],
    category: categories["badge"],
    isAnimate: true,
  },
  {
    name: "badge-09",
    title: "Badge-09 - Failed",
    description: "Animated failed badge with top glow and letter-by-letter reveal",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-09.tsx",
      },
    ],
    category: categories["badge"],
    isAnimate: true,
  },
  {
    name: "badge-10",
    title: "Badge 10 - With Avatar",
    description: "Badge component with avatar",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["badge", "avatar"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-10.tsx",
      },
    ],
    category: categories["badge"],
  },
   {
    name: "badge-11",
    title: "Badge 11 - Count Pop",
    description:
      "Notification/cart count badge that springs and pops on every count change",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["badge", "button"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-11.tsx",
      },
    ],
    category: categories["badge"],
    isAnimate: true,
  },
  {
    name: "badge-12",
    title: "Badge 12 - Removable Filter Chip",
    description:
      "Dismissible filter chip badge with hover/tap micro-interactions and animated removal",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["badge", "button"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-12.tsx",
      },
    ],
    category: categories["badge"],
    isAnimate: true,

  },
  {
    name: "badge-13",
    title: "Badge 13 - Streak Display",
    description:
      "Flame streak badge with a flickering icon loop and an animated roll-in day count",
    type: "registry:component",
    dependencies: ["motion", "lucide-react", "@number-flow/react"],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-13.tsx",
      },
    ],
    category: categories["badge"],
    isAnimate: true,

  },
  {
    name: "calendar-01",
    title: "Calendar 01 - Standard calendar",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar"],
    dependencies: ["faker"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-01.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-02",
    title: "Calendar 02 - Style calendar",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar"],
    dependencies: ["faker"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-02.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-03",
    title: "Calendar 03 - Time calendar",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar", "scrollarea", "button"],
    dependencies: [""],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-03.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-04",
    title: "Calendar 04 - Dialog calendar",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar", "dialog", "button"],
    dependencies: ["faker", "daterange"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-04.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-05",
    title: "Calendar 05 - Month and Year Select",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar", "card", "select"],
    dependencies: ["react-day-picker"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-05.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-06",
    title: "Calendar 06 - Disable Weekends",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar"],
    dependencies: ["react-day-picker"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-06.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-07",
    title: "Calendar 07 - Variable Size",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-07.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-08",
    title: "Calendar 08 - With Event List",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["button", "card", "calendar"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-08.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-09",
    title: "Calendar 09 - Custom Range Select",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar"],
    dependencies: ["react-day-picker"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-09.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-10",
    title: "Calendar 10 - Right Side Navigation",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar"],
    dependencies: ["lucide-react", "react-day-picker"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-10.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-11",
    title: "Calendar 11 - Left Side Navigation",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar"],
    dependencies: ["lucide-react", "react-day-picker"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-11.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-12",
    title: "Calendar 12 - With Today Button",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["button", "card", "calendar"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-12.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-13",
    title: "Calendar 13 - With Date Input",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["calendar", "card", "label", "input-group"],
    dependencies: ["date-fns", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-13.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-14",
    title: "Calendar 14 - Range Selection",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["button", "calendar", "card", "scroll-area"],
    dependencies: ["date-fns", "react-day-picker"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-14.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-15",
    title: "Calendar 15 - With Pricing",
    description: "Calendar component",
    type: "registry:component",
    registryDependencies: ["button", "badge", "card", "calendar", "separator"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-15.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-15.tsx",
      },
    ],
    category: categories["calendar"],
  },
  {
    name: "calendar-16",
    title: "Calendar 16 - Date Time Scheduler",
    description:
      "A responsive calendar component with date selection, controlled time range inputs, and duration presets.",
    type: "registry:component",
    registryDependencies: [
      "button",
      "calendar",
      "input-group",
      "popover",
      "separator",
    ],
    dependencies: ["date-fns", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/calendar/calendar-16.tsx",
        type: "registry:component",
        target: "components/shadcn-space/calendar/calendar-16.tsx",
      },
    ],
    category: categories["calendar"],
    isPro: false,
    
  },
  {
    name: "tooltip-01",
    title: "Tooltip-01 - Hover Blog Card",
    description: "Tooltip component",
    type: "registry:component",
    registryDependencies: ["tooltip", "hover-card", "button"],
    dependencies: ["lucid"],
    files: [
      {
        path: "src/components/shadcn-space/tooltip/tooltip-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tooltip/tooltip-01.tsx",
      },
    ],
    category: categories["tooltip"],
  },
  {
    name: "tooltip-02",
    title: "Tooltip-02 - Content Tooltip",
    description: "Tooltip component",
    type: "registry:component",
    registryDependencies: ["tooltip", "button"],
    dependencies: ["lucid"],
    files: [
      {
        path: "src/components/shadcn-space/tooltip/tooltip-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tooltip/tooltip-02.tsx",
      },
    ],
    category: categories["tooltip"],
  },
  {
    name: "tooltip-03",
    title: "Tooltip-03 - Animated Tooltip",
    description: "Animated Tooltip component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/tooltip/tooltip-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tooltip/tooltip-03.tsx",
      },
    ],
    category: categories["tooltip"],
  },
  {
    name: "tooltip-04",
    title: "Tooltip-04 - Rounded Tooltip",
    description: "Tooltip component",
    type: "registry:component",
    registryDependencies: ["tooltip", "button"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/tooltip/tooltip-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tooltip/tooltip-04.tsx",
      },
    ],
    category: categories["tooltip"],
  },
  {
    name: "tooltip-05",
    title: "Tooltip-05 - Tooltip Position",
    description: "Tooltip component",
    type: "registry:component",
    registryDependencies: ["tooltip", "button"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/tooltip/tooltip-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tooltip/tooltip-05.tsx",
      },
    ],
    category: categories["tooltip"],
  },
  {
    name: "tooltip-06",
    title: "Tooltip-06 - Avatar Tooltip",
    description: "Tooltip component",
    type: "registry:component",
    registryDependencies: ["tooltip", "button", "avatar"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/tooltip/tooltip-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tooltip/tooltip-06.tsx",
      },
    ],
    category: categories["tooltip"],
  },
  {
    name: "tooltip-07",
    title: "Tooltip-07 - Error Tooltip",
    description: "Tooltip component",
    type: "registry:component",
    registryDependencies: ["tooltip", "button"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/tooltip/tooltip-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tooltip/tooltip-07.tsx",
      },
    ],
    category: categories["tooltip"],
  },
   {
    name: "tooltip-08",
    title: "Tooltip 08 - Editor Toolbar Tooltip",
    description: "Tooltip component",
    type: "registry:component",
    registryDependencies: ["button", "kbd"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tooltip/tooltip-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tooltip/tooltip-08.tsx",
      },
    ],
    category: categories["tooltip"],

  },
  {
    name: "tooltip-09",
    title: "Tooltip 09 - Gooey Status Tooltip",
    description: "Tooltip component",
    type: "registry:component",
    registryDependencies: ["button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tooltip/tooltip-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tooltip/tooltip-09.tsx",
      },
    ],
    category: categories["tooltip"],

  },
  {
    name: "animated-text-01",
    title: "Animated Text-01 - Shiny Text",
    description: "Animated Text component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-01.tsx",
      },
      {
        path: "src/components/shadcn-space/animated-text/animated-text-01.css",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-01.css",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "animated-text-02",
    title: "Animated Text-02 - Gradient Text",
    description: "Animated Gradient Text component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-02.tsx",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "animated-text-03",
    title: "Animated Text-03 - Typing",
    description: "Animated Typing component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-03.tsx",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "animated-text-04",
    title: "Animated Text-04 - Rolling Text",
    description: "Animated Rolling Text component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-04.tsx",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "animated-text-05",
    title: "Animated Text-05 - Shimmer Text",
    description: "Animated Shimmer Text component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-05.tsx",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "animated-text-06",
    title: "Animated Text-06 - Reveal Text",
    description: "Animated Text Reveal component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-06.tsx",
      },
    ],
    category: categories["animated-text"],
    isAnimate: true,
  },
  {
    name: "animated-text-07",
    title: "Animated Text-07 - Morph Text",
    description: "Animated Text Morph component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-07.tsx",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "animated-text-08",
    title: "Animated Text 08 - Marker Highlight",
    description: "Marker Highlight animation component using motion",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-08.tsx",
      },
    ],
    category: categories["animated-text"],
    isAnimate: true,
    
  },
  {
    name: "animated-text-09",
    title: "Animated Text 09 - Text Decoder",
    description: "Scrambled cipher characters decode into the word, then re-encrypt",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-09.tsx",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "animated-text-10",
    title: "Animated Text 10 - Scanner",
    description: "A scanning bar sweeps the word, lighting letters as it passes",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-10.tsx",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "animated-text-11",
    title: "Animated Text 11 - Light Leak",
    description: "Cinematic colour veils wash diagonally through the word",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-11.tsx",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "animated-text-12",
    title: "Animated Text 12 - Origami Fold",
    description: "Paper letters hinge open on staggered folds, then tuck shut",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-text/animated-text-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-text/animated-text-12.tsx",
      },
    ],
    category: categories["animated-text"],
  },
  {
    name: "input-01",
    title: "Input-01 - Input with date",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-01.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-02",
    title: "Input-02 - Input with time",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-02.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-03",
    title: "Input-03 - Input with currency",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-03.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-04",
    title: "Input-04 - Real Time Validation",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-04.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-05",
    title: "Input-05 - Input with start select",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "select", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-05.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-06",
    title: "Input-06 - Input with character counter",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-06.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-07",
    title: "Input-07 - Input with controls",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["button", "input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-07.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-08",
    title: "Input-08 - Input with add-ons",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-08.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-09",
    title: "Input-09 - Input with floating label",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-09.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-10",
    title: "Input-10 - Input with clear button",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["button", "input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-10.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-11",
    title: "Input-11 - Input with end inline button",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["button", "input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-11.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-12",
    title: "Input-12 - Input with end button",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["button", "input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-12.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-13",
    title: "Input-13 - Input with file",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-13.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-14",
    title: "Input-14 - Input with error",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-14.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-15",
    title: "Input-15 - Required Input",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-15.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-15.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-16",
    title: "Input-16 - Standard Input",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-16.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-16.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-17",
    title: "Input-17 - Input with label",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-17.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-17.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-18",
    title: "Input-18 - Disabled",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-18.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-18.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-19",
    title: "Input-19 - With Animated Checkmark",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["button", "input", "label"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-19.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-19.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-20",
    title: "Input 20 - Range",
    description: "Input component",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input/input-20.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-20.tsx",
      },
    ],
    category: categories["input"],
  },
  {
    name: "input-21",
    title: "Input 21 - Password Strength",
    description:
      "Password input with a show/hide toggle, a 4-step strength meter, and a live requirements checklist.",
    type: "registry:component",
    registryDependencies: ["input", "label", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-21.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-21.tsx",
      },
    ],
    category: categories["input"],
    isNew: true,
  },
  {
    name: "input-22",
    title: "Input 22 - Search with Shortcut",
    description:
      "Search input with a Cmd/Ctrl K shortcut hint, loading spinner, clear button, and live result status.",
    type: "registry:component",
    registryDependencies: ["input", "label", "button", "kbd", "spinner"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-22.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-22.tsx",
      },
    ],
    category: categories["input"],
    isNew: true,
  },
  {
    name: "input-23",
    title: "Input 23 - Username Availability",
    description:
      "Username input with debounced availability check, inline status icons, and one-click suggestions when taken.",
    type: "registry:component",
    registryDependencies: ["input", "label", "button", "spinner"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-23.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-23.tsx",
      },
    ],
    category: categories["input"],
    isNew: true,
  },
  {
    name: "input-24",
    title: "Input 24 - Email Typo Suggestion",
    description:
      "Email input that detects common domain typos and offers a one-click 'Did you mean' fix.",
    type: "registry:component",
    registryDependencies: ["input", "label", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-24.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-24.tsx",
      },
    ],
    category: categories["input"],
    isNew: true,
  },
  {
    name: "input-25",
    title: "Input 25 - Inline Edit",
    description:
      "Click-to-edit text that turns into an input, with Enter to save, Esc to cancel, and empty-value validation.",
    type: "registry:component",
    registryDependencies: ["input", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input/input-25.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input/input-25.tsx",
      },
    ],
    category: categories["input"],
    isNew: true,
  },
  {
    name: "textarea-01",
    title: "Textarea-01 - Feedback Textarea",
    description: "Textarea component",
    type: "registry:component",
    registryDependencies: ["textarea"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-01.tsx",
      },
    ],
    category: categories["textarea"],
  },
  {
    name: "textarea-02",
    title: "Textarea-02 - Textarea with icon",
    description: "Textarea component",
    type: "registry:component",
    registryDependencies: ["textarea", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-02.tsx",
      },
    ],
    category: categories["textarea"],
  },
  {
    name: "textarea-03",
    title: "Textarea-03 - Required Textarea",
    description: "Textarea component",
    type: "registry:component",
    registryDependencies: ["textarea", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-03.tsx",
      },
    ],
    category: categories["textarea"],
  },
  {
    name: "textarea-04",
    title: "Textarea-04 - Textarea with button",
    description: "Textarea component",
    type: "registry:component",
    registryDependencies: ["textarea", "label", "button"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-04.tsx",
      },
    ],
    category: categories["textarea"],
  },
  {
    name: "textarea-05",
    title: "Textarea-05 - Auto growing textarea",
    description: "Textarea component",
    type: "registry:component",
    registryDependencies: ["textarea", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-05.tsx",
      },
    ],
    category: categories["textarea"],
  },
  {
    name: "textarea-06",
    title: "Textarea-06 - Textarea with characters left",
    description: "Textarea component",
    type: "registry:component",
    registryDependencies: ["textarea", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-06.tsx",
      },
    ],
    category: categories["textarea"],
  },
  {
    name: "textarea-07",
    title: "Textarea-07 - Textarea with floating label",
    description: "Textarea component",
    type: "registry:component",
    registryDependencies: ["textarea", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-07.tsx",
      },
    ],
    category: categories["textarea"],
  },
  {
    name: "textarea-08",
    title: "Textarea-08 - Textarea with helper text",
    description: "Textarea component",
    type: "registry:component",
    registryDependencies: ["textarea", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-08.tsx",
      },
    ],
    category: categories["textarea"],
  },
  {
    name: "textarea-09",
    title: "Textarea-09 - Disabled Textarea",
    description: "Textarea component",
    type: "registry:component",
    registryDependencies: ["textarea", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-09.tsx",
      },
    ],
    category: categories["textarea"],
  },
  {
    name: "textarea-10",
    title: "Textarea 10 - AI Prompt Composer",
    description:
      "Chat prompt box where Enter sends and Shift + Enter adds a line, with attach and model buttons, a stop button while generating, and prompt suggestions.",
    type: "registry:component",
    registryDependencies: ["textarea", "button", "tabs"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-10.tsx",
      },
    ],
    category: categories["textarea"],
    isNew: true,
  },
  {
    name: "textarea-11",
    title: "Textarea 11 - Mentions",
    description:
      "Comment textarea that suggests people when you type @, with keyboard navigation, Enter or Tab to insert, and a mention button.",
    type: "registry:component",
    registryDependencies: ["textarea", "button", "kbd"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-11.tsx",
      },
    ],
    category: categories["textarea"],
    isNew: true,
  },
  {
    name: "textarea-12",
    title: "Textarea 12 - Autosave Draft",
    description:
      "Notes textarea that autosaves after you stop typing, with unsaved, saving, and saved x seconds ago states plus word count and read time.",
    type: "registry:component",
    registryDependencies: ["textarea", "avatar", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-12.tsx",
      },
    ],
    category: categories["textarea"],
    isNew: true,
  },
  {
    name: "textarea-13",
    title: "Textarea 13 - JSON Validation",
    description:
      "Monospace JSON textarea with live validation, line and column error messages, and Format and Minify actions.",
    type: "registry:component",
    registryDependencies: ["textarea", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/textarea/textarea-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/textarea/textarea-13.tsx",
      },
    ],
    category: categories["textarea"],
    isNew: true,
  },
  {
    name: "select-01",
    title: "Select-01 - Required select",
    description: "Select component",
    type: "registry:component",
    registryDependencies: ["select", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/select/select-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-01.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-02",
    title: "Select-02 - Select with icon",
    description: "Select component",
    type: "registry:component",
    registryDependencies: ["select", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/select/select-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-02.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-03",
    title: "Select-03 - Select with status",
    description: "Select component",
    type: "registry:component",
    registryDependencies: ["select", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/select/select-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-03.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-04",
    title: "Select-04 - Select with timezone",
    description: "Select component",
    type: "registry:component",
    registryDependencies: ["select", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/select/select-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-04.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-05",
    title: "Select-05 - Select with overlapping label",
    description: "Select component",
    type: "registry:component",
    registryDependencies: ["select"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/select/select-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-05.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-06",
    title: "Select-06 - Select with multiple options",
    description: "Select component",
    type: "registry:component",
    registryDependencies: ["label", "multi-select"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/select/select-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-06.tsx",
      },
      {
        path: "src/components/ui/multi-select.tsx",
        type: "registry:component",
        target: "components/ui/multi-select.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-07",
    title: "Select-07 - Select with avatars",
    description: "Select component",
    type: "registry:component",
    registryDependencies: ["select", "label", "avatar"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/select/select-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-07.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-08",
    title: "Select-08 - Select with leading text",
    description: "Select component",
    type: "registry:component",
    registryDependencies: ["select", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/select/select-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-08.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-09",
    title: "Select-09 - Select with separator",
    description: "Select component",
    type: "registry:component",
    registryDependencies: ["select", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/select/select-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-09.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-10",
    title: "Select 10 - Flip Clock Daypart Picker",
    description:
      "Pill-shaped hour/minute/period time picker with flip-digit transitions, a day/night glow ring, and quick daypart presets",
    type: "registry:component",
    registryDependencies: ["select", "button"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/select/select-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-10.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-11",
    title: "Select 11 - Alert Channels Multi-Select",
    description:
      "Multi-select trigger that summarizes chosen alert channels as an animated overlapping icon stack with a spring-counted badge",
    type: "registry:component",
    registryDependencies: ["select", "badge"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/select/select-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-11.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "select-12",
    title: "Select 12 - Workspace Role Select",
    description: "Select for workspace roles with colored icon badges and descriptive subtext per option",
    type: "registry:component",
    registryDependencies: ["select"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/select/select-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-12.tsx",
      },
    ],
    category: categories["select"],
  },
  {
    name: "checkbox-01",
    title: "Checkbox-01 - Checkbox with sizes",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-01.tsx",
      },
    ],
    category: categories["checkbox"],
  },
  {
    name: "checkbox-02",
    title: "Checkbox-02 - Checkbox with vertical group",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-02.tsx",
      },
    ],
    category: categories["checkbox"],
  },
  {
    name: "checkbox-03",
    title: "Checkbox-03 - Checkbox with colors",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-03.tsx",
      },
    ],
    category: categories["checkbox"],
  },
  {
    name: "checkbox-04",
    title: "Checkbox-04 - Checkbox with todo list",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-04.tsx",
      },
    ],
    category: categories["checkbox"],
  },
  {
    name: "checkbox-05",
    title: "Checkbox-05 - Checkbox with list group",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-05.tsx",
      },
    ],
    category: categories["checkbox"],
  },
  {
    name: "checkbox-06",
    title: "Checkbox-06 - Checkbox with form",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox", "label", "button"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-06.tsx",
      },
    ],
    category: categories["checkbox"],
  },
  {
    name: "checkbox-07",
    title: "Checkbox-07 - Checkbox with custom icons",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-07.tsx",
      },
    ],
    category: categories["checkbox"],
  },
  {
    name: "checkbox-08",
    title: "Checkbox-08 - Checkbox with dashed border",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-08.tsx",
      },
    ],
    category: categories["checkbox"],
  },
  {
    name: "checkbox-09",
    title: "Checkbox-09 - Checkbox with tree",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-09.tsx",
      },
    ],
    category: categories["checkbox"],
  },
  {
    name: "checkbox-10",
    title: "Checkbox 10 - Add-on Cards",
    description:
      "Selectable add-on cards with icons, descriptions, and prices that update the monthly total as you check them.",
    type: "registry:component",
    registryDependencies: ["checkbox", "avatar", "field", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-10.tsx",
      },
    ],
    category: categories["checkbox"],
    isNew: true,
  },
  {
    name: "checkbox-11",
    title: "Checkbox 11 - Terms Consent",
    description:
      "Sign up consent with a required terms checkbox that shows an error on submit, linked policies, and an optional marketing opt in.",
    type: "registry:component",
    registryDependencies: ["checkbox", "button"],
    dependencies: ["lucide-react", "@base-ui/react"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-11.tsx",
      },
    ],
    category: categories["checkbox"],
    isNew: true,
  },
  {
    name: "checkbox-12",
    title: "Checkbox 12 - Filter Chips",
    description:
      "Pill shaped checkbox chips for filtering with result counts, a checked style, and a clear all action.",
    type: "registry:component",
    registryDependencies: ["checkbox"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-12.tsx",
      },
    ],
    category: categories["checkbox"],
    isNew: true,
  },
  {
    name: "radio-group-01",
    title: "Radio Group-01 - Radio Group with tree",
    description: "Radio Group component",
    type: "registry:component",
    registryDependencies: ["label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-01.tsx",
      },
      {
        path: "src/components/ui/motion-radio-group.tsx",
        type: "registry:component",
        target: "components/ui/motion-radio-group.tsx",
      },
    ],
    category: categories["radio-group"],
  },
  {
    name: "radio-group-02",
    title: "Radio Group-02 - Radio Group with tree",
    description: "Radio Group component",
    type: "registry:component",
    registryDependencies: ["label", "radio-group"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-02.tsx",
      },
    ],
    category: categories["radio-group"],
  },
  {
    name: "radio-group-03",
    title: "Radio Group-03 - Radio Group with tree",
    description: "Radio Group component",
    type: "registry:component",
    registryDependencies: ["label", "radio-group"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-03.tsx",
      },
    ],
    category: categories["radio-group"],
  },
  {
    name: "radio-group-04",
    title: "Radio Group-04 - Radio Group with tree",
    description: "Radio Group component",
    type: "registry:component",
    registryDependencies: ["label", "radio-group"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-04.tsx",
      },
    ],
    category: categories["radio-group"],
  },
  {
    name: "radio-group-05",
    title: "Radio Group-05 - Radio Group with tree",
    description: "Radio Group component",
    type: "registry:component",
    registryDependencies: ["label", "radio-group"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-05.tsx",
      },
    ],
    category: categories["radio-group"],
  },
  {
    name: "radio-group-06",
    title: "Radio Group-06 - Radio Group with tree",
    description: "Radio Group component",
    type: "registry:component",
    registryDependencies: ["badge", "label", "radio-group"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-06.tsx",
      },
    ],
    category: categories["radio-group"],
  },
   {
    name: "radio-group-07",
    title: "Radio Group 07 - Ripple Effect",
    description: "Radio Group component",
    type: "registry:component",
    registryDependencies: ["label", "radio-group"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-07.tsx",
      },
    ],
    category: categories["radio-group"],
  },
  {
    name: "radio-group-08",
    title: "Radio Group 08 - Hop Effect",
    description: "Radio Group component",
    type: "registry:component",
    registryDependencies: ["label", "radio-group"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-08.tsx",
      },
    ],
    category: categories["radio-group"],

  },
  {
    name: "switch-01",
    title: "Switch-01 - Active effect",
    description: "Switch with active effect component",
    type: "registry:component",
    registryDependencies: ["switch", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-01.tsx",
      },
    ],
    category: categories["switch"],
  },
  {
    name: "switch-02",
    title: "Switch-02 - With Icon",
    description: "Switch component",
    type: "registry:component",
    registryDependencies: ["switch", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-02.tsx",
      },
    ],
    category: categories["switch"],
  },
  {
    name: "switch-03",
    title: "Switch-03 - Toggle theme",
    description: "Switch toggle theme component",
    type: "registry:component",
    registryDependencies: ["switch"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-03.tsx",
      },
    ],
    category: categories["switch"],
  },
  {
    name: "switch-04",
    title: "Switch-04 - With Description",
    description: "Switch component",
    type: "registry:component",
    registryDependencies: ["switch", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-04.tsx",
      },
    ],
    category: categories["switch"],
  },
  {
    name: "switch-05",
    title: "Switch-05 - With label",
    description: "Switch component",
    type: "registry:component",
    registryDependencies: ["switch", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-05.tsx",
      },
    ],
    category: categories["switch"],
  },
  {
    name: "switch-06",
    title: "Switch-06 - Custom Colors",
    description: "Switch component",
    type: "registry:component",
    registryDependencies: ["switch"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-06.tsx",
      },
    ],
    category: categories["switch"],
  },
   {
    name: "switch-07",
    title: "Switch 07 - Labeled Toggle",
    description:
      "A reusable labeled switch with custom onLabel/offLabel props, a track that auto-sizes to the label text, and a spring-driven grip-textured thumb.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-07.tsx",
      },
    ],
    category: categories["switch"],
  },
  {
    name: "switch-08",
    title: "Switch 08 - Role Picker",
    description:
      "A colorful role-picker switch that swaps track color and thumb icon per state, with a soft ambient glow and side labels that emphasize the active choice.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-08.tsx",
      },
    ],
    category: categories["switch"],

  },
  {
    name: "switch-09",
    title: "Switch 09 - Sizes & States",
    description:
      "Small and default switches in off, on, disabled, and invalid states with clickable labels.",
    type: "registry:component",
    registryDependencies: ["switch", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-09.tsx",
      },
    ],
    category: categories["switch"],
    isNew: true,
  },
  {
    name: "switch-10",
    title: "Switch 10 - Async Save",
    description:
      "Two-factor authentication switch that saves to the server with a saving state, a saved confirmation, and a revert with an error message when the request fails.",
    type: "registry:component",
    registryDependencies: ["switch", "label", "spinner"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-10.tsx",
      },
    ],
    category: categories["switch"],
    isNew: true,
  },
  {
    name: "switch-11",
    title: "Switch 11 - Parent & Child Switches",
    description:
      "Master switch that enables or disables a group of nested switches, with a live enabled count and automatic off when every child is off.",
    type: "registry:component",
    registryDependencies: ["switch", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-11.tsx",
      },
    ],
    category: categories["switch"],
    isNew: true,
  },
  {
    name: "switch-12",
    title: "Switch 12 - Notification Matrix",
    description:
      "Notification preferences table with email, push, and SMS switches per event type and a column switch to toggle a whole channel.",
    type: "registry:component",
    registryDependencies: ["switch"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-12.tsx",
      },
    ],
    category: categories["switch"],
    isNew: true,
  },
  {
    name: "switch-13",
    title: "Switch 13 - Confirm Before Enabling",
    description:
      "Maintenance mode switch that asks for confirmation in an alert dialog before turning on, and shows an offline status banner while active.",
    type: "registry:component",
    registryDependencies: ["switch", "label", "alert-dialog"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-13.tsx",
      },
    ],
    category: categories["switch"],
    isNew: true,
  },
  {
    name: "tabs-01",
    title: "Tabs-01 - Animated",
    description: "Tabs component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-01.tsx",
      },
    ],
    category: categories["tabs"],
  },
  {
    name: "tabs-02",
    title: "Tabs-02 - Transition",
    description: "Tabs component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-02.tsx",
      },
    ],
    category: categories["tabs"],
  },
  {
    name: "tabs-03",
    title: "Tabs-03 - With Icon",
    description: "Tabs component",
    type: "registry:component",
    registryDependencies: ["tabs"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-03.tsx",
      },
    ],
    category: categories["tabs"],
  },
  {
    name: "tabs-04",
    title: "Tabs-04 - With Count",
    description: "Tabs component",
    type: "registry:component",
    registryDependencies: ["tabs", "badge"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-04.tsx",
      },
    ],
    category: categories["tabs"],
  },
  {
    name: "tabs-05",
    title: "Tabs-05 - Underline",
    description: "Animated underline tabs component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-05.tsx",
      },
    ],
    category: categories["tabs"],
  },
  {
    name: "tabs-06",
    title: "Tabs-06 - Vertical",
    description: "Vertical animated tabs component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-06.tsx",
      },
    ],
    category: categories["tabs"],
  },
  {
    name: "tabs-07",
    title: "Tabs-07 - Icon & Description",
    description: "Tabs with icon and description component",
    type: "registry:component",
    registryDependencies: ["tabs"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-07.tsx",
      },
    ],
    category: categories["tabs"],
  },
  {
    name: "tabs-08",
    title: "Tabs 08 - Animated Dashboard Tabs",
    description:
      "A reusable, animated tabs component with a sliding active pill, icons, badges, and direction-aware content transitions, driven by a simple data array.",
    type: "registry:component",
    registryDependencies: ["tabs", "switch"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-08.tsx",
      },
    ],
    category: categories["tabs"],
    
  },
  {
    name: "tabs-09",
    title: "Tabs 09 - Seasonal PixelSnow Tabs",
    description:
      "A Winter/Monsoon tabs demo where the Winter panel is covered in a live pixel-snow WebGL shader effect and the Monsoon panel shows falling rain beams that collide and burst at the bottom.",
    type: "registry:component",
    dependencies: ["lucide-react", "three", "motion"],
    registryDependencies: ["tabs", "card"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-09.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/PixelSnow.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/PixelSnow.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/PixelSnow.css",
        type: "registry:component",
        target: "components/shadcn-space/animations/PixelSnow.css",
      },
      {
        path: "src/components/shadcn-space/animations/BackgroundBeamsWithCollision.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/animations/BackgroundBeamsWithCollision.tsx",
      },
    ],
    category: categories["tabs"],
    
  },
  {
    name: "tabs-10",
    title: "Tabs 10 - Package Manager",
    description:
      "Install command tabs for npm, pnpm, yarn and bun with a one-click copy button.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [
      "tabs",
      "input-group",
      "button",
      "switch",
      "message",
      "bubble",
      "marker",
    ],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-10.tsx",
      },
    ],
    category: categories["tabs"],
    isNew: true,
  },
  {
    name: "tabs-11",
    title: "Tabs 11 - Browser Tabs",
    description:
      "Editor-style closable file tabs with file type icons and line-numbered content.",
    type: "registry:component",
    registryDependencies: ["tabs", "button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-11.tsx",
      },
    ],
    category: categories["tabs"],
    isNew: true,
  },
  {
    name: "tabs-12",
    title: "Tabs 12 - Scrollable Overflow",
    description:
      "Horizontally scrollable tabs with arrow buttons, edge fades, and auto-scroll to the active tab.",
    type: "registry:component",
    registryDependencies: ["tabs", "button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-12.tsx",
      },
    ],
    category: categories["tabs"],
    isNew: true,
  },
  {
    name: "tabs-13",
    title: "Tabs 13 - Billing Toggle",
    description:
      "Monthly and yearly billing tabs with a savings badge and animated pricing cards.",
    type: "registry:component",
    registryDependencies: ["tabs", "button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-13.tsx",
      },
      {
        path: "src/components/shadcn-space/tabs/tabs-13.css",
        type: "registry:style",
        target: "components/shadcn-space/tabs/tabs-13.css",
      },
    ],
    category: categories["tabs"],
    isNew: true,
  },
  {
    name: "tabs-14",
    title: "Tabs 14 - Status Dots",
    description:
      "Underline tabs with colored status dots, counts, and a filtered project list per status.",
    type: "registry:component",
    registryDependencies: ["tabs", "badge", "button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-14.tsx",
      },
    ],
    category: categories["tabs"],
    isNew: true,
  },
  {
    name: "tabs-15",
    title: "Tabs 15 - Wizard Steps",
    description:
      "Multi-step wizard tabs with numbered steps, an animated progress line, and Back and Next navigation.",
    type: "registry:component",
    registryDependencies: ["tabs"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-15.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-15.tsx",
      },
    ],
    category: categories["tabs"],
    isNew: true,
  },
  {
    name: "card-01",
    title: "Card-01 - ArticlePreviewCard",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-01.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-02",
    title: "Card-02 - Preview Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card", "badge"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-02.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-03",
    title: "Card-03 - Product Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card", "badge", "progress"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/card/card-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-03.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-04",
    title: "Card-04 - Welcome Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-04.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-05",
    title: "Card-05 - Analytics Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card", "badge", "separator"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/card/card-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-05.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-06",
    title: "Card-06 - Statistics Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card", "badge"],
    dependencies: ["iconify/react"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-06.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-07",
    title: "Card-07 - Audio Frequency Visualizer",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card", "button"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/card/card-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-07.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-08",
    title: "Card-08 - Invite Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: [
      "card",
      "button",
      "input",
      "select",
      "separator",
      "label",
      "input-group",
    ],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-08.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-09",
    title: "Card-09 - Invite Member Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card", "button", "empty", "avatar"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/card/card-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-09.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-10",
    title: "Card-10 - Appointment Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card", "toggle-group", "alert", "label", "button"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/card/card-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-10.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-11",
    title: "Card-11 - Assign Task Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card", "combobox", "avatar", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-11.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-12",
    title: "Card-12 - Weekly Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/card/card-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-12.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-13",
    title: "Card-13 - Contributed Card",
    description: "Card component",
    type: "registry:component",
    registryDependencies: ["card", "badge", "avatar"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-13.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-14",
    title: "Card-14 - Ecommerce Product Card",
    description:
      "A clean editorial ecommerce product card with slide-up CTA, color swatches, sale badge, and wishlist.",
    type: "registry:component",
    registryDependencies: ["card", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-14.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-15",
    title: "Card-15 - Credit Card",
    description:
      "An interactive credit card with 3D flip animation, masked card number, balance toggle, and quick action buttons.",
    type: "registry:component",
    registryDependencies: ["card", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-15.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-15.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-16",
    title: "Card 16 - Integration Card",
    description:
      "An animated integration card with SVG connection paths, floating integration icons, and a pulsing center logo.",
    type: "registry:component",
    registryDependencies: ["button", "card"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-16.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-16.tsx",
      },
    ],
    category: categories["card"],
    isPro: false,
    
  },
  {
    name: "card-17",
    title: "Card 17 - Testimonial Card",
    description:
      "An animated integration card with SVG connection paths, floating integration icons, and a pulsing center logo.",
    type: "registry:component",
    registryDependencies: ["avatar", "card"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/card/card-17.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-17.tsx",
      },
    ],
    category: categories["card"],
    isPro: false,
    
  },
  {
    name: "card-18",
    title: "Card 18 - Highlighted Comparison Card",
    description:
      "A comparison card comparing other tools vs Shadcnspace, featuring custom dark theme transition, checklist, and dynamic gradient effects.",
    type: "registry:component",
    registryDependencies: ["separator", "card"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-18.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-18.tsx",
      },
    ],
    category: categories["card"],
    isPro: false,
    
  },
  {
    name: "card-19",
    title: "Card 19 - Place Card",
    description:
      "A place/location card whose grayscale image turns to color and scales up on hover using pure Tailwind transitions, with a title and description overlaid on the image.",
    type: "registry:component",
    registryDependencies: ["card"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/card/card-19.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-19.tsx",
      },
    ],
    category: categories["card"],
  },
  {
    name: "card-20",
    title: "Card 20 - Animated Event Card",
    description:
      "An animated event card with a cover image, floating date badge, staggered content reveal, time and location details, an attendee avatar stack, and an RSVP button.",
    type: "registry:component",
    registryDependencies: ["card", "badge", "button", "separator", "avatar"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-20.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-20.tsx",
      },
    ],
    category: categories["card"],
    isAnimate: true,
  },
  {
    name: "shine-border-01",
    title: "Shine Border-01 - Basic",
    description: "Shine Border component",
    type: "registry:component",
    registryDependencies: ["card", "button", "badge", "separator"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: 'src/components/shadcn-space/shine-border/shine-border-01.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/shine-border/shine-border-01.tsx',
      }
    ],
    category: categories["shine-border"],
  },
  {
    name: "shine-border-02",
    title: "Shine Border-02 - Security Card",
    description:
      "A laser scanner shine border with a vertical gradient sweep animation wrapping an identity verification card.",
    type: "registry:component",
    registryDependencies: ["card", "button", "badge", "avatar"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/shine-border/shine-border-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/shine-border/shine-border-02.tsx",
      },
    ],
    category: categories["shine-border"],
  },
  {
    name: "shine-border-03",
    title: "Shine Border-03 - Feature Card",
    description:
      "An interactive mouse-tracking spotlight shine border that reveals a gradient glow on hover, wrapping a feature highlight card.",
    type: "registry:component",
    registryDependencies: ["card", "button", "badge"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/shine-border/shine-border-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/shine-border/shine-border-03.tsx",
      },
    ],
    category: categories["shine-border"],
  },
  {
    name: "shine-border-04",
    title: "Shine Border-04 - Stats Card",
    description:
      "A rotating meteor beam shine border with a conic gradient animation wrapping a live business stats dashboard card.",
    type: "registry:component",
    registryDependencies: ["card", "button", "badge"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/shine-border/shine-border-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/shine-border/shine-border-04.tsx",
      },
    ],
    category: categories["shine-border"],
  },
  {
    name: "shine-border-05",
    title: "Shine Border 05 - Aurora Glow",
    description:
      "An aurora glow shine border with a hue-rotating gradient ring and pulsing halo wrapping a simple centered card.",
    type: "registry:component",
    registryDependencies: ["card", "badge"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/shine-border/shine-border-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/shine-border/shine-border-05.tsx",
      },
    ],
    category: categories["shine-border"],
  },
  {
    name: "shine-border-06",
    title: "Shine Border 06 - Focus Frame",
    description:
      "A camera focus-lock shine border with pulsing corner brackets instead of a continuous glowing ring, wrapping a simple centered card.",
    type: "registry:component",
    registryDependencies: ["card", "badge"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/shine-border/shine-border-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/shine-border/shine-border-06.tsx",
      },
    ],
    category: categories["shine-border"],
  },
  {
    name: "shine-border-07",
    title: "Shine Border 07 - Marching Dashes",
    description:
      "A marching dashes shine border with a crisp animated dashed outline continuously travelling around the edge, wrapping a simple centered card.",
    type: "registry:component",
    registryDependencies: ["card", "badge"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/shine-border/shine-border-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/shine-border/shine-border-07.tsx",
      },
    ],
    category: categories["shine-border"],
  },
  {
    name: "number-ticker-01",
    title: "Number Ticker-01 - Basic",
    description: "Number Ticker component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: 'src/components/shadcn-space/number-ticker/number-ticker-01.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/number-ticker/number-ticker-01.tsx',
      }
    ],
    category: categories["number-ticker"],
  },
  {
    name: "number-ticker-02",
    title: "Number Ticker-02 - Currency Counter",
    description:
      "A specialized animated counter for currency and financial data. Ideal for showing bank balances, product prices, or real-time transaction values with smooth transitions.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["@number-flow/react", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/number-ticker/number-ticker-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/number-ticker/number-ticker-02.tsx",
      },
    ],
    category: categories["number-ticker"],
  },
  {
    name: "number-ticker-03",
    title: "Number Ticker-03 - Countdown Counter",
    description:
      "An animated time and chronometer counter formatted as HH:MM:SS. Perfect for session timers, countdowns, workout durations, or any time-tracking feature.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["@number-flow/react", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/number-ticker/number-ticker-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/number-ticker/number-ticker-03.tsx",
      },
    ],
    category: categories["number-ticker"],
  },
  {
    name: "number-ticker-04",
    title: "Number Ticker-04 - Growth Metrics Counter",
    description:
      "A percentage-based growth counter that indicates trends with color shifting and icons. Best for stock trends, quarterly growth, or KPI improvements.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["@number-flow/react", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/number-ticker/number-ticker-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/number-ticker/number-ticker-04.tsx",
      },
    ],
    category: categories["number-ticker"],
  },
  {
    name: "number-ticker-05",
    title: "Number Ticker-05 - Real-Time Metrics Counter",
    description:
      "A high-fidelity statistics counter for displaying large numbers clearly. Designed for user counts, page views, or total downloads with an 'active' pulse indicator.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["@number-flow/react", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/number-ticker/number-ticker-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/number-ticker/number-ticker-05.tsx",
      },
    ],
    category: categories["number-ticker"],
  },
  {
    name: "number-ticker-06",
    title: "Number Ticker 06 - Social Proof",
    description:
      "A social proof counter with a counting member number and a stacked avatar cluster, perfect for signup counts, community memberships, or join notifications.",
    type: "registry:component",
    registryDependencies: ["avatar"],
    dependencies: ["@number-flow/react"],
    files: [
      {
        path: "src/components/shadcn-space/number-ticker/number-ticker-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/number-ticker/number-ticker-06.tsx",
      },
    ],
    category: categories["number-ticker"],
  },
  {
    name: "number-ticker-07",
    title: "Number Ticker 07 - Trading",
    description:
      "A live trading ticker with an animated stock price, change percentage chip, sparkline chart, and volume data. Ideal for crypto prices, forex pairs, or market watchlists.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/number-ticker/number-ticker-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/number-ticker/number-ticker-07.tsx",
      },
    ],
    category: categories["number-ticker"],
  },
  {
    name: "number-ticker-08",
    title: "Number Ticker 08 - Segmented LCD",
    description:
      "A retro seven-segment LCD display that renders digits as illuminated SVG segments, perfect for odometers, counters, temperature readouts, or any instrument-style metric.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/number-ticker/number-ticker-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/number-ticker/number-ticker-08.tsx",
      },
    ],
    category: categories["number-ticker"],
  },
  {
    name: "spinning-text-01",
    title: "Spinning Text-01 - Basic",
    description: "Spinning Text component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: 'src/components/shadcn-space/spinning-text/spinning-text-01.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/spinning-text/spinning-text-01.tsx',
      }
    ],
    category: categories["spinning-text"],
  },
  {
    name: "spinning-text-02",
    title: "Spinning Text-02 - With Icon",
    description: "Spinning Text component with animated icon",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/spinning-text/spinning-text-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinning-text/spinning-text-02.tsx",
      },
    ],
    category: categories["spinning-text"],
  },
  {
    name: "date-picker-01",
    title: "Date Picker 01 - Data & Time Picker",
    description: "A professional appointment booking card with date and time range selection.",
    type: "registry:component",
    registryDependencies: ["button", "calendar", "input", "label", "popover"],
    dependencies: ["date-fns", "lucide-react"],
    files: [
      {
        path: 'src/components/shadcn-space/date-picker/date-picker-01.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/date-picker/date-picker-01.tsx',
      }
    ],
    category: categories["date-picker"],
  },
  {
    name: "date-picker-02",
    title: "Date Picker 02 - Date Range",
    description: "A professional appointment booking card with date and time range selection.",
    type: "registry:component",
    registryDependencies: ["button", "calendar", "label", "popover"],
    dependencies: ["date-fns", "lucide-react", "react-day-picker"],
    files: [
      {
        path: 'src/components/shadcn-space/date-picker/date-picker-02.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/date-picker/date-picker-02.tsx',
      }
    ],
    category: categories["date-picker"],
  },
  {
    name: "date-picker-03",
    title: "Date Picker 03 - Time Picker",
    description: "A professional time picker with time selection.",
    type: "registry:component",
    registryDependencies: ["label", "input-group"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/date-picker/date-picker-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/date-picker/date-picker-03.tsx",
      },
    ],
    category: categories["date-picker"],
    
  },
  {
    name: "date-picker-04",
    title: "Date Picker 04 - Date of Birth",
    description:
      "Birthday picker with month and year dropdowns, future dates disabled, and a live age check with a minimum age message.",
    type: "registry:component",
    registryDependencies: [
      "dialog",
      "dropdown-menu",
      "button",
      "calendar",
      "input",
    ],
    dependencies: [
      "lucide-react",
      "date-fns",
      "react-day-picker",
      "i18next",
      "react-i18next",
    ],
    files: [
      {
        path: "src/components/shadcn-space/date-picker/date-picker-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/date-picker/date-picker-04.tsx",
      },
    ],
    category: categories["date-picker"],
    isNew: true,
  },
  {
    name: "date-picker-05",
    title: "Date Picker 05 - Task Due Date",
    description:
      "Task due date picker with Today, Tomorrow, This weekend, and Next week shortcuts, overdue and due soon states, and a remove option.",
    type: "registry:component",
    registryDependencies: ["button", "calendar", "label", "popover"],
    dependencies: ["lucide-react", "date-fns", "react-day-picker"],
    files: [
      {
        path: "src/components/shadcn-space/date-picker/date-picker-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/date-picker/date-picker-05.tsx",
      },
    ],
    category: categories["date-picker"],
    isNew: true,
  },
  {
    name: "date-picker-06",
    title: "Date Picker 06 - Multiple Dates",
    description:
      "Time off picker for selecting multiple dates with weekends disabled, a day allowance limit, and removable date chips.",
    type: "registry:component",
    registryDependencies: ["button", "calendar", "label", "popover"],
    dependencies: ["lucide-react", "date-fns"],
    files: [
      {
        path: "src/components/shadcn-space/date-picker/date-picker-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/date-picker/date-picker-06.tsx",
      },
    ],
    category: categories["date-picker"],
    isNew: true,
  },
  {
    name: "file-upload-01",
    title: "File Upload-01 - Animated File Upload",
    description: "File Upload component",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["lucide-react", "react-dropzone", "motion/react"],
    files: [
      {
        path: 'src/components/shadcn-space/file-upload/file-upload-01.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/file-upload/file-upload-01.tsx',
      }
    ],
    category: categories["file-upload"],
  },
  {
    name: "combobox-01",
    title: "Combobox 01 - With Icons",
    description: "Combobox component with icons",
    type: "registry:component",
    registryDependencies: ["button", "combobox", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: 'src/components/shadcn-space/combobox/combobox-01.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/combobox/combobox-01.tsx',
      }
    ],
    category: categories["combobox"],
  },
  {
    name: "combobox-02",
    title: "Combobox 02 - With Custom Check Icon",
    description: "Combobox component",
    type: "registry:component",
    registryDependencies: ["button", "combobox", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: 'src/components/shadcn-space/combobox/combobox-02.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/combobox/combobox-02.tsx',
      }
    ],
    category: categories["combobox"],
  },
  {
    name: "combobox-03",
    title: "Combobox 03 - With Add Button",
    description: "Combobox component",
    type: "registry:component",
    registryDependencies: ["button", "combobox", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: 'src/components/shadcn-space/combobox/combobox-03.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/combobox/combobox-03.tsx',
      }
    ],
    category: categories["combobox"],
  },
  {
    name: "combobox-04",
    title: "Combobox 04 - Timezone",
    description: "Combobox component",
    type: "registry:component",
    registryDependencies: ["button", "combobox", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: 'src/components/shadcn-space/combobox/combobox-04.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/combobox/combobox-04.tsx',
      }
    ],
    category: categories["combobox"],
  },
  {
    name: "combobox-05",
    title: "Combobox 05 - Users",
    description: "Combobox component",
    type: "registry:component",
    registryDependencies: ["avatar", "button", "combobox", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: 'src/components/shadcn-space/combobox/combobox-05.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/combobox/combobox-05.tsx',
      }
    ],
    category: categories["combobox"],
  },
  {
    name: "combobox-06",
    title: "Combobox 06 - With Flag",
    description: "Combobox component",
    type: "registry:component",
    registryDependencies: ["button", "combobox", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: 'src/components/shadcn-space/combobox/combobox-06.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/combobox/combobox-06.tsx',
      }
    ],
    category: categories["combobox"],
  },
  {
    name: "combobox-07",
    title: "Combobox 07 - Creatable",
    description:
      "Combobox with inline item creation — type a new value and select 'Create' to add it on the fly",
    type: "registry:component",
    registryDependencies: ["badge", "button", "command", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/combobox/combobox-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/combobox/combobox-07.tsx",
      },
    ],
    category: categories["combobox"],
    
  },
  {
    name: "carousel-01",
    title: "Carousel-01 - Custom Dots",
    description: "Carousel component",
    type: "registry:component",
    registryDependencies: ["carousel"],
    dependencies: [],
    files: [
      {
        path: 'src/components/shadcn-space/carousel/carousel-01.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/carousel/carousel-01.tsx',
      }
    ],
    category: categories["carousel"],
  },
  {
    name: "carousel-02",
    title: "Carousel-02 - Custom Navigation",
    description: "Carousel component",
    type: "registry:component",
    registryDependencies: ["carousel", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: 'src/components/shadcn-space/carousel/carousel-02.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/carousel/carousel-02.tsx',
      }
    ],
    category: categories["carousel"],
  },
  {
    name: "carousel-03",
    title: "Carousel-03 - Index",
    description: "Carousel component",
    type: "registry:component",
    registryDependencies: ["carousel"],
    dependencies: [],
    files: [
      {
        path: 'src/components/shadcn-space/carousel/carousel-03.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/carousel/carousel-03.tsx',
      }
    ],
    category: categories["carousel"],
  },
  {
    name: "carousel-04",
    title: "Carousel-04 - Cards",
    description: "Carousel component",
    type: "registry:component",
    registryDependencies: ["carousel", "card"],
    dependencies: [],
    files: [
      {
        path: 'src/components/shadcn-space/carousel/carousel-04.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/carousel/carousel-04.tsx',
      }
    ],
    category: categories["carousel"],
  },
  {
    name: "alert-01",
    title: "Alert-01 - Alert with Password Detail",
    description: "Alert component",
    type: "registry:component",
    registryDependencies: ["alert"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/alert/alert-01.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/alert/alert-01.tsx',
      }
    ],
    category: categories["alert"],
  },
  {
    name: "alert-02",
    title: "Alert-02 - Alert with User Detail",
    description: "Alert component",
    type: "registry:component",
    registryDependencies: ["alert","avatar"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/alert/alert-02.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/alert/alert-02.tsx',
      }
    ],
    category: categories["alert"],
  },
   {
    name: "alert-03",
    title: "Alert-03 - Social Alert",
    description: "Alert component",
    type: "registry:component",
    registryDependencies: ["alert","button"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/alert/alert-03.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/alert/alert-03.tsx',
      },
      {
        path: 'src/components/ui/confetti.tsx',
        type: "registry:component",
        target: 'components/ui/confetti.tsx'
      }
    ],
    category: categories["alert"],
  },
  {
    name: "alert-04",
    title: "Alert-04 - Indicator Destructive Alert",
    description: "Alert component",
    type: "registry:component",
    registryDependencies: ["alert"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/alert/alert-04.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/alert/alert-04.tsx',
      }
    ],
    category: categories["alert"],
  },
  {
    name: "alert-05",
    title: "Alert-05 - Dark Alert",
    description: "Alert component",
    type: "registry:component",
    registryDependencies: ["alert","button"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/alert/alert-05.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/alert/alert-05.tsx',
      }
    ],
    category: categories["alert"],
  },
  {
    name: "alert-06",
    title: "Alert-06 - Gradient Alert",
    description: "Alert component",
    type: "registry:component",
    registryDependencies: ["alert","button"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/alert/alert-06.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/alert/alert-06.tsx',
      }
    ],
    category: categories["alert"],
  },
  {
    name: "alert-07",
    title: "Alert 07 - With Hover-Fill Dismiss",
    description:
      "Toast-style alert with a spring entrance, icon pop-in, and a close button whose ring fills in on hover, built with motion/react",
    type: "registry:component",
    registryDependencies: ["alert", "button"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-07.tsx",
      },
    ],
    category: categories["alert"],
  },
  {
    name: "alert-08",
    title: "Alert 08 - Evaporate Dismiss",
    description:
      "Alert that dissolves away like evaporating water when dismissed, fading and blurring out with rising vapor wisps, built with motion/react",
    type: "registry:component",
    registryDependencies: ["alert", "button"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-08.tsx",
      },
    ],
    category: categories["alert"],

  },
   {
    name: "alert-09",
    title: "Alert 09 - Publish Confirmation",
    description:
      "Alert dialog that slides up to confirm publishing, with a rocket icon, a change summary, and full width actions",
    type: "registry:component",
    registryDependencies: ["alert-dialog", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-09.tsx",
      },
    ],
    category: categories["alert"],
  },
  {
    name: "alert-10",
    title: "Alert 10 - Two Step Delete",
    description:
      "Destructive alert dialog that lists what will be removed and needs a second click on delete to confirm",
    type: "registry:component",
    registryDependencies: ["alert-dialog", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-10.tsx",
      },
    ],
    category: categories["alert"],
  },
  {
    name: "alert-11",
    title: "Alert 11 - Hold to Confirm",
    description:
      "Compact alert dialog where the user presses and holds the revoke button until it fills, preventing accidental clicks",
    type: "registry:component",
    registryDependencies: ["alert-dialog", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-11.tsx",
      },
    ],
    category: categories["alert"],
  },
  {
    name: "alert-12",
    title: "Alert 12 - Type to Confirm",
    description:
      "Delete repository dialog with an impact callout that unlocks the delete action once the user types the repository name",
    type: "registry:component",
    registryDependencies: ["alert-dialog", "button", "field", "input"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-12.tsx",
      },
    ],
    category: categories["alert"],
  },
  {
    name: "alert-13",
    title: "Alert 13 - Async with Success",
    description:
      "Archive dialog that moves from confirm to a loading spinner to a success state, and cannot be closed while the action runs",
    type: "registry:component",
    registryDependencies: ["alert-dialog", "button", "spinner"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-13.tsx",
      },
    ],
    category: categories["alert"],
  },
  {
    name: "alert-14",
    title: "Alert 14 - Logout with Profile",
    description:
      "Compact logout dialog with the user's avatar, name, and email, plus an option to log out of all devices",
    type: "registry:component",
    registryDependencies: ["alert-dialog", "avatar", "button", "checkbox", "field"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-14.tsx",
      },
    ],
    category: categories["alert"],
  },
  {
    name: "alert-15",
    title: "Alert 15 - Semantic Variants",
    description:
      "Info, success, warning, and error alerts with matching icons, tinted backgrounds, and borders that work in light and dark mode.",
    type: "registry:component",
    registryDependencies: ["alert"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-15.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-15.tsx",
      },
    ],
    category: categories["alert"],
    isNew: true,
  },
  {
    name: "alert-16",
    title: "Alert 16 - Update Available",
    description:
      "Dismissible update alert with Update now and Remind me later actions, a loading state while updating, and a way to bring it back.",
    type: "registry:component",
    registryDependencies: ["alert", "button", "spinner"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-16.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-16.tsx",
      },
    ],
    category: categories["alert"],
    isNew: true,
  },
  {
    name: "alert-17",
    title: "Alert 17 - Announcement Banner",
    description:
      "Full width announcement bar for the top of a page with an icon, a call to action link, and a dismiss button.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-17.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-17.tsx",
      },
    ],
    category: categories["alert"],
    isNew: true,
  },
  {
    name: "alert-18",
    title: "Alert 18 - Form Error Summary",
    description:
      "Form error summary alert that lists every invalid field with links that focus it, receives focus on submit, and clears errors as fields are fixed.",
    type: "registry:component",
    registryDependencies: ["alert", "button", "input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-18.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-18.tsx",
      },
    ],
    category: categories["alert"],
    isNew: true,
  },
  {
    name: "alert-19",
    title: "Alert 19 - Usage Limit",
    description:
      "Usage warning alert with a quota progress bar, used and remaining counts, a reset date, and Upgrade plan and View usage actions.",
    type: "registry:component",
    registryDependencies: ["alert", "button", "progress"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/alert/alert-19.tsx",
        type: "registry:component",
        target: "components/shadcn-space/alert/alert-19.tsx",
      },
    ],
    category: categories["alert"],
    isNew: true,
  },
  {
    name: "breadcrumb-01",
    title: "breadcrumb-01 - Breadcrumb",
    description: "Breadcrumb component",
    type: "registry:component",
    registryDependencies: ["breadcrumb"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/breadcrumb/breadcrumb-01.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/breadcrumb/breadcrumb-01.tsx',
      }
    ],
    category: categories["breadcrumb"],
  },
  {
    name: "breadcrumb-02",
    title: "breadcrumb-02 - Breadcrumb",
    description: "Breadcrumb component",
    type: "registry:component",
    registryDependencies: ["breadcrumb"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/breadcrumb/breadcrumb-02.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/breadcrumb/breadcrumb-02.tsx',
      }
    ],
    category: categories["breadcrumb"],
  },
  {
    name: "breadcrumb-03",
    title: "breadcrumb-03 - Breadcrumb",
    description: "Breadcrumb component",
    type: "registry:component",
    registryDependencies: ["breadcrumb"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/breadcrumb/breadcrumb-03.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/breadcrumb/breadcrumb-03.tsx',
      }
    ],
    category: categories["breadcrumb"],
  },
  {
    name: "breadcrumb-04",
    title: "breadcrumb-04 - Breadcrumb",
    description: "Breadcrumb component",
    type: "registry:component",
    registryDependencies: ["breadcrumb","dropdown-menu"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/breadcrumb/breadcrumb-04.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/breadcrumb/breadcrumb-04.tsx',
      }
    ],
    category: categories["breadcrumb"],
  },
  {
    name: "breadcrumb-05",
    title: "breadcrumb-05 - Breadcrumb",
    description: "Breadcrumb component",
    type: "registry:component",
    registryDependencies: ["breadcrumb","badge","dropdown-menu"],
    dependencies: ["lucide-react"],
     files: [
      {
        path: 'src/components/shadcn-space/breadcrumb/breadcrumb-05.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/breadcrumb/breadcrumb-05.tsx',
      }
    ],
    category: categories["breadcrumb"],
  },
  {
    name: "breadcrumb-06",
    title: "breadcrumb-06 - Breadcrumb",
    description: "Breadcrumb component",
    type: "registry:component",
    registryDependencies: ["breadcrumb","dropdown-menu"],
    dependencies: [],
     files: [
      {
        path: 'src/components/shadcn-space/breadcrumb/breadcrumb-06.tsx',
        type: "registry:component",
        target: 'components/shadcn-space/breadcrumb/breadcrumb-06.tsx',
      }
    ],
    category: categories["breadcrumb"],
  },
  {
    name: "dialog-01",
    title: "Dialog 01 - Slide from Top",
    description: "Dialog that slides in from the top — ideal for notifications and alerts.",
    type: "registry:component",
    registryDependencies: ["dialog", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-01.tsx",
      },
    ],
    category: categories["dialog"],
  },
  {
    name: "dialog-02",
    title: "Dialog 02 - Slide from Bottom",
    description: "Dialog that slides in from the bottom — ideal for confirmations and destructive actions.",
    type: "registry:component",
    registryDependencies: ["dialog", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-02.tsx",
      },
    ],
    category: categories["dialog"],
  },
  {
    name: "dialog-03",
    title: "Dialog 03 - Slide from Left",
    description: "Dialog that slides in from the left — ideal for subscription forms and quick inputs.",
    type: "registry:component",
    registryDependencies: ["dialog", "button", "input"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-03.tsx",
      },
    ],
    category: categories["dialog"],
  },
  {
    name: "dialog-04",
    title: "Dialog 04 - Slide from Right",
    description: "Dialog that slides in from the right — ideal for user profiles and detail panels.",
    type: "registry:component",
    registryDependencies: ["dialog", "button", "avatar"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-04.tsx",
      },
    ],
    category: categories["dialog"],
  },
  {
    name: "dialog-05",
    title: "Dialog 05 - Zoom In",
    description: "Dialog that scales up from the center — ideal for success states and celebrations.",
    type: "registry:component",
    registryDependencies: ["dialog", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-05.tsx",
      },
    ],
    category: categories["dialog"],
  },
  {
    name: "dialog-06",
    title: "Dialog 06 - Zoom Out",
    description: "Dialog that shrinks into place from a larger scale — ideal for announcements and feature highlights.",
    type: "registry:component",
    registryDependencies: ["dialog", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-06.tsx",
      },
    ],
    category: categories["dialog"], 
  },
  {
    name: "dialog-07",
    title: "Dialog 07 - Connect Integration",
    description:
      "Dialog with a decorative header connecting two app icons — ideal for third-party integration and calendar connect flows.",
    type: "registry:component",
    registryDependencies: ["dialog", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-07.tsx",
      },
      {
        path: "src/components/shadcn-space/dialog/dialog-07.css",
        type: "registry:style",
        target: "components/shadcn-space/dialog/dialog-07.css",
      },
    ],
    category: categories["dialog"],
    
  },
  {
    name: "dialog-08",
    title: "Dialog 08 - Connectors",
    description:
      "Searchable connectors dialog listing popular integrations with an add action for each — ideal for source/connector picker flows.",
    type: "registry:component",
    registryDependencies: ["dialog", "button", "input"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-08.tsx",
      },
    ],
    category: categories["dialog"],
    isPro: false,
    
  },
  {
    name: "dialog-09",
    title: "Dialog 09 - Edit Profile",
    description:
      "Edit profile dialog with photo upload preview, validated name and username fields, a bio counter, and a saving state.",
    type: "registry:component",
    registryDependencies: ["dialog", "avatar", "button", "input", "label", "spinner", "textarea"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-09.tsx",
      },
    ],
    category: categories["dialog"],
    isNew: true,
  },
  {
    name: "dialog-10",
    title: "Dialog 10 - Sign In",
    description:
      "Compact sign in dialog with Google and GitHub buttons, email and password validation, a show password toggle, and a loading state.",
    type: "registry:component",
    registryDependencies: ["dialog", "button", "checkbox", "input", "label", "spinner"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-10.tsx",
      },
    ],
    category: categories["dialog"],
    isNew: true,
  },
  {
    name: "dialog-11",
    title: "Dialog 11 - Sign Up",
    description:
      "Compact sign up dialog with Google and GitHub buttons, a password strength meter, required terms checkbox, and validation.",
    type: "registry:component",
    registryDependencies: ["dialog", "button", "checkbox", "input", "label", "spinner"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-11.tsx",
      },
    ],
    category: categories["dialog"],
    isNew: true,
  },
  {
    name: "dialog-12",
    title: "Dialog 12 - OTP Verification",
    description:
      "Email verification dialog with a 6-digit OTP input, auto-submit, attempt limit, resend countdown, and a verified state.",
    type: "registry:component",
    registryDependencies: ["dialog", "button", "input-otp", "spinner"],
    dependencies: ["lucide-react", "input-otp"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-12.tsx",
      },
    ],
    category: categories["dialog"],
    isNew: true,
  },
  {
    name: "dialog-13",
    title: "Dialog 13 - Upgrade Plan",
    description:
      "Upgrade plan dialog with a yearly billing switch, selectable plan cards, an included features list, and a success state.",
    type: "registry:component",
    registryDependencies: ["dialog", "badge", "button", "label", "radio-group", "spinner", "switch"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-13.tsx",
      },
    ],
    category: categories["dialog"],
    isNew: true,
  },
  {
    name: "dialog-14",
    title: "Dialog 14 - Responsive Dialog",
    description:
      "Responsive pattern that shows a dialog on desktop and a swipeable bottom drawer on mobile, sharing one form.",
    type: "registry:component",
    registryDependencies: ["dialog", "drawer", "button", "input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dialog/dialog-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dialog/dialog-14.tsx",
      },
    ],
    category: categories["dialog"],
    isNew: true,
  },
  {
    name: "popover-01",
    title: "Popover 01 - About Shadcn Space",
    description: "Popover that slides in from the top - ideal for notifications and alerts.",
    type: "registry:component",
    registryDependencies: ["popover", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/popover/popover-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/popover/popover-01.tsx",
      },
    ],
    category: categories["popover"],
  },
  {
    name: "popover-02",
    title: "Popover 02 - User Profile Card",
    description: "Profile card popover triggered by an avatar - shows user stats and follow/message actions.",
    type: "registry:component",
    registryDependencies: ["popover", "button", "avatar", "badge"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/popover/popover-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/popover/popover-02.tsx",
      },
    ],
    category: categories["popover"],
  },
  {
    name: "popover-03",
    title: "Popover 03 - Notifications",
    description: "Notification list popover with unread badge, type icons, All/Unread tabs, and functional mark-all-read.",
    type: "registry:component",
    registryDependencies: ["popover", "button", "avatar", "badge", "scroll-area", "tabs"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/popover/popover-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/popover/popover-03.tsx",
      },
    ],
    category: categories["popover"],
  },
  {
    name: "popover-04",
    title: "Popover 04 - Volume Control",
    description: "Popover that slides in from the top - ideal for notifications and alerts.",
    type: "registry:component",
    registryDependencies: ["badge", "button", "label", "popover", "slider"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/popover/popover-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/popover/popover-04.tsx",
      },
    ],
    category: categories["popover"],
  },
  {
    name: "popover-05",
    title: "Popover 05 - Download Progress",
    description: "Download progress popover with pause/resume/cancel controls and background fill animation.",
    type: "registry:component",
    registryDependencies: ["button", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/popover/popover-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/popover/popover-05.tsx",
      },
    ],
    category: categories["popover"],
  },
  {
    name: "popover-06",
    title: "Popover 06 - Location",
    description: "Popover that slides in from the top - ideal for location details.",
    type: "registry:component",
    registryDependencies: ["badge", "button", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/popover/popover-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/popover/popover-06.tsx",
      },
    ],
    category: categories["popover"],  
  },
  {
    name: "popover-07",
    title: "Popover 07 - Color Picker",
    description:
      "Color picker popover with preset swatches, a live hex input, and a copy-to-clipboard action.",
    type: "registry:component",
    registryDependencies: ["button", "input", "label", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/popover/popover-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/popover/popover-07.tsx",
      },
    ],
    category: categories["popover"],
  },
  {
    name: "popover-08",
    title: "Popover 08 - Product Tour",
    description:
      "Icon-led product tour popover with progress dots and skip/next controls.",
    type: "registry:component",
    registryDependencies: ["button", "popover"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/popover/popover-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/popover/popover-08.tsx",
      },
    ],
    category: categories["popover"],
  },
  {
    name: "popover-09",
    title: "Popover 09 - Status Picker",
    description:
      "Avatar-triggered popover to set online/away/busy/offline status with a custom message.",
    type: "registry:component",
    registryDependencies: ["avatar", "button", "badge", "input", "label", "popover"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/popover/popover-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/popover/popover-09.tsx",
      },
    ],
    category: categories["popover"],
  },
  {
    name: "slider-01",
    title: "Slider 01 - Volume Control",
    description: "Volume control slider with volume icons and smooth fill animation.",
    type: "registry:component",
    registryDependencies: ["slider"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-01.tsx",
      },
    ],
    category: categories["slider"],
  },
  {
    name: "slider-02",
    title: "Slider 02 - Emoji Rating",
    description: "Emoji rating slider with hover preview ghost bar and reactive emoji/label display.",
    type: "registry:component",
    registryDependencies: ["slider"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-02.tsx",
      },
    ],
    category: categories["slider"],
  },
  {
    name: "slider-03",
    title: "Slider 03 - Temperature Control",
    description: "Temperature control slider with cool/comfortable/warm zones, color-coded display, and hover preview.",
    type: "registry:component",
    registryDependencies: ["slider"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-03.tsx",
      },
    ],
    category: categories["slider"],
  },
  {
    name: "slider-04",
    title: "Slider 04 - Modern Volume",
    description:
      "A sleek volume slider featuring a bold track design, custom vertical thumb, and smooth percentage transitions with NumberFlow.",
    type: "registry:component",
    registryDependencies: ["slider"],
    dependencies: ["@number-flow/react"],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-04.tsx",
      },
    ],
    category: categories["slider"],
  },
  {
    name: "slider-05",
    title: "Slider 05 - Price Range Filter",
    description:
      "A dual-thumb price range filter slider with a hover ghost preview — hover outside the selected range to see a semi-transparent extension, with thumb scale animation on hover.",
    type: "registry:component",
    registryDependencies: ["slider", "button"],
    dependencies: ["@number-flow/react", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-05.tsx",
      },
    ],
    category: categories["slider"],
  },
  {
    name: "slider-06",
    title: "Slider 06 - Slingshot Launch Power",
    description:
      "A slingshot-style slider: grab the thumb and pull it off the track like a catapult, see the mirrored target reticle preview where it'll land, and release to launch it there along the same arc with a bouncy spring.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion", "@number-flow/react"],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-06.tsx",
      },
    ],
    category: categories["slider"],
  },
  {
    name: "slider-07",
    title: "Slider 07 - Circular Volume Dial",
    description:
      "A circular knob slider styled as a volume dial: drag around the ring to sweep a gradient arc from the top, with the live value and unit shown in the center.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion", "@number-flow/react"],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-07.tsx",
      },
    ],
    category: categories["slider"],
  },
  {
    name: "slider-08",
    title: "Slider 08 - With Number Input",
    description:
      "Opacity slider kept in sync with a number input that clamps and rounds typed values, plus a live preview swatch.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion", "@number-flow/react"],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-08.tsx",
      },
    ],
    category: categories["slider"],
    isNew: true,
  },
  {
    name: "slider-09",
    title: "Slider 09 - Ticks & Labels",
    description:
      "Stepped instance size slider with tick marks and clickable XS to XL labels aligned to each step, showing CPU and memory for the chosen size.",
    type: "registry:component",
    registryDependencies: ["slider", "input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-09.tsx",
      },
    ],
    category: categories["slider"],
    isNew: true,
  },
  {
    name: "slider-10",
    title: "Slider 10 - Floating Value Label",
    description:
      "Decimal slider with a value label that follows the thumb, grows while dragging, and a Precise / Balanced / Creative hint.",
    type: "registry:component",
    registryDependencies: ["slider"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-10.tsx",
      },
    ],
    category: categories["slider"],
    isNew: true,
  },
  {
    name: "skeleton-01",
    title: "Skeleton 01 - Profile with Stats",
    description: "Animated profile skeleton with staggered fade-up motion on each element — avatar, text lines, stats grid, and CTA button.",
    type: "registry:component",
    registryDependencies: ["skeleton"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/skeleton/skeleton-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/skeleton/skeleton-01.tsx",
      },
    ],
    category: categories["skeleton"],
    isAnimate: true,
  },
  {
    name: "skeleton-02",
    title: "Skeleton 02 - Table with Avatars",
    description: "Animated table skeleton with a title bar, muted header row, avatar+text rows, and badge placeholders — staggered fade-up on scroll into view.",
    type: "registry:component",
    registryDependencies: ["skeleton"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/skeleton/skeleton-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/skeleton/skeleton-02.tsx",
      },
    ],
    category: categories["skeleton"],
    isAnimate: true,
  },
  {
    name: "skeleton-03",
    title: "Skeleton 03 - List with Icons",
    description: "Animated list skeleton with a title bar, icon+text rows, and badge placeholders — staggered fade-up on scroll into view.",
    type: "registry:component",
    registryDependencies: ["skeleton"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/skeleton/skeleton-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/skeleton/skeleton-03.tsx",
      },
    ],
    category: categories["skeleton"],
    isAnimate: true,
  },
  {
    name: "skeleton-04",
    title: "Skeleton 04 - Product Card Grid",
    description:
      "Responsive product grid skeleton with square image, title, subtitle, price, and add to cart button placeholders.",
    type: "registry:component",
    registryDependencies: ["skeleton"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/skeleton/skeleton-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/skeleton/skeleton-04.tsx",
      },
    ],
    category: categories["skeleton"],
    isNew: true,
  },
  {
    name: "skeleton-05",
    title: "Skeleton 05 - Loading to Content",
    description:
      "Blog card that shows a matching skeleton while loading, fades in the real content, and can be reloaded to replay the state.",
    type: "registry:component",
    registryDependencies: ["skeleton", "avatar", "badge", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/skeleton/skeleton-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/skeleton/skeleton-05.tsx",
      },
    ],
    category: categories["skeleton"],
    isNew: true,
  },
  {
    name: "skeleton-06",
    title: "Skeleton 06 - Chat Conversation",
    description:
      "Chat skeleton with a contact header, incoming and outgoing message bubbles of varied length, and a message composer.",
    type: "registry:component",
    registryDependencies: ["skeleton"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/skeleton/skeleton-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/skeleton/skeleton-06.tsx",
      },
    ],
    category: categories["skeleton"],
    isNew: true,
  },
  {
    name: "skeleton-07",
    title: "Skeleton 07 - Dashboard",
    description:
      "Dashboard skeleton with four KPI cards and a bar chart panel with header, varied bar heights, and axis labels.",
    type: "registry:component",
    registryDependencies: ["skeleton"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/skeleton/skeleton-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/skeleton/skeleton-07.tsx",
      },
    ],
    category: categories["skeleton"],
    isNew: true,
  },
  {
    name: "skeleton-08",
    title: "Skeleton 08 - Shimmer Article",
    description:
      "Article skeleton with a staggered shimmer sweep instead of a pulse, covering title, author, cover image, and paragraph lines.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/skeleton/skeleton-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/skeleton/skeleton-08.tsx",
      },
    ],
    category: categories["skeleton"],
    isAnimate: true,
    isNew: true,
  },
  {
    name: "spinner-01",
    title: "Spinner 01 - Default",
    description: "Default shadcn spinner using the Loader2 icon with animate-spin.",
    type: "registry:component",
    registryDependencies: ["spinner"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-01.tsx",
      },
    ],
    category: categories["spinner"],
  },
  {
    name: "spinner-02",
    title: "Spinner 02 - Throbber",
    description: "Classic 8-bar radial throbber with stepped rotation and opacity gradient.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-02.tsx",
      },
    ],
    category: categories["spinner"],
  },
  {
    name: "spinner-03",
    title: "Spinner 03 - Pinwheel",
    description: "6-blade pinwheel spinner with opacity gradient and continuous rotation.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-03.tsx",
      },
    ],
    category: categories["spinner"],
  },
  {
    name: "spinner-04",
    title: "Spinner 04 - Circle Filled",
    description: "Circular arc spinner with a dim background ring and rotating filled arc.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-04.tsx",
      },
    ],
    category: categories["spinner"],
  },
  {
    name: "spinner-05",
    title: "Spinner 05 - Ellipsis",
    description: "Three dots with staggered scale and opacity wave animation.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-05.tsx",
      },
    ],
    category: categories["spinner"],
  },
  {
    name: "spinner-06",
    title: "Spinner 06 - Bars",
    description: "Three vertical bars with staggered grow animation.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-06.tsx",
      },
    ],
    category: categories["spinner"],
  },
  {
    name: "spinner-07",
    title: "Spinner 07 - Orbital Spinner",
    description:
      "A central core with three orbiting rings that spin in opposite directions with varying opacity and size.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-07.tsx",
      },
    ],
    category: categories["spinner"],
  },
  {
    name: "spinner-08",
    title: "Spinner 08 - Clock Ring",
    description:
      "A clock-style loading indicator with a rotating ring and a marker arm that completes a full rotation.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-08.tsx",
      },
    ],
    category: categories["spinner"],
    
  },
  {
    name: "spinner-09",
    title: "Spinner 09 - Ripple",
    description:
      "A ripple-effect loading component with concentric expanding circular waves.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-09.tsx",
      },
    ],
    category: categories["spinner"],
    
  },
  {
    name: "spinner-10",
    title: "Spinner 10 - Liquid Wave",
    description:
      "A mathematically precise 1:1 replica of a liquid wave Lottie animation with TextMorph text transitions.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/spinner/spinner-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinner/spinner-10.tsx",
      },
    ],
    category: categories["spinner"],
    
  },
  {
    name: "sonner-01",
    title: "Sonner 01 - Upload File",
    description: "A clean, minimal toast notification for file upload progress and status updates.",
    type: "registry:component",
    registryDependencies: ["button", "sonner"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/sonner/sonner-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-01.tsx",
      },
    ],
    category: categories["sonner"],
  },
  {
    name: "sonner-02",
    title: "Sonner 02 - Delete Project",
    description: "A clean, minimal toast notification for confirming permanent project deletion.",
    type: "registry:component",
    registryDependencies: ["button", "sonner"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/sonner/sonner-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-02.tsx",
      },
    ],
    category: categories["sonner"],
  },
  {
    name: "sonner-03",
    title: "Sonner 03 - Invite Member",
    description: "A clean, minimal toast notification for inviting a new member to a project.",
    type: "registry:component",
    registryDependencies: ["button", "sonner"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/sonner/sonner-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-03.tsx",
      },
    ],
    category: categories["sonner"],
  },
  {
    name: "sonner-04",
    title: "Sonner 04 - Custom PR Merge",
    description:
      "A premium custom toast notification for Pull Request merge flows with approval avatars.",
    type: "registry:component",
    registryDependencies: ["button", "sonner", "separator", "avatar"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/sonner/sonner-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-04.tsx",
      },
    ],
    category: categories["sonner"],
  },
  {
    name: "sonner-05",
    title: "Sonner 05 - Custom Sync Status",
    description:
      "A clean, minimal toast notification showing active repository sync status.",
    type: "registry:component",
    registryDependencies: ["button", "sonner", "separator"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/sonner/sonner-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-05.tsx",
      },
    ],
    category: categories["sonner"],
  },
  {
    name: "sonner-06",
    title: "Sonner 06 - Success Payout",
    description:
      "Animated payout toast that transitions from an amber pending state to a teal success state with a smooth ocean-wave ripple emanating from the icon.",
    type: "registry:component",
    registryDependencies: ["button", "sonner", "spinner"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/sonner/sonner-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-06.tsx",
      },
    ],
    category: categories["sonner"],
  },
  {
    name: "sonner-07",
    title: "Sonner 07 - Failed Payout",
    description:
      "Animated payout toast that transitions from an amber pending state to a red-500 failed state with a smooth ripple wave and slide-in text animation.",
    type: "registry:component",
    registryDependencies: ["button", "sonner", "spinner"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/sonner/sonner-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-07.tsx",
      },
    ],
    category: categories["sonner"],
  },
  {
    name: "sonner-08",
    title: "Sonner 08 - Toast Types",
    description:
      "Default, success, info, warning, and error toasts with descriptions, plus a toast with a close button and longer duration.",
    type: "registry:component",
    registryDependencies: ["button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/ui/toast.tsx",
        type: "registry:component",
        target: "components/ui/toast.tsx",
      },
      {
        path: "src/components/shadcn-space/sonner/sonner-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-08.tsx",
      },
    ],
    category: categories["sonner"],
    isNew: true,
  },
  {
    name: "sonner-09",
    title: "Sonner 09 - Undo Action",
    description:
      "Archive a conversation from a list and restore it to its original position with the Undo action in the toast.",
    type: "registry:component",
    registryDependencies: ["button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/ui/toast.tsx",
        type: "registry:component",
        target: "components/ui/toast.tsx",
      },
      {
        path: "src/components/shadcn-space/sonner/sonner-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-09.tsx",
      },
    ],
    category: categories["sonner"],
    isNew: true,
  },
  {
    name: "sonner-10",
    title: "Sonner 10 - Positions",
    description:
      "Position picker that fires toasts at top left, top center, top right, bottom left, bottom center, and bottom right, each with its own stack.",
    type: "registry:component",
    registryDependencies: ["button", "label", "switch"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/ui/toast.tsx",
        type: "registry:component",
        target: "components/ui/toast.tsx",
      },
      {
        path: "src/components/shadcn-space/sonner/sonner-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sonner/sonner-10.tsx",
      },
    ],
    category: categories["sonner"],
    isNew: true,
  },
  {
    name: "pagination-01",
    title: "Pagination 01 - Floating Pill",
    description: "A floating pill-style pagination with smooth morphing animations.",
    type: "registry:component",
    registryDependencies: ["pagination"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/pagination/pagination-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/pagination/pagination-01.tsx",
      },
    ],
    category: categories["pagination"],
  },
  {
    name: "pagination-02",
    title: "Pagination 02 - Premium Ribbon",
    description: "A premium ribbon-style pagination with glowing active indicators.",
    type: "registry:component",
    registryDependencies: ["pagination"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/pagination/pagination-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/pagination/pagination-02.tsx",
      },
    ],
    category: categories["pagination"],
  },
  {
    name: "pagination-03",
    title: "Pagination 03 - Interactive Jump",
    description: "A compact pagination with an interactive 'Go to Page' jump feature and progress bar.",
    type: "registry:component",
    registryDependencies: ["pagination", "input", "button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/pagination/pagination-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/pagination/pagination-03.tsx",
      },
    ],
    category: categories["pagination"],
  },
  {
    name: "pagination-04",
    title: "Pagination 04 - Numbered with Ellipsis",
    description:
      "Classic numbered pagination that always shows the first and last page, collapses the rest into ellipses, and disables Previous and Next at the ends.",
    type: "registry:component",
    registryDependencies: ["pagination"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/pagination/pagination-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/pagination/pagination-04.tsx",
      },
    ],
    category: categories["pagination"],
    isNew: true,
  },
  {
    name: "pagination-05",
    title: "Pagination 05 - Table Footer",
    description:
      "Invoice table with a rows per page select, a showing range label, and first, previous, next, and last page buttons.",
    type: "registry:component",
    registryDependencies: ["button", "select"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/pagination/pagination-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/pagination/pagination-05.tsx",
      },
    ],
    category: categories["pagination"],
    isNew: true,
  },
  {
    name: "pagination-06",
    title: "Pagination 06 - Docs Previous / Next",
    description:
      "Documentation style previous and next page cards with page titles and arrow hover motion.",
    type: "registry:component",
    registryDependencies: ["button", "progress", "spinner"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/pagination/pagination-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/pagination/pagination-06.tsx",
      },
    ],
    category: categories["pagination"],
    isNew: true,
  },
  {
    name: "scroll-area-01",
    title: "Scroll Area 01 - Custom File Explorer",
    description: "A scrollable file explorer list with custom icons, badges, and smooth scroll area performance.",
    type: "registry:component",
    registryDependencies: ["scroll-area", "badge", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/scroll-area/scroll-area-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/scroll-area/scroll-area-01.tsx",
      },
    ],
    category: categories["scroll-area"],
  },
  {
    name: "scroll-area-02",
    title: "Scroll Area 02 - Horizontal Profile Stories",
    description: "A horizontally scrollable avatar stories bar with active status indicators, built with ScrollArea and ScrollBar.",
    type: "registry:component",
    registryDependencies: ["scroll-area", "avatar"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/scroll-area/scroll-area-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/scroll-area/scroll-area-02.tsx",
      },
    ],
    category: categories["scroll-area"],
  },
  {
    name: "scroll-area-03",
    title: "Scroll Area 03 - Vertical Image Gallery",
    description: "A vertically scrollable image gallery with fade mask edges, built with ScrollArea and project portfolio images.",
    type: "registry:component",
    registryDependencies: ["scroll-area"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/scroll-area/scroll-area-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/scroll-area/scroll-area-03.tsx",
      },
    ],
    category: categories["scroll-area"],
  },
  {
    name: "input-mask-01",
    title: "Input Mask 01 - Card Number",
    description: "Card number input mask with #### #### #### #### format.",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input-mask/input-mask-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-mask/input-mask-01.tsx",
      },
    ],
    category: categories["input-mask"],
  },
  {
    name: "input-mask-02",
    title: "Input Mask 02 - Card Expiry Date",
    description: "Card expiry date input mask with MM/YY format.",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input-mask/input-mask-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-mask/input-mask-02.tsx",
      },
    ],
    category: categories["input-mask"],
  },
  {
    name: "input-mask-03",
    title: "Input Mask 03 - MAC Address",
    description: "MAC address input mask with ##:##:##:##:##:## format.",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/input-mask/input-mask-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-mask/input-mask-03.tsx",
      },
    ],
    category: categories["input-mask"],
  },
  {
    name: "collapsible-01",
    title: "Collapsible 01 - Release Changelog",
    description: "An expandable release changelog with per-version collapsible panels, typed badge labels (Feature, Fix, Breaking), and smooth open/close animations.",
    type: "registry:component",
    registryDependencies: ["collapsible", "badge"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/collapsible/collapsible-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/collapsible/collapsible-01.tsx",
      },
    ],
    category: categories["collapsible"],
  },
  {
    name: "collapsible-02",
    title: "Collapsible 02 - Dashboard Sidebar",
    description: "A dashboard sidebar with collapsible nav sections, active item highlighting, notification badges, and a user profile footer.",
    type: "registry:component",
    registryDependencies: ["collapsible", "badge"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/collapsible/collapsible-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/collapsible/collapsible-02.tsx",
      },
    ],
    category: categories["collapsible"],
  },
  {
    name: "collapsible-03",
    title: "Collapsible 03 - API Keys Manager",
    description: "A collapsible API keys panel with copy-to-clipboard, delete actions, and a dropdown context menu per key.",
    type: "registry:component",
    registryDependencies: ["collapsible", "button", "badge", "dropdown-menu", "card"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/collapsible/collapsible-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/collapsible/collapsible-03.tsx",
      },
    ],
    category: categories["collapsible"],
  },
  {
    name: "collapsible-04",
    title: "Collapsible 04 - User Profile",
    description:
      "A collapsible user profile with user information like last activity, online since and location and actions.",
    type: "registry:component",
    registryDependencies: [
      "collapsible",
      "avatar",
      "separator",
    ],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/collapsible/collapsible-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/collapsible/collapsible-04.tsx",
      },
    ],
    category: categories["collapsible"],
  },
   {
    name: "collapsible-05",
    title: "Collapsible 05 - Token Usage",
    description:
      "A collapsible usage card with a progress bar, summary and details.",
    type: "registry:component",
    registryDependencies: [
      "collapsible",
      "button",
      "progress",
      "card",
    ],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/collapsible/collapsible-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/collapsible/collapsible-05.tsx",
      },
    ],
    category: categories["collapsible"],
  },
  {
    name: "collapsible-06",
    title: "Collapsible 06 - Read More",
    description:
      "Review card that shows the first paragraph with a fade and expands the full text with a Read more / Show less toggle.",
    type: "registry:component",
    registryDependencies: ["collapsible"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/collapsible/collapsible-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/collapsible/collapsible-06.tsx",
      },
    ],
    category: categories["collapsible"],
    isNew: true,
  },
  {
    name: "collapsible-07",
    title: "Collapsible 07 - Order Summary",
    description:
      "Mobile checkout order summary that shows the total in the trigger and expands to items with quantities, subtotal, shipping, and tax.",
    type: "registry:component",
    registryDependencies: ["collapsible", "avatar"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/collapsible/collapsible-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/collapsible/collapsible-07.tsx",
      },
    ],
    category: categories["collapsible"],
    isNew: true,
  },
  {
    name: "collapsible-08",
    title: "Collapsible 08 - Advanced Options",
    description:
      "Webhook form that hides a signing secret, retry count, and batching switch inside an animated Advanced options section.",
    type: "registry:component",
    registryDependencies: ["collapsible"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/collapsible/collapsible-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/collapsible/collapsible-08.tsx",
      },
    ],
    category: categories["collapsible"],
    isNew: true,
  },
  {
    name: "collapsible-09",
    title: "Collapsible 09 - Expandable Code",
    description:
      "Code snippet that shows the first lines with line numbers and a fade, and expands to the full file with a Show more lines toggle.",
    type: "registry:component",
    registryDependencies: ["collapsible", "button", "input", "label", "switch"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/collapsible/collapsible-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/collapsible/collapsible-09.tsx",
      },
    ],
    category: categories["collapsible"],
    isNew: true,
  },
   
  {
    name: "progress-01",
    title: "Progress 01 - Simple Upload",
    description: "A minimal, animated progress bar with status text and a reset action.",
    type: "registry:component",
    registryDependencies: ["progress", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/progress/progress-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/progress/progress-01.tsx",
      },
    ],
    category: categories["progress"],
  },
  {
    name: "progress-02",
    title: "Progress 02 - Onboarding Stepper",
    description: "A clean onboarding progress tracker with step navigation and percentage completion.",
    registryDependencies: ["progress", "button"],
    dependencies: [],
    type: "registry:component",
    files: [
      {
        path: "src/components/shadcn-space/progress/progress-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/progress/progress-02.tsx",
      },
    ],
    category: categories["progress"],
  },
  {
    name: "progress-03",
    title: "Progress 03 - Skills Dashboard",
    description: "A professional skills overview with color-coded, animated progress bars and entrance effects.",
    type: "registry:component",
    registryDependencies: ["progress", "badge"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/progress/progress-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/progress/progress-03.tsx",
      },
    ],
    category: categories["progress"],
  },
  {
    name: "progress-04",
    title: "Progress 04 - Shimmer Status Progress",
    description:
      "Animated progressbar with real-time text updates, smooth entrance and exit animations, and a polished UI.",
    type: "registry:component",
    registryDependencies: ["progress"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/progress/progress-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/progress/progress-04.tsx",
      },
    ],
    category: categories["progress"],
  },
  {
    name: "progress-05",
    title: "Progress 05 - Circular Rings",
    description:
      "SVG circular progress rings for storage, bandwidth, and build minutes with a centered percentage and usage details.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/progress/progress-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/progress/progress-05.tsx",
      },
    ],
    category: categories["progress"],
    isNew: true,
  },
  {
    name: "progress-06",
    title: "Progress 06 - Labeled Colors",
    description:
      "Goal progress bars with a label, a percentage value, and a different color per bar, composed from the progress primitive.",
    type: "registry:component",
    registryDependencies: ["progress"],
    dependencies: ["@base-ui/react"],
    files: [
      {
        path: "src/components/shadcn-space/progress/progress-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/progress/progress-06.tsx",
      },
    ],
    category: categories["progress"],
    isNew: true,
  },
  {
    name: "progress-07",
    title: "Progress 07 - Segmented Storage",
    description:
      "Multi segment storage bar showing photos, apps, documents, system, and other usage with a legend and free space.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/progress/progress-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/progress/progress-07.tsx",
      },
    ],
    category: categories["progress"],
    isNew: true,
  },
  {
    name: "progress-08",
    title: "Progress 08 - Multi File Upload",
    description:
      "Upload list with live per file progress, uploaded size, cancel and retry actions, a completed state, and an overall count.",
    type: "registry:component",
    registryDependencies: ["progress", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/progress/progress-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/progress/progress-08.tsx",
      },
    ],
    category: categories["progress"],
    isAnimate: true,
    isNew: true,
  },
  {
    name: "progress-09",
    title: "Progress 09 - Page Loading & Indeterminate",
    description:
      "Top page loading bar that trickles and finishes on navigation, plus an indeterminate progress bar for tasks with unknown duration.",
    type: "registry:component",
    registryDependencies: ["button"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/progress/progress-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/progress/progress-09.tsx",
      },
    ],
    category: categories["progress"],
    isNew: true,
  },
  {
    name: "dropdown-menu-01",
    title: "Dropdown Menu 01 - User Profile",
    description:
      "A professional user profile dropdown with avatar, status indicator, and categorized links for profile, settings, and logout.",
    type: "registry:component",
    registryDependencies: ["dropdown-menu", "avatar"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dropdown-menu/dropdown-menu-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dropdown-menu/dropdown-menu-01.tsx",
      },
    ],
    category: categories["dropdown-menu"],
  },
  {
    name: "dropdown-menu-02",
    title: "Dropdown Menu 02 - Notifications",
    description:
      "A sleek notification dropdown with color-coded category icons, activity summaries, and a 'See All' action button.",
    type: "registry:component",
    registryDependencies: ["dropdown-menu", "badge", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dropdown-menu/dropdown-menu-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dropdown-menu/dropdown-menu-02.tsx",
      },
    ],
    category: categories["dropdown-menu"],
  },
  {
    name: "dropdown-menu-03",
    title: "Dropdown Menu 03 - Voice Chat",
    description:
      "A voice chat dropdown with avatar previews, real-time search, and smooth layout animations.",
    type: "registry:component",
    registryDependencies: ["avatar", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dropdown-menu/dropdown-menu-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dropdown-menu/dropdown-menu-03.tsx",
      },
    ],
    category: categories["dropdown-menu"],
  },
    {
    name: "dropdown-menu-04",
    title: "Dropdown Menu 04 - Shopping Cart",
    description:
      "An e-commerce cart dropdown that expands in place, with free-delivery progress, discounted prices, quantity controls, price details, and a place order button.",
    type: "registry:component",
    registryDependencies: [
      "badge",
      "button",
      "button-group",
      "progress",
      "scroll-area",
      "separator",
    ],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dropdown-menu/dropdown-menu-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dropdown-menu/dropdown-menu-04.tsx",
      },
    ],
    category: categories["dropdown-menu"],
   

  },
  {
    name: "dropdown-menu-05",
    title: "Dropdown Menu 05 - Search",
    description:
      "A search dropdown that expands in place with live filtering, category chips, recent and trending searches, and keyboard navigation.",
    type: "registry:component",
    registryDependencies: [
      "badge",
      "button",
      "input-group",
      "kbd",
      "scroll-area",
      "separator",
    ],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dropdown-menu/dropdown-menu-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dropdown-menu/dropdown-menu-05.tsx",
      },
    ],
    category: categories["dropdown-menu"],
   

  },
  {
    name: "dropdown-menu-06",
    title: "Dropdown Menu 06 - Filters",
    description:
      "A filter dropdown that expands in place with a price range slider, category checkboxes, rating chips, availability switches, and a live result count.",
    type: "registry:component",
    registryDependencies: [
      "badge",
      "button",
      "checkbox",
      "label",
      "scroll-area",
      "separator",
      "slider",
      "switch",
    ],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dropdown-menu/dropdown-menu-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dropdown-menu/dropdown-menu-06.tsx",
      },
    ],
    category: categories["dropdown-menu"],
  

  },
  {
    name: "dropdown-menu-07",
    title: "Dropdown Menu 07 - Export",
    description:
      "An export dropdown menu opened from a round button with a circular progress ring, with format items, a more-formats submenu, checkbox options, and an animated done state.",
    type: "registry:component",
    registryDependencies: ["badge", "button", "dropdown-menu"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dropdown-menu/dropdown-menu-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dropdown-menu/dropdown-menu-07.tsx",
      },
    ],
    category: categories["dropdown-menu"],
    

  },
  {
    name: "dropdown-menu-08",
    title: "Dropdown Menu 08 - Language Selector",
    description:
      "A language selector dropdown with an animated pill trigger, popular languages, region submenus, native names, RTL indicators, and an auto-translate checkbox item.",
    type: "registry:component",
    registryDependencies: ["badge", "button", "dropdown-menu"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/dropdown-menu/dropdown-menu-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dropdown-menu/dropdown-menu-08.tsx",
      },
    ],
    category: categories["dropdown-menu"],
    

  },
  {
    name: "input-otp-01",
    title: "Input OTP-01 - Default",
    description: "Default input OTP component",
    type: "registry:component",
    registryDependencies: ["input-otp"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-01.tsx",
      },
    ],
    category: categories["input-otp"],
  },
  {
    name: "input-otp-02",
    title: "Input OTP-02 - Digits Only",
    description: "Input OTP component with pattern to allow only digits",
    type: "registry:component",
    registryDependencies: ["input-otp", "field"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-02.tsx",
      },
    ],
    category: categories["input-otp"],
  },
  {
    name: "input-otp-03",
    title: "Input OTP-03 - With Separator",
    description: "Input OTP component with separator between segments",
    type: "registry:component",
    registryDependencies: ["input-otp"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-03.tsx",
      },
    ],
    category: categories["input-otp"],
  },
  {
    name: "input-otp-04",
    title: "Input OTP-04 - Disabled",
    description: "Input OTP component in disabled state",
    type: "registry:component",
    registryDependencies: ["input-otp"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-04.tsx",
      },
    ],
    category: categories["input-otp"],
  },
  {
    name: "input-otp-05",
    title: "Input OTP-05 - Controlled",
    description: "Input OTP component in controlled state",
    type: "registry:component",
    registryDependencies: ["input-otp"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-05.tsx",
      },
    ],
    category: categories["input-otp"],
  },
  {
    name: "input-otp-06",
    title: "Input OTP-06 - Invalid",
    description: "Input OTP component in invalid state",
    type: "registry:component",
    registryDependencies: ["input-otp", "field"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-06.tsx",
      },
    ],
    category: categories["input-otp"],
  },
  {
    name: "input-otp-07",
    title: "Input OTP-07 - Four Digits",
    description: "Input OTP component with pattern to allow only 4 digits",
    type: "registry:component",
    registryDependencies: ["input-otp"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-07.tsx",
      },
    ],
    category: categories["input-otp"],
  },
  {
    name: "input-otp-08",
    title: "Input OTP-08 - Alphanumeric",
    description:
      "Input OTP component with pattern to allow only alphanumeric characters",
    type: "registry:component",
    registryDependencies: ["input-otp"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-08.tsx",
      },
    ],
    category: categories["input-otp"],
  },
  {
    name: "input-otp-09",
    title: "Input OTP-09 - Animated",
    description: "Input OTP component with animation",
    type: "registry:component",
    registryDependencies: ["input-otp"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-09.tsx",
      },
    ],
    category: categories["input-otp"],
  },
  {
    name: "autocomplete-01",
    title: "Autocomplete-01 - Default",
    description: "Default autocomplete component",
    type: "registry:component",
    registryDependencies: ["label"],
    dependencies: ["class-variance-authority", "lucide-react"],
    files: [
      {
        path: "src/components/ui/autocomplete.tsx",
        type: "registry:component",
        target: "components/ui/autocomplete.tsx",
      },
      {
        path: "src/components/shadcn-space/autocomplete/autocomplete-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/autocomplete/autocomplete-01.tsx",
      },
    ],
    category: categories["autocomplete"],
  },
  {
    name: "autocomplete-02",
    title: "Autocomplete-02 - Size variants",
    description: "Autocomplete component with different size variants",
    type: "registry:component",
    registryDependencies: ["label"],
    dependencies: ["class-variance-authority", "lucide-react"],
    files: [
      {
        path: "src/components/ui/autocomplete.tsx",
        type: "registry:component",
        target: "components/ui/autocomplete.tsx",
      },
      {
        path: "src/components/shadcn-space/autocomplete/autocomplete-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/autocomplete/autocomplete-02.tsx",
      },
    ],
    category: categories["autocomplete"],
  },
  {
    name: "autocomplete-03",
    title: "Autocomplete-03 - Vanish Animation",
    description: "Autocomplete with vanish animation",
    type: "registry:component",
    registryDependencies: ["button", "label"],
    dependencies: ["class-variance-authority", "lucide-react", "motion"],
    files: [
      {
        path: "src/components/ui/autocomplete.tsx",
        type: "registry:component",
        target: "components/ui/autocomplete.tsx",
      },
      {
        path: "src/components/shadcn-space/autocomplete/autocomplete-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/autocomplete/autocomplete-03.tsx",
      },
    ],
    category: categories["autocomplete"],
  },
  {
    name: "autocomplete-04",
    title: "Autocomplete-04 - Team Member Search",
    description: "Autocomplete with grouped team members, avatars, status dots, and spring-animated list items",
    type: "registry:component",
    registryDependencies: ["avatar", "label"],
    dependencies: ["class-variance-authority", "lucide-react", "motion"],
    files: [
      {
        path: "src/components/ui/autocomplete.tsx",
        type: "registry:component",
        target: "components/ui/autocomplete.tsx",
      },
      {
        path: "src/components/shadcn-space/autocomplete/autocomplete-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/autocomplete/autocomplete-04.tsx",
      },
    ],
    category: categories["autocomplete"],
  },
  {
    name: "autocomplete-05",
    title: "Autocomplete-05 - Async Search",
    description: "Autocomplete with debounced async search, loading spinner, error handling, avatars, and spring-animated results",
    type: "registry:component",
    registryDependencies: ["avatar", "label"],
    dependencies: ["class-variance-authority", "lucide-react", "motion"],
    files: [
      {
        path: "src/components/ui/autocomplete.tsx",
        type: "registry:component",
        target: "components/ui/autocomplete.tsx",
      },
      {
        path: "src/components/shadcn-space/autocomplete/autocomplete-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/autocomplete/autocomplete-05.tsx",
      },
    ],
    category: categories["autocomplete"],
  },
  {
    name: "autocomplete-06",
    title: "Autocomplete-06 - With Icon",
    description: "Autocomplete for selecting a project type with unique icons, selected icon shown in input, and spring-animated list items",
    type: "registry:component",
    registryDependencies: ["label"],
    dependencies: ["class-variance-authority", "lucide-react", "motion"],
    files: [
      {
        path: "src/components/ui/autocomplete.tsx",
        type: "registry:component",
        target: "components/ui/autocomplete.tsx",
      },
      {
        path: "src/components/shadcn-space/autocomplete/autocomplete-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/autocomplete/autocomplete-06.tsx",
      },
    ],
    category: categories["autocomplete"],
  },
  {
    name: "context-menu-01",
    title: "Context Menu-01 - Animated Actions",
    description: "Animated context menu with colored icon badges, keyboard shortcuts, and a destructive action separator",
    type: "registry:component",
    registryDependencies: ["separator"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/context-menu/context-menu-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/context-menu/context-menu-01.tsx",
      },
    ],
    category: categories["context-menu"],
  },
  {
    name: "context-menu-02",
    title: "Context Menu-02 - Radial Bubble",
    description: "Spring-animated radial bubble menu that fans colored icon buttons in a circle from a central trigger",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/context-menu/context-menu-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/context-menu/context-menu-02.tsx",
      },
    ],
    category: categories["context-menu"],
  },
  {
    name: "context-menu-03",
    title: "Context Menu 03 - File Manager",
    description:
      "File cards with a right click menu for open, rename, star, a share submenu, duplicate, download, and move to trash, with keyboard shortcut hints.",
    type: "registry:component",
    registryDependencies: ["context-menu"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/context-menu/context-menu-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/context-menu/context-menu-03.tsx",
      },
    ],
    category: categories["context-menu"],
    isNew: true,
  },
  {
    name: "context-menu-04",
    title: "Context Menu 04 - View Options",
    description:
      "Editor preview with a right click menu of checkbox items for line numbers, wrap, and highlight, and radio groups for zoom and theme.",
    type: "registry:component",
    registryDependencies: ["context-menu"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/context-menu/context-menu-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/context-menu/context-menu-04.tsx",
      },
    ],
    category: categories["context-menu"],
    isNew: true,
  },
  {
    name: "context-menu-05",
    title: "Context Menu 05 - Table Row Actions",
    description:
      "Invoice table where each row opens a context menu to open, copy the ID, send a reminder, mark as paid or unpaid, or delete.",
    type: "registry:component",
    registryDependencies: ["context-menu"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/context-menu/context-menu-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/context-menu/context-menu-05.tsx",
      },
    ],
    category: categories["context-menu"],
    isNew: true,
  },
  {
    name: "command-01",
    title: "Command-01 - Shortcut Menu",
    description: "Command component with different size variants",
    type: "registry:component",
    registryDependencies: ["button", "command"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/command/command-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/command/command-01.tsx",
      },
    ],
    category: categories["command"],
  },
  {
    name: "command-02",
    title: "Command-02 - Scrollable",
    description: "Scrollable command component with groups and separators",
    type: "registry:component",
    registryDependencies: ["button", "command"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/command/command-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/command/command-02.tsx",
      },
    ],
    category: categories["command"],
  },
  {
    name: "command-03",
    title: "Command-03 - Palette",
    description: "Palette command component with groups and separators",
    type: "registry:component",
    registryDependencies: ["button", "command"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/command/command-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/command/command-03.tsx",
      },
    ],
    category: categories["command"],
  },
  {
    name: "command-04",
    title: "Command-04 - Team Member Search",
    description: "Command component for searching and inviting team members",
    type: "registry:component",
    registryDependencies: ["button", "command", "avatar"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/command/command-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/command/command-04.tsx",
      },
    ],
    category: categories["command"],
  },
  {
    name: "command-05",
    title: "Command-05 - Developer Actions",
    description: "Command component for developer actions",
    type: "registry:component",
    registryDependencies: ["button", "command"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/command/command-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/command/command-05.tsx",
      },
    ],
    category: categories["command"],
  },
  {
    name: "command-06",
    title: "Command-06 - Search Files",
    description: "Command component for searching files",
    type: "registry:component",
    registryDependencies: ["button", "command", "kbd"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/command/command-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/command/command-06.tsx",
      },
    ],
    category: categories["command"],
  },
  {
    name: "command-07",
    title: "Command-07 - Filter Search",
    description: "Command component for filter search",
    type: "registry:component",
    registryDependencies: ["button", "command", "label", "checkbox", "radio-group"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/command/command-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/command/command-07.tsx",
      },
    ],
    category: categories["command"],
  },
  {
    name: "code-block-01",
    title: "Code Block 01 - Default",
    description: "Syntax-highlighted code block with filename header and copy button",
    type: "registry:component",
    dependencies: ["shiki", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/code-block/code-block-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/code-block/code-block-01.tsx",
      },
      {
        path: "src/components/ui/code-block.tsx",
        type: "registry:ui",
        target: "components/ui/code-block.tsx",
      },
    ],
    category: categories["code-block"],
  },
  {
    name: "code-block-02",
    title: "Code Block 02 - Scrollable",
    description: "Scrollable code block with line numbers and fixed max height",
    type: "registry:component",
    dependencies: ["shiki", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/code-block/code-block-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/code-block/code-block-02.tsx",
      },
      {
        path: "src/components/ui/code-block.tsx",
        type: "registry:ui",
        target: "components/ui/code-block.tsx",
      },
    ],
    category: categories["code-block"],
  },
  {
    name: "code-block-03",
    title: "Code Block 03 - Custom Background",
    description: "Code block with custom background and line numbers",
    type: "registry:component",
    dependencies: ["shiki", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/code-block/code-block-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/code-block/code-block-03.tsx",
      },
      {
        path: "src/components/ui/code-block.tsx",
        type: "registry:ui",
        target: "components/ui/code-block.tsx",
      },
    ],
    category: categories["code-block"],
  },
  {
    name: "code-block-04",
    title: "Code Block 04 - Highlighted Line",
    description: "Code block with line numbers and amber highlighted line",
    type: "registry:component",
    dependencies: ["shiki", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/code-block/code-block-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/code-block/code-block-04.tsx",
      },
      {
        path: "src/components/ui/code-block.tsx",
        type: "registry:ui",
        target: "components/ui/code-block.tsx",
      },
    ],
    category: categories["code-block"],
  },
  {
    name: "code-block-05",
    title: "Code Block 05 - Multi File",
    description: "Code block with switchable file tabs, line numbers, and scrollable content",
    type: "registry:component",
    dependencies: ["shiki", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/code-block/code-block-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/code-block/code-block-05.tsx",
      },
      {
        path: "src/components/ui/code-block.tsx",
        type: "registry:ui",
        target: "components/ui/code-block.tsx",
      },
    ],
    category: categories["code-block"],
  },
  {
    name: "code-block-06",
    title: "Code Block 06 - Language Tabs",
    description: "Code block with language selector tabs (JavaScript, Python, React) and scrollable content",
    type: "registry:component",
    dependencies: ["shiki", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/code-block/code-block-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/code-block/code-block-06.tsx",
      },
      {
        path: "src/components/ui/code-block.tsx",
        type: "registry:ui",
        target: "components/ui/code-block.tsx",
      },
    ],
    category: categories["code-block"],
  },
  {
    name: "code-block-07",
    title: "Code Block 07 - Install Command",
    description: "Package manager install command tabs (pnpm, npm, yarn, bun) with copy button",
    type: "registry:component",
    dependencies: ["shiki", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/code-block/code-block-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/code-block/code-block-07.tsx",
      },
      {
        path: "src/components/ui/code-block.tsx",
        type: "registry:ui",
        target: "components/ui/code-block.tsx",
      },
    ],
    category: categories["code-block"],
  },
  {
    name: "kbd-01",
    title: "KBD 01 - KBD in Button",
    description: "Buttons with inline keyboard shortcut hints with Mac/Windows platform switch",
    type: "registry:component",
    registryDependencies: ["kbd", "button", "switch"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/kbd/kbd-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/kbd/kbd-01.tsx",
      },
    ],
    category: categories["kbd"],
  },
  {
    name: "kbd-02",
    title: "KBD 02 - KBD Group",
    description: "KbdGroup showcasing grouped multi-key shortcut combinations with Mac/Windows platform switch",
    type: "registry:component",
    registryDependencies: ["kbd", "switch"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/kbd/kbd-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/kbd/kbd-02.tsx",
      },
    ],
    category: categories["kbd"],
  },
  {
    name: "kbd-03",
    title: "KBD 03 - KBD in Tooltip",
    description: "ButtonGroup with KBD shortcut hints shown inside tooltips on hover, with Mac/Windows platform switch",
    type: "registry:component",
    registryDependencies: ["kbd", "button", "button-group", "tooltip", "switch"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/kbd/kbd-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/kbd/kbd-03.tsx",
      },
    ],
    category: categories["kbd"],
  },
  {
    name: "kbd-04",
    title: "KBD 04 - KBD in Search Input",
    description: "Search input with KBD shortcut in the input group addon, with Mac/Windows platform switch",
    type: "registry:component",
    registryDependencies: ["kbd", "input-group", "switch"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/kbd/kbd-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/kbd/kbd-04.tsx",
      },
    ],
    category: categories["kbd"],
  },
  {
    name: "kbd-05",
    title: "KBD 05 - KBD Generator",
    description: "Interactive keyboard shortcut generator — pick modifiers, enter a key, preview and copy JSX code",
    type: "registry:component",
    registryDependencies: ["kbd", "button", "input", "switch"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/kbd/kbd-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/kbd/kbd-05.tsx",
      },
    ],
    category: categories["kbd"],
  },
  {
    name: "label-01",
    title: "Label 01 - With Checkbox",
    description: "Label component with checkbox",
    type: "registry:component",
    registryDependencies: ["checkbox", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/label/label-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/label/label-01.tsx",
      },
    ],
    category: categories["label"],
  },
  {
    name: "label-02",
    title: "Label 02 - With Input",
    description: "Label component with input",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/label/label-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/label/label-02.tsx",
      },
    ],
    category: categories["label"],
  },
  {
    name: "label-03",
    title: "Label 03 - With Badge",
    description: "Label component with badge",
    type: "registry:component",
    registryDependencies: ["badge", "input", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/label/label-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/label/label-03.tsx",
      },
    ],
    category: categories["label"],
  },
  {
    name: "label-04",
    title: "Label 04 - With Textarea",
    description: "Label component with textarea",
    type: "registry:component",
    registryDependencies: ["textarea", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/label/label-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/label/label-04.tsx",
      },
    ],
    category: categories["label"],
  },
  {
    name: "label-05",
    title: "Label 05 - With Switch",
    description: "Label component with switch",
    type: "registry:component",
    registryDependencies: ["switch", "label"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/label/label-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/label/label-05.tsx",
      },
    ],
    category: categories["label"],
  },
  {
    name: "label-06",
    title: "Label 06 - Floating Label",
    description: "Floating label that transitions from inside the input to the top on focus or fill",
    type: "registry:component",
    registryDependencies: ["input", "label"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/label/label-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/label/label-06.tsx",
      },
    ],
    category: categories["label"],
  },
  {
    name: "separator-01",
    title: "Separator 01 - Default",
    description: "Basic horizontal separator dividing content sections",
    type: "registry:component",
    registryDependencies: ["separator"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-01.tsx",
      },
    ],
    category: categories["separator"],
  },
  {
    name: "separator-02",
    title: "Separator 02 - Vertical",
    description: "Vertical separators between stat columns with label and value",
    type: "registry:component",
    registryDependencies: ["separator"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-02.tsx",
      },
    ],
    category: categories["separator"],
  },
  {
    name: "separator-03",
    title: "Separator 03 - Horizontal Label Placement",
    description: "Horizontal separators with inline start, center, and end text labels",
    type: "registry:component",
    registryDependencies: ["separator"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-03.tsx",
      },
    ],
    category: categories["separator"],
  },
  {
    name: "separator-04",
    title: "Separator 04 - Vertical Label Placement",
    description: "Vertical separators with top, center, and bottom text labels",
    type: "registry:component",
    registryDependencies: ["separator"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-04.tsx",
      },
    ],
    category: categories["separator"],
  },
  {
    name: "separator-05",
    title: "Separator 05 - Dashed",
    description: "Dashed horizontal separator",
    type: "registry:component",
    registryDependencies: ["separator"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-05.tsx",
      },
    ],
    category: categories["separator"],
  },
  {
    name: "separator-06",
    title: "Separator 06 - Gradient Faded",
    description: "Gradient faded horizontal separator that fades from transparent to border color",
    type: "registry:component",
    registryDependencies: ["separator"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-06.tsx",
      },
    ],
    category: categories["separator"],
  },
  {
    name: "separator-07",
    title: "Separator 07 - With Badge",
    description: "Horizontal separator with centered badge",
    type: "registry:component",
    registryDependencies: ["badge", "separator"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-07.tsx",
      },
    ],
    category: categories["separator"],
  },
  {
    name: "separator-08",
    title: "Separator 08 - With Icon",
    description: "Horizontal separator with centered icon",
    type: "registry:component",
    registryDependencies: ["separator"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-08.tsx",
      },
    ],
    category: categories["separator"],
  },
  {
    name: "sheet-01",
    title: "Sheet 01 - Different Directions",
    description: "Drawer with different directions - top, right, bottom, left",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["sheet", "button", "input", "label"],
    files: [
      {
        path: "src/components/shadcn-space/sheet/sheet-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sheet/sheet-01.tsx",
      },
    ],
    category: categories["sheet"],
  },
  {
    name: "sheet-02",
    title: "Sheet 02 - Scrollable Content",
    description: "Drawer with scrollable content",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["sheet", "button", "scroll-area"],
    files: [
      {
        path: "src/components/shadcn-space/sheet/sheet-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sheet/sheet-02.tsx",
      },
    ],
    category: categories["sheet"],
  },
  {
    name: "sheet-03",
    title: "Sheet 03 - Shopping Cart",
    description:
      "Drawer with products list, quantity controls, and sticky footer with total and checkout button",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "sheet",
      "button",
      "button-group",
      "badge",
      "separator",
    ],
    files: [
      {
        path: "src/components/shadcn-space/sheet/sheet-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sheet/sheet-03.tsx",
      },
    ],
    category: categories["sheet"],
  },
  {
    name: "sheet-04",
    title: "Sheet 04 - Filter Panel",
    description:
      "Drawer with products list, quantity controls, and sticky footer with total and checkout button",
    type: "registry:component",
    registryDependencies: [
      "sheet",
      "button",
      "checkbox",
      "slider",
      "label",
      "badge",
      "separator",
    ],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/sheet/sheet-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sheet/sheet-04.tsx",
      },
    ],
    category: categories["sheet"],
  },
  {
    name: "toggle-01",
    title: "Toggle 01 - Animated Sun/Moon",
    description:
      "An animated toggle button that switches between Sun and Moon icons with smooth physics-based transitions.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/toggle/toggle-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle/toggle-01.tsx",
      },
    ],
    category: categories["toggle"],
    
  },
  {
    name: "toggle-02",
    title: "Toggle 02 - Animated Like Button",
    description:
      "An animated like (heart) button with active scale pop-up animation and particle radial burst effects.",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/toggle/toggle-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle/toggle-02.tsx",
      },
    ],
    category: categories["toggle"],
    
  },
  {
    name: "toggle-03",
    title: "Toggle 03 - Animated Upvote Button",
    description:
      "An animated Product Hunt / Reddit style upvote button with bouncing arrow and sliding digit counter.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/toggle/toggle-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle/toggle-03.tsx",
      },
    ],
    category: categories["toggle"],
    
  },
  {
    name: "toggle-04",
    title: "Toggle 04 - Variants & Sizes",
    description:
      "Default and outline toggles in small, default, and large sizes with pressed, disabled, and text states.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["toggle"],
    files: [
      {
        path: "src/components/shadcn-space/toggle/toggle-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle/toggle-04.tsx",
      },
    ],
    category: categories["toggle"],
    isNew: true,
  },
  {
    name: "toggle-05",
    title: "Toggle 05 - Bookmark",
    description:
      "Save for later toggle with a filled bookmark icon, a spring pop on save, and a Save / Saved label.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["toggle"],
    files: [
      {
        path: "src/components/shadcn-space/toggle/toggle-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle/toggle-05.tsx",
      },
    ],
    category: categories["toggle"],
    isNew: true,
  },
  {
    name: "toggle-06",
    title: "Toggle 06 - Follow Button",
    description:
      "Follow toggle in a profile row that switches to Following, shows Unfollow on hover, and updates the follower count.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["toggle", "avatar"],
    files: [
      {
        path: "src/components/shadcn-space/toggle/toggle-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle/toggle-06.tsx",
      },
    ],
    category: categories["toggle"],
    isNew: true,
  },
  {
    name: "toggle-07",
    title: "Toggle 07 - Call Controls",
    description:
      "Video call control bar with microphone, camera, screen share, and raise hand toggles plus a live status line.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["toggle"],
    files: [
      {
        path: "src/components/shadcn-space/toggle/toggle-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle/toggle-07.tsx",
      },
    ],
    category: categories["toggle"],
    isNew: true,
  },
  {
    name: "toggle-08",
    title: "Toggle 08 - Editor View Options",
    description:
      "Code editor toolbar with word wrap, line numbers, and active line highlight toggles that update the code preview.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["toggle"],
    files: [
      {
        path: "src/components/shadcn-space/toggle/toggle-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle/toggle-08.tsx",
      },
    ],
    category: categories["toggle"],
    isNew: true,
  },
  {
    name: "resizable-01",
    title: "Resizable 01 - Master-Detail Split Pane",
    description:
      "A horizontal resizable layout featuring a searchable order list table on the left and a detailed order inspector panel on the right",
    type: "registry:component",
    registryDependencies: [
      "resizable",
      "button",
      "badge",
      "scroll-area",
      "table",
      "input-group",
    ],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/resizable/resizable-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/resizable/resizable-01.tsx",
      },
    ],
    category: categories["resizable"],
    
  },
  {
    name: "resizable-02",
    title: "Resizable 02 - Horizontal Split",
    description:
      "A simple horizontal resizable layout with a sidebar and content panel.",
    type: "registry:component",
    registryDependencies: ["resizable"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/resizable/resizable-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/resizable/resizable-02.tsx",
      },
    ],
    category: categories["resizable"],
  },
  {
    name: "resizable-03",
    title: "Resizable 03 - Vertical Split",
    description:
      "A simple vertical resizable layout with a header and content panel.",
    type: "registry:component",
    registryDependencies: ["resizable"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/resizable/resizable-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/resizable/resizable-03.tsx",
      },
    ],
    category: categories["resizable"],
  },
  {
    name: "resizable-04",
    title: "Resizable 04 - Nested Panels",
    description:
      "A nested resizable layout combining horizontal and vertical panel groups for a header, sidebar, and content area.",
    type: "registry:component",
    registryDependencies: ["resizable"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/resizable/resizable-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/resizable/resizable-04.tsx",
      },
    ],
    category: categories["resizable"],
  },
  {
    name: "item-01",
    title: "Item 01 - Team Members List",
    description:
      "A team members list built with the Item primitive, showing avatar, name, email, role badge, and a dropdown menu with change role, view profile, and revoke access actions",
    type: "registry:component",
    registryDependencies: [
      "item",
      "button",
      "badge",
      "avatar",
      "dropdown-menu",
    ],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/item/item-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/item/item-01.tsx",
      },
    ],
    category: categories["item"],
    
  },
  {
    name: "item-02",
    title: "Item 02 - Model Grid Cards",
    description:
      "A grid of model cards built with the Item primitive, showing a gradient preview thumbnail, name, and description per option",
    type: "registry:component",
    registryDependencies: ["item"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/item/item-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/item/item-02.tsx",
      },
    ],
    category: categories["item"],
    
  },
  {
    name: "field-01",
    title: "Field 01 - Sign In Form",
    description:
      "A sign in form built with the Field primitive, featuring an email field with inline validation, a password field with a forgot-password link, and social sign in buttons",
    type: "registry:component",
    registryDependencies: ["field", "button", "input"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/field/field-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/field/field-01.tsx",
      },
    ],
    category: categories["field"],
    
  },
  {
    name: "field-02",
    title: "Field 02 - Notification Settings",
    description:
      "A notification preferences list built with the Field primitive, pairing horizontal fields with switches and separators for each toggleable option",
    type: "registry:component",
    registryDependencies: ["field", "switch"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/field/field-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/field/field-02.tsx",
      },
    ],
    category: categories["field"],
    
  },
  {
    name: "field-03",
    title: "Field 03 - Choose a Plan",
    description:
      "A plan selection layout built with the Field primitive, wrapping a radio group in field labels to create selectable, highlighted pricing cards",
    type: "registry:component",
    registryDependencies: ["field", "radio-group", "badge"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/field/field-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/field/field-03.tsx",
      },
    ],
    category: categories["field"],
    
  },
  {
    name: "field-04",
    title: "Field 04 - Shipping Address",
    description:
      "A shipping address fieldset built with the Field primitive, combining responsive field orientation, inputs, a select, and a checkbox confirmation field",
    type: "registry:component",
    registryDependencies: ["field", "input", "select", "checkbox"],
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/field/field-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/field/field-04.tsx",
      },
    ],
    category: categories["field"],
    
  },
  {
    name: "stepper-01",
    title: "Stepper 01 - Custom Square Badges",
    description:
      "Responsive stepper component with customizable indicators, checkmarks for completed steps, active and pending states, and content transitions",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/stepper/stepper-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/stepper/stepper-01.tsx",
      },
    ],
    category: categories["stepper"],
    
  },
  {
    name: "stepper-02",
    title: "Stepper 02 - Multi-Step Wizards",
    description:
      "Multi-step configuration stepper wizard with distinct tabs for user details, workspace set up, and network options.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "button",
      "tabs",
      "card",
      "separator",
      "input",
      "textarea",
    ],
    files: [
      {
        path: "src/components/shadcn-space/stepper/stepper-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/stepper/stepper-02.tsx",
      },
    ],
    category: categories["stepper"],
    
  },
  {
    name: "stepper-03",
    title: "Stepper 03 - Animated Progress Indicators",
    description:
      "Stepper with spring-based progress line, traveling dot, pulsing active badge, icon to checkmark morphing, and reduced-motion support for guided multi-step workflows.",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button", "separator"],
    files: [
      {
        path: "src/components/shadcn-space/stepper/stepper-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/stepper/stepper-03.tsx",
      },
    ],
    category: categories["stepper"],
  },
  {
    name: "stepper-04",
    title: "Stepper 04 - Segmented Progress Pill",
    description:
      "Minimal segmented stepper with a spring-animated progress pill sliding across rounded segments, clickable step labels, and gentle content transitions.",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["button", "separator"],
    files: [
      {
        path: "src/components/shadcn-space/stepper/stepper-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/stepper/stepper-04.tsx",
      },
    ],
    category: categories["stepper"],

  },
  {
    name: "stepper-05",
    title: "Stepper 05 - Checkout with Validation",
    description:
      "Checkout stepper for shipping, payment, and review with per-step validation, error indicators, card formatting, and an order placed screen.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/stepper/stepper-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/stepper/stepper-05.tsx",
      },
    ],
    category: categories["stepper"],
    isNew: true,
  },
  {
    name: "stepper-06",
    title: "Stepper 06 - Compact Mobile Onboarding",
    description:
      "Compact segmented progress stepper for mobile onboarding questions with a step counter, back button, skip, and a completion screen.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "label"],
    files: [
      {
        path: "src/components/shadcn-space/stepper/stepper-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/stepper/stepper-06.tsx",
      },
    ],
    category: categories["stepper"],
    isNew: true,
  },
  {
    name: "stepper-07",
    title: "Stepper 07 - Optional & Skipped Steps",
    description:
      "Workspace setup stepper with required and optional steps, a skipped state, and a summary that links back to skipped steps.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/stepper/stepper-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/stepper/stepper-07.tsx",
      },
    ],
    category: categories["stepper"],
    isNew: true,
  },
  {
    name: "input-group-01",
    title: "Input Group 01 - Autosave Typing Indicator",
    description:
      "A premium text input field containing a real-time autosave status indicator (Saving spinner and Saved checkmark) triggered dynamically on user input.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["input-group"],
    files: [
      {
        path: "src/components/shadcn-space/input-group/input-group-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-group/input-group-01.tsx",
      },
    ],
    category: categories["input-group"],
    
  },
  {
    name: "input-group-02",
    title: "Input Group 02 - Email Validation Indicator",
    description:
      "An email input field with an animated leading icon that switches between a mail icon, a verified shield check, and a validation-error shield alert as the user types.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["input-group"],
    files: [
      {
        path: "src/components/shadcn-space/input-group/input-group-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-group/input-group-02.tsx",
      },
    ],
    category: categories["input-group"],
    
  },
  {
    name: "toggle-group-01",
    title: "Toggle Group 01 - Animated Formatting Toolbar",
    description:
      "A premium animated view switcher and styling toolbar utilizing Radix UI Toggle Group and Framer Motion spring sliding highlights.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/toggle-group/toggle-group-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle-group/toggle-group-01.tsx",
      },
    ],
    category: categories["toggle-group"],
    
  },
  {
    name: "toggle-group-02",
    title: "Toggle Group 02 - Animated Social Reactions Widget",
    description:
      "A premium social reactions toolbar (Like, Love, Dislike) using Base UI Toggle Group and Framer Motion spring micro-animations.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/toggle-group/toggle-group-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle-group/toggle-group-02.tsx",
      },
    ],
    category: categories["toggle-group"],
    
  },
  {
    name: "toggle-group-03",
    title: "Toggle Group 03 - Variants & Sizes",
    description:
      "Single and multiple selection toggle groups in default and outline variants, attached and spaced, small and large, and vertical.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/toggle-group/toggle-group-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle-group/toggle-group-03.tsx",
      },
    ],
    category: categories["toggle-group"],
    isNew: true,
  },
  {
    name: "toggle-group-04",
    title: "Toggle Group 04 - View Switcher",
    description:
      "Grid, list, and board view switcher that always keeps one view selected and re-lays out a project list.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/toggle-group/toggle-group-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle-group/toggle-group-04.tsx",
      },
    ],
    category: categories["toggle-group"],
    isNew: true,
  },
  {
    name: "toggle-group-05",
    title: "Toggle Group 05 - Weekday Picker",
    description:
      "Multiple selection weekday picker for recurring schedules with round day toggles, presets, and a readable summary like Every weekday.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/toggle-group/toggle-group-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle-group/toggle-group-05.tsx",
      },
    ],
    category: categories["toggle-group"],
    isNew: true,
  },
  {
    name: "toggle-group-06",
    title: "Toggle Group 06 - Chart Time Range",
    description:
      "Analytics card with a 24h, 7d, 30d, and 90d time range toggle that updates the total, trend, and bar chart.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/toggle-group/toggle-group-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle-group/toggle-group-06.tsx",
      },
    ],
    category: categories["toggle-group"],
    isNew: true,
  },
  {
    name: "toggle-group-07",
    title: "Toggle Group 07 - Product Options",
    description:
      "Product variant picker with color swatch and size toggle groups, sold out sizes, low stock messages, and an add to cart button.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["toggle-group", "button"],
    files: [
      {
        path: "src/components/shadcn-space/toggle-group/toggle-group-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/toggle-group/toggle-group-07.tsx",
      },
    ],
    category: categories["toggle-group"],
    isNew: true,
  },
  {
    name: "drawer-01",
    title: "Drawer 01 - Onboarding Checklist",
    description:
      "Right side drawer with a progress bar and an interactive onboarding checklist",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["drawer", "button", "progress", "checkbox", "label"],
    files: [
      {
        path: "src/components/shadcn-space/drawer/drawer-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/drawer/drawer-01.tsx",
      },
    ],
    category: categories["drawer"],
    
  },
  {
    name: "drawer-02",
    title: "Drawer 02 - Shopping Cart",
    description:
      "Floating right side drawer with a free shipping progress bar, editable cart items, product suggestions, and an order summary",
    type: "registry:component",
    dependencies: ["lucide-react", "canvas-confetti"],
    registryDependencies: [
      "drawer",
      "button",
      "button-group",
      "progress",
      "separator",
      "scroll-area",
    ],
    files: [
      {
        path: "src/components/shadcn-space/drawer/drawer-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/drawer/drawer-02.tsx",
      },
    ],
    category: categories["drawer"],
    
  },
  {
    name: "drawer-03",
    title: "Drawer 03 - Filters Panel",
    description:
      "Left side filter drawer with category checkboxes, a price range slider, an in stock switch, a live result count, and Reset / Show results actions.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["drawer", "button", "input", "label"],
    files: [
      {
        path: "src/components/shadcn-space/drawer/drawer-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/drawer/drawer-03.tsx",
      },
    ],
    category: categories["drawer"],
    isNew: true,
  },
  {
    name: "drawer-04",
    title: "Drawer 04 - Notifications",
    description:
      "Right side notifications drawer with an unread badge, All / Unread tabs, mark as read on click, mark all read, and an empty state.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["drawer", "badge", "button", "checkbox", "label", "separator", "slider", "switch"],
    files: [
      {
        path: "src/components/shadcn-space/drawer/drawer-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/drawer/drawer-04.tsx",
      },
    ],
    category: categories["drawer"],
    isNew: true,
  },
  {
    name: "drawer-05",
    title: "Drawer 05 - Snap Points Order Tracking",
    description:
      "Bottom drawer with peek, half, and full snap points showing delivery ETA, rider contact, a status timeline, and the order summary.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["drawer", "avatar", "button", "tabs"],
    files: [
      {
        path: "src/components/shadcn-space/drawer/drawer-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/drawer/drawer-05.tsx",
      },
    ],
    category: categories["drawer"],
    isNew: true,
  },
  {
    name: "drawer-06",
    title: "Drawer 06 - Mobile Navigation",
    description:
      "Left side mobile menu drawer with workspace header, active link state, a collapsible projects group, and an account footer.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["drawer", "avatar", "button", "progress"],
    files: [
      {
        path: "src/components/shadcn-space/drawer/drawer-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/drawer/drawer-06.tsx",
      },
    ],
    category: categories["drawer"],
    isNew: true,
  },
  {
    name: "rating-01",
    title: "Rating 01 - Star Rating",
    description:
      "A rating component that allows users to rate items on a scale of 1 to 5.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["rating"],
    files: [
      {
        path: "src/components/shadcn-space/rating/rating-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/rating/rating-01.tsx",
      },
    ],
    category: categories["rating"],
    
  },
  {
    name: "rating-02",
    title: "Rating 02 - Emoji Rating",
    description:
      "A emoji-based rating component that allows users to rate items on a scale of 1 to 5.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["rating"],
    files: [
      {
        path: "src/components/shadcn-space/rating/rating-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/rating/rating-02.tsx",
      },
    ],
    category: categories["rating"],
    
  },
  {
    name: "rating-03",
    title: "Rating 03 - NPS Scale Rating",
    description:
      "A 0-10 numeric scale rating component for CSAT/NPS-style feedback surveys.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["select", "button"],
    files: [
      {
        path: "src/components/shadcn-space/rating/rating-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/rating/rating-03.tsx",
      },
    ],
    category: categories["rating"],
    
  },
  {
    name: "sortable-01",
    title: "Sortable 01 - Sortable Asset List",
    description:
      "A drag-and-drop sortable asset list component using @dnd-kit with drag handles, file type icons, status badges, and smooth reordering feedback.",
    type: "registry:component",
    dependencies: ["@dnd-kit/core", "@dnd-kit/sortable", "@dnd-kit/utilities"],
    registryDependencies: ["badge", "item"],
    files: [
      {
        path: "src/components/shadcn-space/sortable/sortable-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sortable/sortable-01.tsx",
      },
    ],
    category: categories["sortable"],
  },
  {
    name: "sortable-02",
    title: "Sortable 02 - Sortable Asset Grid",
    description:
      "A drag-and-drop sortable asset grid component using @dnd-kit with type badges, file sizes, and smooth reordering feedback across a responsive card layout.",
    type: "registry:component",
    dependencies: ["@dnd-kit/core", "@dnd-kit/sortable", "@dnd-kit/utilities"],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/sortable/sortable-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sortable/sortable-02.tsx",
      },
    ],
    category: categories["sortable"],
  },
  {
    name: "sortable-03",
    title: "Sortable 03 - Sortable Grouped List",
    description:
      "A nested drag-and-drop sortable component using @dnd-kit for reordering option groups and the items within each group, with drag handles on both group and item rows.",
    type: "registry:component",
    dependencies: ["@dnd-kit/core", "@dnd-kit/sortable", "@dnd-kit/utilities"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/sortable/sortable-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sortable/sortable-03.tsx",
      },
    ],
    category: categories["sortable"],
  },
  {
    name: "sortable-04",
    title: "Sortable 04 - Sortable Media Library Grid",
    description:
      "A drag-and-drop sortable media library component using @dnd-kit for reordering image assets by display priority within a responsive card grid.",
    type: "registry:component",
    dependencies: ["@dnd-kit/core", "@dnd-kit/sortable", "@dnd-kit/utilities"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/sortable/sortable-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sortable/sortable-04.tsx",
      },
    ],
    category: categories["sortable"],
  },
  {
    name: "sortable-05",
    title: "Sortable 05 - Sortable Numbered Checklist",
    description:
      "A drag-and-drop sortable numbered checklist component using @dnd-kit with pill-shaped rows, a drag handle, and auto-updating step numbers as items are reordered.",
    type: "registry:component",
    dependencies: ["@dnd-kit/core", "@dnd-kit/sortable", "@dnd-kit/utilities"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/sortable/sortable-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sortable/sortable-05.tsx",
      },
    ],
    category: categories["sortable"],
  },
  {
    name: "sortable-06",
    title: "Sortable 06 - Sortable Music Queue",
    description:
      "A drag-and-drop sortable music queue component using @dnd-kit with track artwork, artist and album details, a now playing badge, play count, and duration.",
    type: "registry:component",
    dependencies: ["@dnd-kit/core", "@dnd-kit/sortable", "@dnd-kit/utilities"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/sortable/sortable-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/sortable/sortable-06.tsx",
      },
    ],
    category: categories["sortable"],
  },

  {
    name: "aspect-ratio-01",
    title: "Aspect Ratio 01 - Default",
    description: "A simple image constrained to a 16:9 aspect ratio.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["aspect-ratio"],
    files: [
      {
        path: "src/components/shadcn-space/aspect-ratio/aspect-ratio-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/aspect-ratio/aspect-ratio-01.tsx",
      },
    ],
    category: categories["aspect-ratio"],

  },
  {
    name: "aspect-ratio-02",
    title: "Aspect Ratio 02 - Square Grid",
    description:
      "A responsive photo gallery grid using square aspect ratio tiles with a hover zoom effect.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["aspect-ratio"],
    files: [
      {
        path: "src/components/shadcn-space/aspect-ratio/aspect-ratio-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/aspect-ratio/aspect-ratio-02.tsx",
      },
    ],
    category: categories["aspect-ratio"],

  },
  {
    name: "aspect-ratio-03",
    title: "Aspect Ratio 03 - Caption Overlay",
    description:
      "A portrait aspect ratio card with a gradient overlay and caption text.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["aspect-ratio"],
    files: [
      {
        path: "src/components/shadcn-space/aspect-ratio/aspect-ratio-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/aspect-ratio/aspect-ratio-03.tsx",
      },
    ],
    category: categories["aspect-ratio"],

  },
  {
    name: "aspect-ratio-04",
    title: "Aspect Ratio 04 - Video Thumbnail",
    description:
      "A 16:9 video thumbnail with a play button overlay and duration badge.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["aspect-ratio"],
    files: [
      {
        path: "src/components/shadcn-space/aspect-ratio/aspect-ratio-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/aspect-ratio/aspect-ratio-04.tsx",
      },
    ],
    category: categories["aspect-ratio"],

  },
  {
    name: "aspect-ratio-05",
    title: "Aspect Ratio 05 - Ratio Switcher",
    description:
      "An interactive demo that lets you switch an image between common aspect ratios like 1:1, 4:3, 16:9, and 21:9.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["aspect-ratio", "button"],
    files: [
      {
        path: "src/components/shadcn-space/aspect-ratio/aspect-ratio-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/aspect-ratio/aspect-ratio-05.tsx",
      },
    ],
    category: categories["aspect-ratio"],

  },
  {
    name: "aspect-ratio-06",
    title: "Aspect Ratio 06 - Product Card",
    description:
      "A product card using a 4:5 aspect ratio image with a discount badge and pricing details.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["aspect-ratio", "badge"],
    files: [
      {
        path: "src/components/shadcn-space/aspect-ratio/aspect-ratio-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/aspect-ratio/aspect-ratio-06.tsx",
      },
    ],
    category: categories["aspect-ratio"],

  },
  {
    name: "questionnaire-01",
    title: "Questionnaire 01 - Topic-Based Assessment",
    description:
      "An interactive physics concept assessment component with topic-based accordion sections and multi-step questionnaire questions.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["accordion", "button", "badge", "card", "separator","questionnaire"],
    files: [
      {
        path: "src/components/shadcn-space/questionnaire/questionnaire-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/questionnaire/questionnaire-01.tsx",
      },
    ],
    category: categories["questionnaire"],

  },
  {
    name: "time-picker-01",
    title: "Time Picker 01 - Scroll Columns",
    description:
      "Popover time picker with scrollable hour, minute, and AM or PM columns",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "label", "popover", "scroll-area"],
    files: [
      {
        path: "src/components/shadcn-space/time-picker/time-picker-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/time-picker/time-picker-01.tsx",
      },
    ],
    category: categories["time-picker"],
  },
  {
    name: "time-picker-02",
    title: "Time Picker 02 - Booking Slots",
    description:
      "Grid of bookable time slots where taken slots are disabled and the chosen slot is confirmed below",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/time-picker/time-picker-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/time-picker/time-picker-02.tsx",
      },
    ],
    category: categories["time-picker"],
  },
  {
    name: "time-picker-03",
    title: "Time Picker 03 - Ring Track",
    description:
      "Circular ring time picker where an arc fills as you drag the knob, with the time and AM or PM toggle in the center and keyboard slider support",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button", "toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/time-picker/time-picker-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/time-picker/time-picker-03.tsx",
      },
    ],
    category: categories["time-picker"],
  },
  {
    name: "time-picker-04",
    title: "Time Picker 04 - Time Range",
    description:
      "Start and end time selects with a live duration badge and validation when the end is before the start",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "field", "select"],
    files: [
      {
        path: "src/components/shadcn-space/time-picker/time-picker-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/time-picker/time-picker-04.tsx",
      },
    ],
    category: categories["time-picker"],
  },
  {
    name: "time-picker-05",
    title: "Time Picker 05 - Stepper",
    description:
      "Hour and minute steppers with up and down buttons, arrow key support, 15 minute steps, and an AM or PM toggle",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/time-picker/time-picker-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/time-picker/time-picker-05.tsx",
      },
    ],
    category: categories["time-picker"],
  },
  {
    name: "time-picker-06",
    title: "Time Picker 06 - Across Time Zones",
    description:
      "Meeting time picker that converts the chosen time across cities with day and night icons and next day badges",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "field", "select"],
    files: [
      {
        path: "src/components/shadcn-space/time-picker/time-picker-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/time-picker/time-picker-06.tsx",
      },
    ],
    category: categories["time-picker"],
  },
  {
    name: "time-picker-07",
    title: "Time Picker 07 - Analog Clock Popover",
    description:
      "Form field button that opens a draggable ring track time picker in a popover, with cancel and set actions",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "label", "popover", "toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/time-picker/time-picker-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/time-picker/time-picker-07.tsx",
      },
    ],
    category: categories["time-picker"],
  },
  {
    name: "time-picker-08",
    title: "Time Picker 08 - Analog Clock Dialog",
    description:
      "Alarm card that opens a draggable ring track time picker in a modal dialog, ideal for mobile time selection",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "dialog", "toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/time-picker/time-picker-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/time-picker/time-picker-08.tsx",
      },
    ],
    category: categories["time-picker"],
  },
  {
    name: "animated-beam-01",
    title: "Animated Beam 01 - Hub and Spoke",
    description:
      "Hub with the Shadcn Space logo linked to surrounding tool nodes by curved paths carrying travelling light beams",
    type: "registry:component",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-01.tsx",
      },
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-01.css",
        type: "registry:style",
        target: "components/shadcn-space/animated-beam/animated-beam-01.css",
      },
    ],
    category: categories["animated-beam"],
  },
  {
    name: "animated-beam-02",
    title: "Animated Beam 02 - Pipeline",
    description:
      "Left to right pipeline connecting Figma, Claude, and output nodes with animated light beams",
    type: "registry:component",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-02.tsx",
      },
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-02.css",
        type: "registry:style",
        target: "components/shadcn-space/animated-beam/animated-beam-02.css",
      },
    ],
    category: categories["animated-beam"],
  },
  {
    name: "animated-beam-03",
    title: "Animated Beam 03 - Radial Hub",
    description:
      "Central ShadcnSpace node connected to surrounding nodes with animated light beams",
    type: "registry:component",
    dependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-03.tsx",
      },
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-03.css",
        type: "registry:style",
        target: "components/shadcn-space/animated-beam/animated-beam-03.css",
      },
    ],
    category: categories["animated-beam"],
  },
  {
    name: "animated-beam-04",
    title: "Animated Beam 04 - App Flow",
    description:
      "App window node linked to Claude with an animated light beam",
    type: "registry:component",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-04.tsx",
      },
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-04.css",
        type: "registry:style",
        target: "components/shadcn-space/animated-beam/animated-beam-04.css",
      },
    ],
    category: categories["animated-beam"],
  },
  {
    name: "button-36",
    title: "Button 36 - Share",
    description:
      "Share button where five channel bubbles fan out on an arc, the picked one hops back home, then the button takes its color and bursts with confetti dots",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-36.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-36.tsx",
      },
    ],
    category: categories["button"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "button-37",
    title: "Button 37 - Attach Button",
    description:
      "Attach pill that stretches open to reveal Photo, File and Camera, then uploads in place with a sky progress line and counting percent, fills with a rising sky liquid wave and a drawn check, and shrinks back with a count badge",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-37.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-37.tsx",
      },
    ],
    category: categories["button"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "button-38",
    title: "Button 38 - Reading List Ribbon",
    description:
      "Add to reading list button where an orange ribbon drops from the top edge and hangs over the button with a little swing, the icon flips to a check and the label rolls to saved",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-38.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-38.tsx",
      },
    ],
    category: categories["button"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "button-39",
    title: "Button 39 - Parachute Download",
    description:
      "Download button where the ring opens into a progress bar and the arrow parachutes down onto it, with cancel and a drawn check on completion",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-39.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-39.tsx",
      },
    ],
    category: categories["button"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "button-40",
    title: "Button 40 - Pay Button",
    description:
      "Pay button that closes into a Face ID scan while the payment runs, then springs open with a green paid or red declined result",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-40.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-40.tsx",
      },
    ],
    category: categories["button"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "button-41",
    title: "Button 41 - Add to Cart",
    description:
      "Chunky push-style add to cart button that presses down on click, hops the cart icon, flips to Added and bumps a count badge",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-41.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-41.tsx",
      },
    ],
    category: categories["button"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "rating-04",
    title: "Rating 04 - Review Summary",
    description:
      "A review summary card with average score, star breakdown bars, and an inline write-a-review star picker that updates the totals.",
    type: "registry:component",
    dependencies: ["@base-ui/react", "lucide-react"],
    registryDependencies: ["card", "progress", "button"],
    files: [
      {
        path: "src/components/shadcn-space/rating/rating-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/rating/rating-04.tsx",
      },
    ],
    category: categories["rating"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "slider-11",
    title: "Slider 11 - Spice Level",
    description:
      "Spice level slider with a heat gradient track, a colored knob that pulses on every step, a level pill with a counting heat number and heat marks under each step",
    type: "registry:component",
    registryDependencies: ["card"],
    dependencies: ["motion", "@base-ui/react"],
    files: [
      {
        path: "src/components/shadcn-space/slider/slider-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/slider/slider-11.tsx",
      },
    ],
    category: categories["slider"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "switch-14",
    title: "Switch 14 - Bedside Lamp",
    description:
      "Sleepy bedside lamp switch: pull the cord or flip the switch and the lamp hops up, opens its eyes and glows warm, then slumps back to sleep when turned off",
    type: "registry:component",
    registryDependencies: ["switch", "label", "card"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/switch/switch-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/switch/switch-14.tsx",
      },
    ],
    category: categories["switch"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "autocomplete-07",
    title: "Autocomplete 07 - Ghost Completion",
    description:
      "A large search field that shows the rest of the top suggestion as faint ghost text. Press Tab or the right arrow to accept it. Results are ranked by popularity with the matched prefix in bold, and a highlight slides between rows as you move through them.",
    type: "registry:component",
    registryDependencies: ["input"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/autocomplete/autocomplete-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/autocomplete/autocomplete-07.tsx",
      },
    ],
    category: categories["autocomplete"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "button-42",
    title: "Button 42 - Copy Stream",
    description:
      "Copy button that streams the text out word by word along a curve into the button, dims the original text, then flips to a check and brings the words back",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-42.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-42.tsx",
      },
    ],
    category: categories["button"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "button-43",
    title: "Button 43 - Hold to Shred",
    description:
      "A file row with a small hold to delete button. While held, the file feeds right to left through a slot and breaks into torn pieces that spin and fly away, then it shows Deleted and the file reassembles. Letting go early pulls it back.",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-43.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-43.tsx",
      },
    ],
    category: categories["button"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "card-21",
    title: "Card 21 - Folded Brochure",
    description:
      "A paper brochure folded to its cover; hovering unfolds it in 3D leaf by leaf, and the cursor works the fold, so moving down opens it and moving back up closes it",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: ["card"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-21.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-21.tsx",
      },
    ],
    category: categories["card"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "card-22",
    title: "Card 22 - Photo Printer",
    description:
      "Printer card that slides a photo out of its slot and develops it from a hazy black and white print to full colour, then ejects it when you print the next one",
    type: "registry:component",
    dependencies: ["motion", "lucide-react"],
    registryDependencies: ["card"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-22.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-22.tsx",
      },
    ],
    category: categories["card"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "carousel-05",
    title: "Carousel 05 - Pinned Photos",
    description:
      "A stack of captioned photo prints pinned to a wall. Next pulls the top pin and slides that card off to the left, revealing the card behind it, which is already in place. Previous brings the last card back in from the left. Drag the top card with the cursor or a finger to change it, or use the arrow buttons, counter and keyboard. No background.",
    type: "registry:component",
    registryDependencies: ["button"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/carousel/carousel-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/carousel/carousel-05.tsx",
      },
    ],
    category: categories["carousel"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "checkbox-13",
    title: "Checkbox 13 - Role Permissions Matrix",
    description:
      "Permission table where each tick updates the row access level, with an animated success screen after saving that lists what changed and offers undo.",
    type: "registry:component",
    registryDependencies: ["checkbox", "button", "table", "badge", "spinner"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-13.tsx",
      },
    ],
    category: categories["checkbox"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "checkbox-14",
    title: "Checkbox 14 - Cinema Seat Picker",
    description:
      "Seat map built from checkboxes with booked seats, a four seat limit, a live total, and an animated ticket after booking.",
    type: "registry:component",
    registryDependencies: ["checkbox", "button"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-14.tsx",
      },
    ],
    category: categories["checkbox"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "checkbox-15",
    title: "Checkbox 15 - Export Builder",
    description:
      "Column picker with a live animated table preview and CSV export of only the ticked columns.",
    type: "registry:component",
    registryDependencies: ["checkbox", "button", "card", "table"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-15.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-15.tsx",
      },
    ],
    category: categories["checkbox"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "date-picker-07",
    title: "Date Picker 07 - Schedule Post",
    description:
      "Write a post, pick a date and time to publish it, and see an animated preview of when it will go out.",
    type: "registry:component",
    registryDependencies: ["button", "calendar", "card", "input", "popover", "textarea"],
    dependencies: ["lucide-react", "date-fns", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/date-picker/date-picker-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/date-picker/date-picker-07.tsx",
      },
    ],
    category: categories["date-picker"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "date-picker-08",
    title: "Date Picker 08 - Meeting Agenda",
    description:
      "Calendar with dots on days that have meetings. Click a day to see its agenda and add a meeting with a time.",
    type: "registry:component",
    registryDependencies: ["button", "calendar", "card", "input-group"],
    dependencies: ["lucide-react", "date-fns", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/date-picker/date-picker-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/date-picker/date-picker-08.tsx",
      },
    ],
    category: categories["date-picker"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "date-picker-09",
    title: "Date Picker 09 - Repeat Schedule",
    description:
      "Set a start date and a daily, weekly or monthly repeat, with a live list of the next dates.",
    type: "registry:component",
    registryDependencies: ["button", "calendar", "card", "popover"],
    dependencies: ["lucide-react", "date-fns", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/date-picker/date-picker-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/date-picker/date-picker-09.tsx",
      },
    ],
    category: categories["date-picker"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "file-upload-02",
    title: "File Upload 02 - Progress List",
    description: "Dropzone with a file list showing per file progress bars, upload status, and remove buttons",
    type: "registry:component",
    registryDependencies: ["button", "progress"],
    dependencies: ["react-dropzone", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/file-upload/file-upload-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/file-upload/file-upload-02.tsx",
      },
    ],
    category: categories["file-upload"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "file-upload-03",
    title: "File Upload 03 - Image Gallery",
    description: "Image gallery uploader with a thumbnail grid, cover badge, hover remove buttons, and an add photo tile",
    type: "registry:component",
    registryDependencies: ["badge"],
    dependencies: ["react-dropzone", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/file-upload/file-upload-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/file-upload/file-upload-03.tsx",
      },
    ],
    category: categories["file-upload"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "file-upload-04",
    title: "File Upload 04 - Avatar",
    description: "Avatar uploader with a camera overlay, drag and drop onto the avatar, and upload and remove actions",
    type: "registry:component",
    registryDependencies: ["avatar", "button"],
    dependencies: ["react-dropzone", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/file-upload/file-upload-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/file-upload/file-upload-04.tsx",
      },
    ],
    category: categories["file-upload"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "file-upload-05",
    title: "File Upload 05 - Compact Input",
    description: "Compact file input row with a browse button, drag and drop support, and a selected file chip",
    type: "registry:component",
    registryDependencies: ["button"],
    dependencies: ["react-dropzone", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/file-upload/file-upload-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/file-upload/file-upload-05.tsx",
      },
    ],
    category: categories["file-upload"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "file-upload-06",
    title: "File Upload 06 - Cover Image",
    description: "Wide cover image uploader with hover change and remove actions and a dashed empty state",
    type: "registry:component",
    registryDependencies: ["button"],
    dependencies: ["react-dropzone", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/file-upload/file-upload-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/file-upload/file-upload-06.tsx",
      },
    ],
    category: categories["file-upload"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "file-upload-07",
    title: "File Upload 07 - With Validation",
    description: "Dropzone that validates file type and size, highlights rejected drags, and lists accepted files and errors",
    type: "registry:component",
    registryDependencies: ["button"],
    dependencies: ["react-dropzone", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/file-upload/file-upload-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/file-upload/file-upload-07.tsx",
      },
    ],
    category: categories["file-upload"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "item-03",
    title: "Item 03 - Ticket Tear",
    description:
      "Ticket rows with a perforated stub you pull off: the stub peels from the top, a jagged torn edge appears on both pieces, and past the halfway point it tears away and a Redeemed stamp lands",
    type: "registry:component",
    registryDependencies: ["item", "button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/item/item-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/item/item-03.tsx",
      },
    ],
    category: categories["item"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "item-04",
    title: "Item 04 - Magnetic Reorder",
    description:
      "Drag to reorder list where the held row leans with your speed, the other rows step back, and the rank numbers roll like an odometer, with Alt and arrow keys as the keyboard route",
    type: "registry:component",
    registryDependencies: ["item"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/item/item-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/item/item-04.tsx",
      },
    ],
    category: categories["item"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "item-05",
    title: "Item 05 - Liquid Meter",
    description:
      "Metric rows filled with a liquid whose edge sloshes when the value changes or the pointer moves across the row, with a counting percent and stepper buttons",
    type: "registry:component",
    registryDependencies: ["item", "button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/item/item-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/item/item-05.tsx",
      },
    ],
    category: categories["item"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "item-06",
    title: "Item 06 - Press to Stamp",
    description:
      "Approval rows where you press and hold a stamp: a ring fills while ink bleeds across the row, then a distressed Approved stamp lands with a thud and can be undone",
    type: "registry:component",
    registryDependencies: ["item", "button"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/item/item-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/item/item-06.tsx",
      },
    ],
    category: categories["item"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "spinning-text-03",
    title: "Spinning Text 03 - Text Globe",
    description:
      "Bands of text wrapped around a 3D globe, each turning at its own pace. Drag to spin it with inertia, hover to slow it down. Depth, perspective and a tilt make flat text read as a sphere.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/spinning-text/spinning-text-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinning-text/spinning-text-03.tsx",
      },
    ],
    category: categories["spinning-text"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "spinning-text-04",
    title: "Spinning Text 04 - Text Vortex",
    description:
      "One continuous line of text that winds into a spiral, shrinking toward the centre as it turns. The spiral keeps turning at a steady pace. Drag it to spin it with inertia, and it keeps turning in the direction you dragged.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/spinning-text/spinning-text-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinning-text/spinning-text-04.tsx",
      },
    ],
    category: categories["spinning-text"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "spinning-text-05",
    title: "Spinning Text 05 - Rolling Word Wheel",
    description:
      "Words set around a vertical 3D drum that keeps rolling upward. The front word is sharp while the others curve away and fade at the top and bottom. Hovering a word rolls it to the centre, stops the wheel and lifts it, and the mouse wheel turns the drum by hand. Reduced motion keeps the wheel still.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/spinning-text/spinning-text-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinning-text/spinning-text-05.tsx",
      },
    ],
    category: categories["spinning-text"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "spinning-text-06",
    title: "Spinning Text 06 - Swipe Smear Word",
    description:
      "A heavy word that swipes away by tearing into thin strips that smear sideways, flatten and vanish, while the next word stretches in from the left. The top strips travel furthest. Reduced motion swaps the words without the smear.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/spinning-text/spinning-text-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/spinning-text/spinning-text-06.tsx",
      },
    ],
    category: categories["spinning-text"],
    isAnimate: true,
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tabs-16",
    title: "Tabs 16 - Arc Ring",
    description:
      "Bottom tab bar with a ring of light that stretches between tabs, changes color per tab, can be dragged along the bar and reveals a big headline letter by letter.",
    type: "registry:component",
    registryDependencies: ["tabs"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-16.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-16.tsx",
      },
    ],
    category: categories["tabs"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tabs-17",
    title: "Tabs 17 - Magnetic Spotlight",
    description:
      "Hovering a tab shows a coloured pill, and the selected pill slides to the tab you pick. Clicking sends a ring rippling from the click point and the content opens as a circle from the same spot.",
    type: "registry:component",
    registryDependencies: ["tabs"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-17.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-17.tsx",
      },
    ],
    category: categories["tabs"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tabs-18",
    title: "Tabs 18 - Floating Bubble",
    description:
      "Tab bar where a colored bubble floats above the active tab, stretches as it travels, lands with a pulse and glows under the bar. Each tab shows its own image.",
    type: "registry:component",
    registryDependencies: ["tabs"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-18.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-18.tsx",
      },
    ],
    category: categories["tabs"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tabs-19",
    title: "Tabs 19 - Icon Pill",
    description:
      "Icon only pill tab bar where a raised pill slides to the active tab. Each tab swaps in its own image card with a caption that rises in.",
    type: "registry:component",
    registryDependencies: ["tabs"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-19.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-19.tsx",
      },
    ],
    category: categories["tabs"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tree-view-01",
    title: "Tree View 01 - Site Map Tree",
    description:
      "A top down site map tree with animated rounded connectors, a lit path through sections and items, and the install command for the chosen item.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/tree-view/tree-view-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tree-view/tree-view-01.tsx",
      },
    ],
    category: categories["tree-view"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tree-view-02",
    title: "Tree View 02 - Task Hierarchy Tree",
    description:
      "A nested task tree with branch connectors, animated progress bars, parent and child checkboxes and assignee avatars.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: ["avatar","button","checkbox","collapsible","progress"],
    files: [
      {
        path: "src/components/shadcn-space/tree-view/tree-view-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tree-view/tree-view-02.tsx",
      },
    ],
    category: categories["tree-view"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tree-view-03",
    title: "Tree View 03 - Workflow Tree",
    description:
      "A connected workflow tree with a conditional branch, a run button and live status indicators on each node.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: ["badge","button","spinner"],
    files: [
      {
        path: "src/components/shadcn-space/tree-view/tree-view-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tree-view/tree-view-03.tsx",
      },
    ],
    category: categories["tree-view"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tree-view-04",
    title: "Tree View 04 - Organization Tree",
    description:
      "An organization tree with employee profile cards, avatars, expandable teams and the reporting line of the chosen person.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: ["avatar","badge","button"],
    files: [
      {
        path: "src/components/shadcn-space/tree-view/tree-view-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tree-view/tree-view-04.tsx",
      },
    ],
    category: categories["tree-view"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tree-view-05",
    title: "Tree View 05 - Mind Map Tree",
    description:
      "A colorful mind map with curved branches and ideas that expand from each topic.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: ["badge","button"],
    files: [
      {
        path: "src/components/shadcn-space/tree-view/tree-view-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tree-view/tree-view-05.tsx",
      },
    ],
    category: categories["tree-view"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "tree-view-06",
    title: "Tree View 06 - File Explorer Tree",
    description:
      "A file explorer tree with search, indent guides, file type icons, change badges, a gliding selection and full arrow key navigation.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: ["badge","button","input-group"],
    files: [
      {
        path: "src/components/shadcn-space/tree-view/tree-view-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tree-view/tree-view-06.tsx",
      },
    ],
    category: categories["tree-view"],
    createdAt: "2026-12-23",
    isNew: true,
  },
  {
    name: "accordion-08",
    title: "Accordion 08 - Onboarding Checklist",
    description:
      "A setup checklist accordion with a progress bar, done states, and a mark as done action that opens the next step.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["accordion","button","progress"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-08.tsx",
      },
    ],
    category: categories["accordion"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "accordion-09",
    title: "Accordion 09 - Searchable FAQ",
    description:
      "An FAQ accordion with a search field that filters questions, highlights matches, and opens every result.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["accordion","input-group"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-09.tsx",
      },
    ],
    category: categories["accordion"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "accordion-10",
    title: "Accordion 10 - Role Permissions",
    description:
      "A permissions accordion with a switch per action and an enabled count badge on each section.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["accordion","badge","switch"],
    files: [
      {
        path: "src/components/shadcn-space/accordion/accordion-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/accordion/accordion-10.tsx",
      },
    ],
    category: categories["accordion"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "animated-beam-05",
    title: "Animated Beam 05 - Fan Out",
    description:
      "Beams leave one cloud source and land on four devices, each tile flashing on arrival.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-05.tsx",
      },
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-05.css",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-05.css",
      },
    ],
    category: categories["animated-beam"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "animated-beam-06",
    title: "Animated Beam 06 - Deploy Pipeline",
    description:
      "A commit, build, test, and deploy pipeline where the pulse moves stage by stage and lights each step.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-06.tsx",
      },
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-06.css",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-06.css",
      },
    ],
    category: categories["animated-beam"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "animated-beam-07",
    title: "Animated Beam 07 - Request and Response",
    description:
      "A client and server pair with a request beam out and a response beam back on curved paths.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-07.tsx",
      },
      {
        path: "src/components/shadcn-space/animated-beam/animated-beam-07.css",
        type: "registry:component",
        target: "components/shadcn-space/animated-beam/animated-beam-07.css",
      },
    ],
    category: categories["animated-beam"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "animated-list-04",
    title: "Animated List 04 - Live Transactions",
    description:
      "A live transaction feed where new payments, costs, and refunds spring in at the top.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-list/animated-list-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-list/animated-list-04.tsx",
      },
    ],
    category: categories["animated-list"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "animated-list-05",
    title: "Animated List 05 - Assistant Chat",
    description:
      "A chat that plays back a conversation with typing dots and spring animated message bubbles.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/animated-list/animated-list-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-list/animated-list-05.tsx",
      },
    ],
    category: categories["animated-list"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "animated-list-06",
    title: "Animated List 06 - Animated Todo",
    description:
      "A todo list with animated add, complete, reorder, and delete transitions.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: ["button","input"],
    files: [
      {
        path: "src/components/shadcn-space/animated-list/animated-list-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animated-list/animated-list-06.tsx",
      },
    ],
    category: categories["animated-list"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "animation-01",
    title: "Animation 01 - Book Page Curl",
    description:
      "A single book with a realistic page-curl: drag the cover with mouse or touch and it peels from the bottom corner along a live fold line, flipping open to reveal the first page.",
    type: "registry:component",
    registryDependencies: [],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/animation/animation-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animation/animation-01.tsx",
      },
    ],
    category: categories["animation"],
    isAnimate: true,
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "apple-dock-01",
    title: "Apple Dock 01 - Tooltips and Open Apps",
    description:
      "A magnifying dock with hover labels and running indicators you toggle by clicking an app.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/apple-dock/apple-dock-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/apple-dock/apple-dock-01.tsx",
      },
    ],
    category: categories["apple-dock"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "apple-dock-02",
    title: "Apple Dock 02 - Vertical Side Dock",
    description:
      "A vertical side dock that magnifies along the Y axis, with side labels and an active page.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/apple-dock/apple-dock-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/apple-dock/apple-dock-02.tsx",
      },
    ],
    category: categories["apple-dock"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "apple-dock-03",
    title: "Apple Dock 03 - Launch Bounce and Badges",
    description:
      "A dock with notification badges, a group divider, and a bounce when you launch an app.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/apple-dock/apple-dock-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/apple-dock/apple-dock-03.tsx",
      },
    ],
    category: categories["apple-dock"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "attachment-01",
    title: "Attachment 01 - Code File",
    description:
      "Code file attachment with a tinted icon tile and a remove action, suited to a pending attachment in a chat composer",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["attachment"],
    files: [
      {
        path: "src/components/shadcn-space/attachment/attachment-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/attachment/attachment-01.tsx",
      },
    ],
    category: categories["attachment"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "attachment-02",
    title: "Attachment 02 - Image Card",
    description:
      "Image attachment card with a wide photo preview on top, file name and dimensions below, and a remove action over the image",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["attachment"],
    files: [
      {
        path: "src/components/shadcn-space/attachment/attachment-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/attachment/attachment-02.tsx",
      },
    ],
    category: categories["attachment"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "attachment-03",
    title: "Attachment 03 - Spreadsheet",
    description:
      "Spreadsheet file attachment with sheet count and file size, a remove action, and a mini table preview inside the card",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["attachment"],
    files: [
      {
        path: "src/components/shadcn-space/attachment/attachment-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/attachment/attachment-03.tsx",
      },
    ],
    category: categories["attachment"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "attachment-04",
    title: "Attachment 04 - Idle",
    description:
      "File attachment in the idle state, with the primitive's built-in dashed border, a ready-to-upload message, and an upload action",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["attachment"],
    files: [
      {
        path: "src/components/shadcn-space/attachment/attachment-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/attachment/attachment-04.tsx",
      },
    ],
    category: categories["attachment"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "attachment-05",
    title: "Attachment 05 - Uploading",
    description:
      "File attachment in the uploading state, with a spinner in place of the file icon, a shimmering title, and a cancel action",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["attachment", "spinner"],
    files: [
      {
        path: "src/components/shadcn-space/attachment/attachment-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/attachment/attachment-05.tsx",
      },
    ],
    category: categories["attachment"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "attachment-06",
    title: "Attachment 06 - Error",
    description:
      "File attachment in the error state, with an alert icon, a failure message, and a retry action, using the primitive's built-in destructive styling",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["attachment"],
    files: [
      {
        path: "src/components/shadcn-space/attachment/attachment-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/attachment/attachment-06.tsx",
      },
    ],
    category: categories["attachment"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "attachment-07",
    title: "Attachment 07 - Uploaded",
    description:
      "File attachment in the done state, with a checkmark icon, the final file size, and a remove action",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["attachment"],
    files: [
      {
        path: "src/components/shadcn-space/attachment/attachment-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/attachment/attachment-07.tsx",
      },
    ],
    category: categories["attachment"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "attachment-08",
    title: "Attachment 08 - Group",
    description:
      "Horizontally scrolling row of mixed attachments, an image thumbnail alongside spreadsheet, document, and archive file cards, each with a remove action",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["attachment"],
    files: [
      {
        path: "src/components/shadcn-space/attachment/attachment-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/attachment/attachment-08.tsx",
      },
    ],
    category: categories["attachment"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "attachment-09",
    title: "Attachment 09 - With Trigger",
    description:
      "File attachment whose whole surface opens a preview dialog via AttachmentTrigger, with a remove action that stays independently clickable above it",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["attachment", "dialog"],
    files: [
      {
        path: "src/components/shadcn-space/attachment/attachment-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/attachment/attachment-09.tsx",
      },
    ],
    category: categories["attachment"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "badge-14",
    title: "Badge 14 - Live Status Dots",
    description:
      "Status badges with pulsing dots for live and deploying states, shown in a deployments list.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-14.tsx",
      },
    ],
    category: categories["badge"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "badge-15",
    title: "Badge 15 - Trend Change",
    description:
      "Metric cards with up, down, and flat trend badges that know when a lower number is better.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-15.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-15.tsx",
      },
    ],
    category: categories["badge"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "badge-16",
    title: "Badge 16 - Icon Count Indicator",
    description:
      "Icon buttons with count badges that cap at 99+, a dot indicator, and click to clear.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge","button"],
    files: [
      {
        path: "src/components/shadcn-space/badge/badge-16.tsx",
        type: "registry:component",
        target: "components/shadcn-space/badge/badge-16.tsx",
      },
    ],
    category: categories["badge"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "breadcrumb-07",
    title: "Breadcrumb 07 - Team and Project Switcher",
    description:
      "A breadcrumb where the team and project segments open dropdown menus to switch context.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["breadcrumb","dropdown-menu"],
    files: [
      {
        path: "src/components/shadcn-space/breadcrumb/breadcrumb-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/breadcrumb/breadcrumb-07.tsx",
      },
    ],
    category: categories["breadcrumb"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "breadcrumb-08",
    title: "Breadcrumb 08 - File Path with Copy",
    description:
      "A monospace file path breadcrumb with folder and file icons and a copy path button.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["breadcrumb","button"],
    files: [
      {
        path: "src/components/shadcn-space/breadcrumb/breadcrumb-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/breadcrumb/breadcrumb-08.tsx",
      },
    ],
    category: categories["breadcrumb"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "breadcrumb-09",
    title: "Breadcrumb 09 - Checkout Steps",
    description:
      "A checkout step breadcrumb with completed, current, and upcoming states plus back and continue buttons.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["breadcrumb","button"],
    files: [
      {
        path: "src/components/shadcn-space/breadcrumb/breadcrumb-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/breadcrumb/breadcrumb-09.tsx",
      },
    ],
    category: categories["breadcrumb"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "bubble-01",
    title: "Bubble 01 - Variants",
    description:
      "All seven Bubble color variants stacked for comparison: default, secondary, muted, tinted, outline, ghost, and destructive",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["bubble"],
    files: [
      {
        path: "src/components/shadcn-space/bubble/bubble-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/bubble/bubble-01.tsx",
      },
    ],
    category: categories["bubble"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "bubble-02",
    title: "Bubble 02 - Alignment",
    description:
      "Two-sided chat exchange showing align start for received messages and align end for sent replies",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["bubble"],
    files: [
      {
        path: "src/components/shadcn-space/bubble/bubble-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/bubble/bubble-02.tsx",
      },
    ],
    category: categories["bubble"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "bubble-03",
    title: "Bubble 03 - Bubble Group",
    description:
      "A back-and-forth exchange where a burst of three consecutive sent messages is wrapped in BubbleGroup, with a reaction on the last one",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["bubble"],
    files: [
      {
        path: "src/components/shadcn-space/bubble/bubble-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/bubble/bubble-03.tsx",
      },
    ],
    category: categories["bubble"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "bubble-04",
    title: "Bubble 04 - Links & Buttons",
    description:
      "Interactive bubbles rendered as a real button and a real link via BubbleContent's render prop, for quick actions and reference links in a chat",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["bubble"],
    files: [
      {
        path: "src/components/shadcn-space/bubble/bubble-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/bubble/bubble-04.tsx",
      },
    ],
    category: categories["bubble"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "bubble-05",
    title: "Bubble 05 - Reactions",
    description:
      "BubbleReactions anchored bottom-start, bottom-end with an overflow count, and top-start, plus a real quick-action button on a destructive message",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["bubble", "button"],
    files: [
      {
        path: "src/components/shadcn-space/bubble/bubble-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/bubble/bubble-05.tsx",
      },
    ],
    category: categories["bubble"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "bubble-06",
    title: "Bubble 06 - Show More",
    description:
      "Long bubble content truncated to a character preview, expanding to the full message behind a Collapsible Show more and Show less trigger",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["bubble", "button", "collapsible"],
    files: [
      {
        path: "src/components/shadcn-space/bubble/bubble-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/bubble/bubble-06.tsx",
      },
    ],
    category: categories["bubble"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "bubble-07",
    title: "Bubble 07 - Tooltip",
    description:
      "Sent message with a read-receipt icon inside BubbleReactions, using Tooltip to reveal when the message was seen",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["bubble", "button", "tooltip"],
    files: [
      {
        path: "src/components/shadcn-space/bubble/bubble-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/bubble/bubble-07.tsx",
      },
    ],
    category: categories["bubble"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "bubble-08",
    title: "Bubble 08 - Popover",
    description:
      "Destructive bubble with an info icon inside BubbleReactions, using Popover to surface the underlying error details on demand",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["bubble", "button", "popover"],
    files: [
      {
        path: "src/components/shadcn-space/bubble/bubble-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/bubble/bubble-08.tsx",
      },
    ],
    category: categories["bubble"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "button-44",
    title: "Button 44 - Paper Dart Send",
    description:
      "A send button whose sheet folds into a paper dart and flies off with speed lines before showing Sent.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/button/button-44.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-44.tsx",
      },
    ],
    category: categories["button"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "button-45",
    title: "Button 45 - Download Progress",
    description:
      "A download button that fills with progress, can be cancelled, and confirms when saved.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/button/button-45.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-45.tsx",
      },
    ],
    category: categories["button"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "button-46",
    title: "Button 46 - Trash Can Delete",
    description:
      "A delete button whose trash can lid swings open like a door, swallows each letter of the label, then shuts and leaves a round icon button.",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/button/button-46.tsx",
        type: "registry:component",
        target: "components/shadcn-space/button/button-46.tsx",
      },
    ],
    category: categories["button"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "card-23",
    title: "Card 23 - Ecommerce Product Rating Card",
    description:
      "An Ecommerce product card with size selection, wishlist, and add to cart functionality.",
    type: "registry:component",
    registryDependencies: ["card", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-23.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-23.tsx",
      },
    ],
    category: categories["card"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "card-24",
    title: "Card 24 - Music Player",
    description:
      "A swipeable, auto-cycling music player card stack with spinning vinyl cover art, ambient gradients, a live equalizer and progress bar, playback controls with real audio that changes with each card, and favorites.",
    type: "registry:component",
    registryDependencies: ["card", "badge", "button"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-24.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-24.tsx",
      },
    ],
    category: categories["card"],
    isAnimate: true,
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "card-25",
    title: "Card 25 - Notification",
    description:
      "A live notification stack where new alerts drop in from the top and compress older ones into a pile, fanning out into a full list on hover with swipe-to-dismiss, unread counts, and clear all.",
    type: "registry:component",
    registryDependencies: ["card", "badge", "button"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-25.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-25.tsx",
      },
    ],
    category: categories["card"],
    isAnimate: true,

    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "card-26",
    title: "Card 26 - Rotating Card Ring",
    description:
      "A ring of image cards that slowly rotates along an arc, with hover lift and a pause control.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-26.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-26.tsx",
      },
    ],
    category: categories["card"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "card-27",
    title: "Card 27 - Swipe Card Stack",
    description:
      "A draggable card stack you swipe left or right, with like and pass stamps and button controls.",
    type: "registry:component",
    dependencies: ["lucide-react","motion"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/card/card-27.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-27.tsx",
      },
    ],
    category: categories["card"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "card-28",
    title: "Card 28 - Expanding Panels Gallery",
    description:
      "Image panels that expand on hover or focus to reveal the title, with vertical labels when collapsed.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/card/card-28.tsx",
        type: "registry:component",
        target: "components/shadcn-space/card/card-28.tsx",
      },
    ],
    category: categories["card"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "checkbox-16",
    title: "Checkbox 16 - Checkbox with avatar and group",
    description: "Checkbox component",
    type: "registry:component",
    registryDependencies: ["checkbox", "avatar", "field", "button"],
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/checkbox/checkbox-16.tsx",
        type: "registry:component",
        target: "components/shadcn-space/checkbox/checkbox-16.tsx",
      },
    ],
    category: categories["checkbox"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-01",
    title: "Color Picker 01 - Full Picker",
    description:
      "Color picker card with a saturation area, eyedropper, hue and opacity sliders, HEX, RGB, HSL, HSB and OKLCH inputs, and saved swatches",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-01.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-02",
    title: "Color Picker 02 - Minimal Picker",
    description:
      "Compact color picker with a preview swatch, eyedropper, hue and opacity sliders, and a color format input",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-02.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-03",
    title: "Color Picker 03 - Swatch Grid",
    description:
      "Swatch color picker with a large preview, a preset color grid, and a custom hex input",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "label", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-03.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-04",
    title: "Color Picker 04 - Brand Swatches",
    description:
      "Brand color picker built from the Tailwind CSS palette with a family grid, shade strip, and class name preview",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-04.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/tailwind-palette.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/tailwind-palette.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-05",
    title: "Color Picker 05 - Gray Swatches",
    description:
      "Gray scale picker that switches between Slate, Gray, Zinc, Neutral, and Stone with every shade from 50 to 950",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "select", "toggle-group"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-05.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/tailwind-palette.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/tailwind-palette.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-06",
    title: "Color Picker 06 - Saved Swatches Small",
    description:
      "Small saved swatches row with a popover to add new colors and a saved color limit",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "popover", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-06.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-07",
    title: "Color Picker 07 - Saved Swatches Medium",
    description:
      "Medium saved swatches with names, hex labels, remove buttons, and a hex input to add colors",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "popover", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-07.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-08",
    title: "Color Picker 08 - Hue Slider",
    description:
      "Standalone hue slider across the full color spectrum with a live swatch preview and degree value",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-08.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-09",
    title: "Color Picker 09 - Transparency Slider",
    description:
      "Standalone opacity slider over a checkered background with a live swatch preview and rgba output",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-09.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-10",
    title: "Color Picker 10 - Palette Picker",
    description:
      "Full Tailwind CSS palette grid with an opacity slider and a class name output like blue-500/60",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "scroll-area", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-10.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/tailwind-palette.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/tailwind-palette.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-11",
    title: "Color Picker 11 - Input Field",
    description:
      "Form field with a swatch trigger that opens a full color picker popover next to an editable hex input",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "label", "popover", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-11.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-12",
    title: "Color Picker 12 - Gradient Picker",
    description:
      "Linear gradient builder with two color stops, a swap action, an angle slider, and copy to CSS",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "input", "select", "slider"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-12.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "color-picker-13",
    title: "Color Picker 13 - Contrast Checker",
    description:
      "WCAG contrast checker with text and background color pickers, a live preview, ratio, and AA and AAA results",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge", "button", "input", "popover", "select"],
    files: [
      {
        path: "src/components/shadcn-space/color-picker/color-picker-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-picker-13.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/color-primitives.tsx",
        type: "registry:component",
        target: "components/shadcn-space/color-picker/color-primitives.tsx",
      },
      {
        path: "src/components/shadcn-space/color-picker/lib/color-utils.ts",
        type: "registry:lib",
        target: "components/shadcn-space/color-picker/lib/color-utils.ts",
      },
    ],
    category: categories["color-picker"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "combobox-08",
    title: "Combobox 08 - Assignee Picker",
    description:
      "A searchable assignee combobox with initials avatars, roles, and an unassigned option.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["avatar","button","command","popover"],
    files: [
      {
        path: "src/components/shadcn-space/combobox/combobox-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/combobox/combobox-08.tsx",
      },
    ],
    category: categories["combobox"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "combobox-09",
    title: "Combobox 09 - Tag Multi Select",
    description:
      "A multi select tag combobox with colored dots, a selection limit, and removable badges.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge","button","command","popover"],
    files: [
      {
        path: "src/components/shadcn-space/combobox/combobox-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/combobox/combobox-09.tsx",
      },
    ],
    category: categories["combobox"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "combobox-10",
    title: "Combobox 10 - Phone Country Code",
    description:
      "A phone number input with a searchable country code combobox showing flags and dial codes.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button","command","input","label","popover"],
    files: [
      {
        path: "src/components/shadcn-space/combobox/combobox-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/combobox/combobox-10.tsx",
      },
    ],
    category: categories["combobox"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-01",
    title: "Dots 01 - Flower",
    description:
      "Flower shaped dot with chevron eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-01.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-01.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-02",
    title: "Dots 02 - Eared Blob",
    description:
      "Blob with little ears and round eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-02.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-03",
    title: "Dots 03 - Scalloped",
    description:
      "Scalloped dot with caret eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-03.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-04",
    title: "Dots 04 - Teardrop",
    description:
      "Teardrop dot with tall oval eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-04.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-05",
    title: "Dots 05 - Diamond",
    description:
      "Rounded diamond dot with tiny eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-05.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-06",
    title: "Dots 06 - Triangle",
    description:
      "Rounded triangle dot with plus sign eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-06.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-07",
    title: "Dots 07 - Clover",
    description:
      "Four lobed clover dot with smiling eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-07.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-08",
    title: "Dots 08 - Squircle",
    description:
      "Rounded square dot with wide set tiny eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-08.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-09",
    title: "Dots 09 - Hexagon",
    description:
      "Rounded hexagon dot with chevron eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-09.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-10",
    title: "Dots 10 - Circle",
    description:
      "Round dot with dash eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-10.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-11",
    title: "Dots 11 - Cloud",
    description:
      "Cloud dot with tall oval eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-11.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "dots-12",
    title: "Dots 12 - Pebble",
    description:
      "Pebble shaped dot with round eyes that blink and look around",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/dots/dots-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/dots/dots-12.tsx",
      },
    ],
    category: categories["dots"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "field-05",
    title: "Field 05 - Public Profile Form",
    description:
      "A profile form with avatar actions, username availability check, and a bio character counter.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["avatar","button","field","input","input-group","textarea"],
    files: [
      {
        path: "src/components/shadcn-space/field/field-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/field/field-05.tsx",
      },
    ],
    category: categories["field"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "field-06",
    title: "Field 06 - Password Strength",
    description:
      "A password field with a show toggle, four step strength meter, and live requirement checklist.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["field","input-group"],
    files: [
      {
        path: "src/components/shadcn-space/field/field-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/field/field-06.tsx",
      },
    ],
    category: categories["field"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "field-07",
    title: "Field 07 - Payment Details",
    description:
      "A card payment form with formatted card number, expiry, and CVC fields plus a save card option.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button","checkbox","field","input","input-group"],
    files: [
      {
        path: "src/components/shadcn-space/field/field-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/field/field-07.tsx",
      },
    ],
    category: categories["field"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "file-upload-08",
    title: "File Upload 08 - Crop & Preview Editor",
    description: "File Upload component",
    type: "registry:component",
    registryDependencies: ["button", "card", "slider"],
    dependencies: ["lucide-react", "react-dropzone"],
    files: [
      {
        path: "src/components/shadcn-space/file-upload/file-upload-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/file-upload/file-upload-08.tsx",
      },
    ],
    category: categories["file-upload"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "input-group-03",
    title: "Input Group 03 - URL Slug with Copy",
    description:
      "A URL input with a fixed domain prefix, slug cleanup, and a copy to clipboard button.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["input-group","label"],
    files: [
      {
        path: "src/components/shadcn-space/input-group/input-group-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-group/input-group-03.tsx",
      },
    ],
    category: categories["input-group"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "input-group-04",
    title: "Input Group 04 - Search with Shortcut",
    description:
      "A search input with a keyboard shortcut hint that turns into a clear button while typing.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["input-group","kbd"],
    files: [
      {
        path: "src/components/shadcn-space/input-group/input-group-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-group/input-group-04.tsx",
      },
    ],
    category: categories["input-group"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "input-group-05",
    title: "Input Group 05 - Amount Stepper",
    description:
      "A currency amount input with plus and minus steppers, limits, and quick preset buttons.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["input-group","label"],
    files: [
      {
        path: "src/components/shadcn-space/input-group/input-group-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-group/input-group-05.tsx",
      },
    ],
    category: categories["input-group"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "input-mask-04",
    title: "Input Mask 04 - Phone Number",
    description:
      "A US phone number mask with a country prefix and a digits remaining hint.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["input","label"],
    files: [
      {
        path: "src/components/shadcn-space/input-mask/input-mask-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-mask/input-mask-04.tsx",
      },
    ],
    category: categories["input-mask"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "input-mask-05",
    title: "Input Mask 05 - Date of Birth",
    description:
      "A DD / MM / YYYY mask that checks for real dates, future dates, and a minimum age.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["input","label"],
    files: [
      {
        path: "src/components/shadcn-space/input-mask/input-mask-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-mask/input-mask-05.tsx",
      },
    ],
    category: categories["input-mask"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "input-mask-06",
    title: "Input Mask 06 - IBAN",
    description:
      "An IBAN mask that groups characters, detects the country, and validates the checksum.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["input","label"],
    files: [
      {
        path: "src/components/shadcn-space/input-mask/input-mask-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-mask/input-mask-06.tsx",
      },
    ],
    category: categories["input-mask"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "input-otp-10",
    title: "Input OTP 11 - Email Verification with Resend",
    description:
      "An email verification card with six separate OTP boxes and a resend countdown timer.",
    type: "registry:component",
    dependencies: ["lucide-react","input-otp"],
    registryDependencies: ["input-otp","button"],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-10.tsx",
      },
    ],
    category: categories["input-otp"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "input-otp-11",
    title: "Input OTP 12 - Auto Verify Status",
    description:
      "An OTP input that verifies on completion and shows checking, success, and error states.",
    type: "registry:component",
    dependencies: ["lucide-react","input-otp"],
    registryDependencies: ["input-otp","spinner"],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-11.tsx",
      },
    ],
    category: categories["input-otp"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "input-otp-12",
    title: "Input OTP 13 - Masked PIN",
    description:
      "A four digit PIN input with masked dots, a show and hide toggle, and an unlock button.",
    type: "registry:component",
    dependencies: ["lucide-react","input-otp"],
    registryDependencies: ["input-otp","button"],
    files: [
      {
        path: "src/components/shadcn-space/input-otp/input-otp-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/input-otp/input-otp-12.tsx",
      },
    ],
    category: categories["input-otp"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "kbd-06",
    title: "KBD 06 - Shortcut Cheat Sheet",
    description:
      "A grouped keyboard shortcut reference with key combos and then sequences.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["kbd"],
    files: [
      {
        path: "src/components/shadcn-space/kbd/kbd-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/kbd/kbd-06.tsx",
      },
    ],
    category: categories["kbd"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "kbd-07",
    title: "KBD 07 - Live Key Press Viewer",
    description:
      "A live viewer that lights up held modifier keys and shows the combination you press.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["kbd"],
    files: [
      {
        path: "src/components/shadcn-space/kbd/kbd-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/kbd/kbd-07.tsx",
      },
    ],
    category: categories["kbd"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "kbd-08",
    title: "KBD 08 - Menu with OS Shortcuts",
    description:
      "An action menu with shortcut hints that switch between macOS symbols and Windows key names.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["kbd"],
    files: [
      {
        path: "src/components/shadcn-space/kbd/kbd-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/kbd/kbd-08.tsx",
      },
    ],
    category: categories["kbd"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "label-07",
    title: "Label 07 - Required and Optional",
    description:
      "Labels that mark a required field with an accessible asterisk and an optional field with a hint.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["input","label"],
    files: [
      {
        path: "src/components/shadcn-space/label/label-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/label/label-07.tsx",
      },
    ],
    category: categories["label"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "label-08",
    title: "Label 08 - With Character Counter",
    description:
      "A label row with a remaining character count and a progress bar under the input.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["input","label"],
    files: [
      {
        path: "src/components/shadcn-space/label/label-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/label/label-08.tsx",
      },
    ],
    category: categories["label"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "label-09",
    title: "Label 09 - With Inline Link",
    description:
      "A sign in form where the password label carries a forgot password link on the right.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["input","label"],
    files: [
      {
        path: "src/components/shadcn-space/label/label-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/label/label-09.tsx",
      },
    ],
    category: categories["label"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "marquee-06",
    title: "Marquee 06 - Integrations Rows",
    description:
      "Two opposite scrolling rows of integration tiles with faded edges.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/marquee/marquee-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/marquee/marquee-06.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    category: categories["marquee"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "marquee-07",
    title: "Marquee 07 - Announcement Ticker",
    description:
      "A slim announcement bar with a label and linked updates that pause on hover.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/marquee/marquee-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/marquee/marquee-07.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    category: categories["marquee"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "marquee-08",
    title: "Marquee 08 - Tag Cloud Rows",
    description:
      "Three rows of tag pills scrolling at different speeds and directions.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/marquee/marquee-08.tsx",
        type: "registry:component",
        target: "components/shadcn-space/marquee/marquee-08.tsx",
      },
      {
        path: "src/components/shadcn-space/animations/marquee.tsx",
        type: "registry:component",
        target: "components/shadcn-space/animations/marquee.tsx",
      },
    ],
    category: categories["marquee"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "orbiting-circles-01",
    title: "Orbiting Circles 01 - Spotlight",
    description:
      "Feature icons orbit a center panel that auto-cycles, glowing the orbiting node currently in the spotlight",
    type: "registry:component",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/orbiting-circles/orbiting-circles-01.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/orbiting-circles/orbiting-circles-01.tsx",
      },
    ],
    category: categories["orbiting-circles"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "orbiting-circles-02",
    title: "Orbiting Circles 02 - Stack Reveal",
    description:
      "Icons sit stacked at the center of two dashed circles, revealing an overflow badge, then spread onto their rings and spin in opposite directions on hover",
    type: "registry:component",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/orbiting-circles/orbiting-circles-02.tsx",
        type: "registry:component",
        target:
          "components/shadcn-space/orbiting-circles/orbiting-circles-02.tsx",
      },
    ],
    category: categories["orbiting-circles"],

    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "questionnaire-02",
    title: "Questionnaire 02 - Workspace Onboarding",
    description:
      "An onboarding survey with single and multiple choice steps, a text answer, and a summary.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button","questionnaire"],
    files: [
      {
        path: "src/components/shadcn-space/questionnaire/questionnaire-02.tsx",
        type: "registry:component",
        target: "components/shadcn-space/questionnaire/questionnaire-02.tsx",
      },
    ],
    category: categories["questionnaire"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "questionnaire-03",
    title: "Questionnaire 03 - NPS Survey",
    description:
      "A 0 to 10 recommendation survey with a follow up question and promoter result.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button","questionnaire"],
    files: [
      {
        path: "src/components/shadcn-space/questionnaire/questionnaire-03.tsx",
        type: "registry:component",
        target: "components/shadcn-space/questionnaire/questionnaire-03.tsx",
      },
    ],
    category: categories["questionnaire"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "questionnaire-04",
    title: "Questionnaire 04 - Plan Finder Quiz",
    description:
      "A three question quiz that tallies answers and recommends the best matching plan.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["badge","button","questionnaire"],
    files: [
      {
        path: "src/components/shadcn-space/questionnaire/questionnaire-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/questionnaire/questionnaire-04.tsx",
      },
    ],
    category: categories["questionnaire"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "radio-group-09",
    title: "Radio Group 09 - Delivery Method Cards",
    description:
      "Radio cards for choosing a delivery method, each with an icon, delivery estimate, and price.",
    type: "registry:component",
    dependencies: ["lucide-react", "motion"],
    registryDependencies: ["radio-group"],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-09.tsx",
      },
    ],
    category: categories["radio-group"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "radio-group-10",
    title: "Radio Group 10 - Billing Period Segmented",
    description:
      "A segmented radio group for monthly or yearly billing with a savings badge and live price.",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: ["radio-group","badge"],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-10.tsx",
      },
    ],
    category: categories["radio-group"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "radio-group-11",
    title: "Radio Group 11 - Product Color and Size",
    description:
      "Product variant pickers with color swatch radios and size radios that show low stock and sold out sizes.",
    type: "registry:component",
    dependencies: ["motion"],
    registryDependencies: ["radio-group"],
    files: [
      {
        path: "src/components/shadcn-space/radio-group/radio-group-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/radio-group/radio-group-11.tsx",
      },
    ],
    category: categories["radio-group"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "rating-05",
    title: "Rating 05 - Review Summary",
    description:
      "A review summary with an average score, partial star fill, and a five row breakdown.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "src/components/shadcn-space/rating/rating-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/rating/rating-05.tsx",
      },
    ],
    category: categories["rating"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "rating-06",
    title: "Rating 06 - Helpful Feedback",
    description:
      "A thumbs up and down page feedback widget with reason chips and an optional comment.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button","textarea"],
    files: [
      {
        path: "src/components/shadcn-space/rating/rating-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/rating/rating-06.tsx",
      },
    ],
    category: categories["rating"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "rating-07",
    title: "Rating 07 - Multi Criteria Rating",
    description:
      "An order review card with separate star ratings per criterion and a live overall score.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button"],
    files: [
      {
        path: "src/components/shadcn-space/rating/rating-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/rating/rating-07.tsx",
      },
    ],
    category: categories["rating"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "resizable-05",
    title: "Resizable 05 - Collapsible Sidebar",
    description:
      "A resizable layout whose sidebar collapses to icons by dragging or with a toggle button.",
    type: "registry:component",
    dependencies: ["lucide-react","react-resizable-panels"],
    registryDependencies: ["button","resizable"],
    files: [
      {
        path: "src/components/shadcn-space/resizable/resizable-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/resizable/resizable-05.tsx",
      },
    ],
    category: categories["resizable"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "resizable-06",
    title: "Resizable 06 - Editor and Preview",
    description:
      "A code editor and live preview split with a percentage readout for each side.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["resizable"],
    files: [
      {
        path: "src/components/shadcn-space/resizable/resizable-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/resizable/resizable-06.tsx",
      },
    ],
    category: categories["resizable"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "resizable-07",
    title: "Resizable 07 - Three Pane Mail",
    description:
      "A three pane mail layout with folders, message list, and reading pane, each with size limits.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["avatar","resizable"],
    files: [
      {
        path: "src/components/shadcn-space/resizable/resizable-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/resizable/resizable-07.tsx",
      },
    ],
    category: categories["resizable"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "scroll-area-04",
    title: "Scroll Area 04 - Animated Notification Feed",
    description:
      "A notification feed with staggered motion entrance animations, hover micro-interactions, and a scroll-linked progress bar, built with ScrollArea and motion/react.",
    type: "registry:component",
    registryDependencies: ["scroll-area"],
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "src/components/shadcn-space/scroll-area/scroll-area-04.tsx",
        type: "registry:component",
        target: "components/shadcn-space/scroll-area/scroll-area-04.tsx",
      },
    ],
    category: categories["scroll-area"],
    isAnimate: true,
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "scroll-area-05",
    title: "Scroll Area 05 - Horizontal Filter Chips",
    description:
      "A horizontally scrolling row of filter chips that filters the list below it.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["scroll-area"],
    files: [
      {
        path: "src/components/shadcn-space/scroll-area/scroll-area-05.tsx",
        type: "registry:component",
        target: "components/shadcn-space/scroll-area/scroll-area-05.tsx",
      },
    ],
    category: categories["scroll-area"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "scroll-area-06",
    title: "Scroll Area 06 - Read to Accept Terms",
    description:
      "A terms panel that tracks reading progress and enables Accept once you scroll to the end.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button","scroll-area"],
    files: [
      {
        path: "src/components/shadcn-space/scroll-area/scroll-area-06.tsx",
        type: "registry:component",
        target: "components/shadcn-space/scroll-area/scroll-area-06.tsx",
      },
    ],
    category: categories["scroll-area"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "scroll-area-07",
    title: "Scroll Area 07 - Sticky Header Table",
    description:
      "An invoice table that scrolls in both directions with a sticky header row.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["badge","scroll-area"],
    files: [
      {
        path: "src/components/shadcn-space/scroll-area/scroll-area-07.tsx",
        type: "registry:component",
        target: "components/shadcn-space/scroll-area/scroll-area-07.tsx",
      },
    ],
    category: categories["scroll-area"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "select-13",
    title: "Select 13 - Currency Amount Select",
    description:
      "A currency select attached to an amount input, with symbol badges and currency names.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["select","input","label"],
    files: [
      {
        path: "src/components/shadcn-space/select/select-13.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-13.tsx",
      },
    ],
    category: categories["select"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "select-14",
    title: "Select 14 - Inline Sentence Select",
    description:
      "Ghost select triggers placed inside a sentence for natural language notification settings.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["select"],
    files: [
      {
        path: "src/components/shadcn-space/select/select-14.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-14.tsx",
      },
    ],
    category: categories["select"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "select-15",
    title: "Select 15 - Grouped Model Select",
    description:
      "A grouped select for choosing a model, with icons, two line descriptions, and status badges.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["select","badge","label"],
    files: [
      {
        path: "src/components/shadcn-space/select/select-15.tsx",
        type: "registry:component",
        target: "components/shadcn-space/select/select-15.tsx",
      },
    ],
    category: categories["select"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "separator-09",
    title: "Separator 09 - Animated Pulse Release",
    description:
      "Static dashed horizontal separator with a one-time pulse that releases from the center outward and fades when scrolled into view, animated using motion/react",
    type: "registry:component",
    registryDependencies: ["separator"],
    dependencies: ["motion"],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-09.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-09.tsx",
      },
    ],
    category: categories["separator"],
    isAnimate: true,
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "separator-10",
    title: "Separator 10 - Stats Row",
    description:
      "A stats row divided by vertical separators between each metric.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["separator"],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-10.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-10.tsx",
      },
    ],
    category: categories["separator"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "separator-11",
    title: "Separator 11 - Or Continue With",
    description:
      "A sign in card with social buttons and an or continue with email separator.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["button","input","label","separator"],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-11.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-11.tsx",
      },
    ],
    category: categories["separator"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "separator-12",
    title: "Separator 12 - Chat Day Dividers",
    description:
      "A message feed with day separators and a highlighted new messages divider.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["avatar","separator"],
    files: [
      {
        path: "src/components/shadcn-space/separator/separator-12.tsx",
        type: "registry:component",
        target: "components/shadcn-space/separator/separator-12.tsx",
      },
    ],
    category: categories["separator"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "tabs-20",
    title: "Tabs 20 - Chart Time Range",
    description:
      "Segmented tabs that switch an SVG area chart between 1D, 1W, 1M, and 1Y with live change.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["tabs"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-20.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-20.tsx",
      },
    ],
    category: categories["tabs"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "tabs-21",
    title: "Tabs 21 - Preview and Code",
    description:
      "Docs style Preview and Code tabs with a file name header and a copy button.",
    type: "registry:component",
    dependencies: ["lucide-react"],
    registryDependencies: ["button","tabs"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-21.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-21.tsx",
      },
    ],
    category: categories["tabs"],
    createdAt: "2026-12-25",
    isNew: true,
  },
  {
    name: "tabs-22",
    title: "Tabs 22 - Metric Card Tabs",
    description:
      "Large metric cards act as tab triggers and swap the monthly bar chart below.",
    type: "registry:component",
    dependencies: [],
    registryDependencies: ["tabs"],
    files: [
      {
        path: "src/components/shadcn-space/tabs/tabs-22.tsx",
        type: "registry:component",
        target: "components/shadcn-space/tabs/tabs-22.tsx",
      },
    ],
    category: categories["tabs"],
    createdAt: "2026-12-25",
    isNew: true,
  },
];
