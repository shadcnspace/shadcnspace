"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface VisualContainerProps {
  children: React.ReactNode;
  className?: string;
}

interface TeamCardProps {
  visual: React.ReactNode;
  title: string;
  description: string;
  url: string;
}

interface IntegrationItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  x: number;
  y: number;
  path: string;
  delay: number;
}

const FigmaLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 19 28"
      fill="none"
      className={className}
    >
      <path

        fill="currentColor"
      />
    </svg>
  );
};

const ClaudeLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 28"
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_19954_924)">
        <path

          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_19954_924">
          <rect width="28" height="28" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

const ShadcnLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 26 26"
      fill="none"
      className={className}
    >
      <path
        d="M22.5551 13.4553L13.4551 22.5553L22.5551 13.4553ZM20.7351 3.44531L3.44507 20.7353L20.7351 3.44531Z"
        fill="currentColor"
      />
      <path
        d="M22.5551 13.4553L13.4551 22.5553M20.7351 3.44531L3.44507 20.7353"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
};

const ReactLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 28"
      fill="none"
      className={className}
    >
      <path

        fill="currentColor"
      />
      <path
        d="M14.2507 16.068C14.6641 16.0694 15.0686 15.9482 15.4131 15.7197C15.7576 15.4913 16.0267 15.1658 16.1863 14.7844C16.3458 14.4031 16.3888 13.983 16.3097 13.5772C16.2305 13.1715 16.0329 12.7983 15.7417 12.5048C15.4506 12.2114 15.0789 12.0108 14.6738 11.9286C14.2687 11.8463 13.8483 11.8859 13.4657 12.0425C13.0831 12.1991 12.7555 12.4656 12.5244 12.8084C12.2932 13.1511 12.1689 13.5547 12.167 13.968V13.975C12.1659 14.2494 12.219 14.5213 12.3232 14.7751C12.4275 15.0289 12.5808 15.2597 12.7743 15.4541C12.9679 15.6486 13.198 15.8029 13.4513 15.9082C13.7047 16.0136 13.9763 16.0679 14.2507 16.068Z"
        fill="currentColor"
      />
    </svg>
  );
};

const MotionLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 28"
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_19954_939)">
        <path
          d="M10.5829 8.74902L5.04503 19.2503H0L4.32469 11.0509C4.99494 9.77912 6.66706 8.74902 8.0605 8.74902H10.5829ZM22.955 11.3747C22.955 9.92415 24.0842 8.74924 25.4774 8.74924C26.8706 8.74924 28 9.92393 28 11.3747C28 12.8248 26.8708 13.9997 25.4774 13.9997C24.0842 13.9997 22.955 12.8252 22.955 11.3747ZM11.5288 8.74902H16.5738L11.0359 19.2503H5.99091L11.5288 8.74902ZM17.4871 8.74902H22.5321L18.209 16.9484C17.5385 18.2202 15.8651 19.2503 14.4718 19.2503H11.9492L17.4871 8.74902Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_19954_939">
          <rect width="28" height="28" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

const TailwindLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 28"
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_19954_921)">
        <path
          d="M7 11.1927C7.93308 7.44991 10.2669 5.57812 14 5.57812C19.6 5.57812 20.3 9.78906 23.1 10.4909C24.9669 10.959 26.6 10.2572 28 8.3854C27.0669 12.1282 24.7331 14 21 14C15.4 14 14.7 9.78906 11.9 9.08726C10.0331 8.61913 8.4 9.32094 7 11.1927ZM0 19.6146C0.933078 15.8718 3.26692 14 7 14C12.6 14 13.3 18.2109 16.1 18.9127C17.9669 19.3809 19.6 18.6791 21 16.8073C20.0669 20.5501 17.7331 22.4219 14 22.4219C8.4 22.4219 7.7 18.2109 4.9 17.5091C3.03308 17.041 1.4 17.7428 0 19.6146Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_19954_921">
          <rect width="28" height="28" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

// Center is 282, 205
const integrations: IntegrationItem[] = [
  {
    id: "figma", // Top-Left
    icon: FigmaLogo,
    x: 110,
    y: 90,
    path: "M 270 205 V 105 Q 270 90 255 90 H 110",
    delay: 0.1,
  },
  {
    id: "claude", // Top-Right
    icon: ClaudeLogo,
    x: 360,
    y: 70,
    path: "M 294 205 V 85 Q 294 70 309 70 H 360",
    delay: 0.2,
  },
  {
    id: "shadcn", // Mid-Left
    icon: ShadcnLogo,
    x: 160,
    y: 205,
    path: "M 250 205 H 160",
    delay: 0.3,
  },
  {
    id: "react", // Mid-Right
    icon: ReactLogo,
    x: 480,
    y: 205,
    path: "M 314 205 H 480",
    delay: 0.4,
  },
  {
    id: "motion", // Bottom-Center
    icon: MotionLogo,
    x: 282,
    y: 360,
    path: "M 282 205 V 360",
    delay: 0.6,
  },
  {
    id: "tailwind", // Bottom-Right
    icon: TailwindLogo,
    x: 460,
    y: 340,
    path: "M 314 215 V 325 Q 314 340 329 340 H 460",
    delay: 0.7,
  },
];

const AnimatedPath = ({ d, id }: { d: string; id: string }) => {
  return (
    <>
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        className="text-border"
      />
      <motion.path
        d={d}
        stroke={`url(#${id})`}
        strokeWidth="2"
        fill="none"
        strokeDasharray="40 160"
        initial={{ strokeDashoffset: 200 }}
        animate={{ strokeDashoffset: -200 }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 2,
        }}
      />
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="transparent" />
          <stop
            offset="50%"
            stopColor="var(--color-primary)"
            stopOpacity="0.5"
          />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </>
  );
};

export function Integration() {
  const containerId = useId();

  return (
    <div className="relative h-full w-full">
      {/* SVG Lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 564 410"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {integrations.map((integration) => (
          <AnimatedPath
            key={integration.id}
            d={integration.path}
            id={`${containerId}-${integration.id}`}
          />
        ))}
      </svg>

      {/* Center Logo */}
      <div className="absolute top-1/2 left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border border-border bg-background p-0.5 shadow-md sm:rounded-2xl sm:p-2 sm:shadow-xl">
        <div className="border p-1 rounded-lg sm:p-2.5 sm:rounded-xl">
          <img
            src={"https://images.shadcnspace.com/assets/logo/shadcn-logo.png"}
            alt="logo"
            width={35}
            height={35}
            className="size-5 object-cover sm:size-9 block dark:hidden"
          />
          <img
            src={
              "https://images.shadcnspace.com/assets/logo/shadcn-white-logo.png"
            }
            alt="logo"
            width={35}
            height={35}
            className="size-5 object-cover sm:size-9 hidden dark:block"
          />
        </div>
        <motion.div
          className="absolute inset-0 rounded-lg border-2 border-primary/10 sm:rounded-2xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>

      {/* Peripheral Icons */}
      {integrations.map((integration) => {
        const Icon = integration.icon;
        return (
          <motion.div
            key={integration.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: integration.delay }}
            style={{
              left: `${(integration.x / 564) * 100}%`,
              top: `${(integration.y / 410) * 100}%`,
            }}
            className="absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border border-border bg-background shadow-sm sm:h-12 sm:w-12 md:h-13.5 md:w-13.5 sm:rounded-xl text-foreground"
          >
            <Icon className="h-4 w-4 sm:h-6 sm:w-6 text-foreground" />
          </motion.div>
        );
      })}
    </div>
  );
}

export function VisualContainer({ children, className }: VisualContainerProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-564/460 w-full items-center justify-center overflow-hidden rounded-none bg-muted p-8 sm:aspect-564/410 dark:bg-muted/50",
        className,
      )}
    >
      {/* Dots Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--color-foreground) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Gradient Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background/60 from-10% via-transparent to-90% to-background/60" />
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        {children}
      </div>
    </div>
  );
}

const IntegrationCard = ({
  visual,
  title,
  description,
  url,
}: TeamCardProps) => {
  return (
    <Card className="mx-auto flex w-full flex-col sm:max-w-141 rounded-2xl overflow-hidden p-0 ring-0 border gap-0">
      <VisualContainer>{visual}</VisualContainer>

      <CardContent className="p-6 sm:p-8 flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
            {title}
          </h3>
          <p className="text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        <Button
          nativeButton={false}
          className="h-10 w-fit rounded-full px-5 hover:bg-primary/80 cursor-pointer"
          render={<a href={url} />}
        >
          Learn more
        </Button>
      </CardContent>
    </Card>
  );
};

export function IntegrationCardDemo() {
  return (
    <div className="flex items-center justify-center w-full min-h-96 p-4 sm:p-6">
      <IntegrationCard
        visual={<Integration />}
        title="Seamless Integrations"
        description="Connect your favorite tools and keep your workflows unified without switching between platforms."
        url="#"
      />
    </div>
  );
}

export default IntegrationCardDemo;
