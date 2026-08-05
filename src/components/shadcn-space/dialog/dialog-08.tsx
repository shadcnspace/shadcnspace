"use client";

import { PlusIcon, SearchIcon } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
                 
function GmailIcon() {
  return (
    <svg viewBox="0 0 20.2143 15.2381" className="size-5">
      <path
        d="M4.59481 15.1631V7.35376L2.1729 5.13808L0.00111898 3.90853V13.7849C0.00111898 14.5475 0.618933 15.1631 1.37926 15.1631H4.59481Z"
        fill="#4285F4"
      />
      <path
        d="M15.6195 15.1631H18.8351C19.5977 15.1631 20.2132 14.5452 20.2132 13.785V3.90862L17.7533 5.31692L15.6195 7.35377V15.1631Z"
        fill="#34A853"
      />
      <path
        d="M4.59479 7.35375L4.26524 4.30242L4.59479 1.38199L10.1072 5.51633L15.6196 1.38199L15.9882 4.14474L15.6196 7.35375L10.1072 11.4881L4.59479 7.35375Z"
        fill="#EA4335"
      />
      <path
        d="M15.6195 1.38199V7.35374L20.2132 3.90851V2.07102C20.2132 0.366798 18.2678 -0.60473 16.9058 0.417328L15.6195 1.38199Z"
        fill="#FBBC04"
      />
      <path
        d="M0.00131836 3.90854L2.11404 5.49314L4.59501 7.35377V1.38202L3.3087 0.417359C1.94437 -0.604778 0.00131836 0.366828 0.00131836 2.07097V3.90854Z"
        fill="#C5221F"
      />
    </svg>
  );
}

function GoogleDriveIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5">
      <path
        d="M1.50439 16.3297L2.38086 17.8435C2.56299 18.1623 2.82476 18.4127 3.13211 18.5948C4.01241 17.4774 4.62518 16.6199 4.97044 16.0223C5.32082 15.4159 5.75144 14.4674 6.26232 13.1767C4.88543 12.9955 3.84205 12.9049 3.13219 12.9049C2.45083 12.9049 1.4074 12.9955 0.00189887 13.1767C0.00189887 13.5296 0.0929615 13.8824 0.275087 14.2012L1.50439 16.3297Z"
        fill="#0066DA"
      />
      <path
        d="M16.7458 18.5948C17.0532 18.4127 17.315 18.1623 17.497 17.8436L17.8613 17.2176L19.6029 14.2012C19.7816 13.8893 19.8758 13.5362 19.876 13.1767C18.4623 12.9955 17.4208 12.9049 16.7515 12.9049C16.0322 12.9049 14.9907 12.9955 13.627 13.1767C14.1318 14.4745 14.5568 15.423 14.9019 16.0223C15.2499 16.627 15.8645 17.4845 16.7458 18.5948Z"
        fill="#EA4335"
      />
      <path
        d="M9.93902 6.80241C10.9576 5.5723 11.6595 4.62376 12.0448 3.9568C12.3551 3.41974 12.6966 2.56224 13.0692 1.3843C12.7619 1.20217 12.409 1.11111 12.0448 1.11111H7.83325C7.469 1.11111 7.11623 1.21359 6.80881 1.3843C7.28288 2.73525 7.68512 3.6967 8.01553 4.26865C8.38071 4.90073 9.02187 5.74531 9.93902 6.80241Z"
        fill="#00832D"
      />
      <path
        d="M13.6155 13.1767H6.26232L3.13219 18.5948C3.43946 18.7769 3.7923 18.868 4.15655 18.868H15.7213C16.0855 18.868 16.4384 18.7655 16.7457 18.5947L13.6155 13.1767Z"
        fill="#2684FC"
      />
      <path
        d="M9.9389 6.80241L6.80877 1.38438C6.50135 1.5665 6.23957 1.81687 6.05744 2.13563L0.275087 12.1523C0.0963194 12.4641 0.00214586 12.8173 0.00189887 13.1767H6.26232L9.9389 6.80241Z"
        fill="#00AC47"
      />
      <path
        d="M16.7117 7.14391L13.8205 2.13555C13.6384 1.81679 13.3766 1.56643 13.0692 1.3843L9.9391 6.80241L13.6156 13.1767H19.8647C19.8647 12.8238 19.7736 12.471 19.5915 12.1523L16.7117 7.14391Z"
        fill="#FFBA00"
      />
    </svg>
  );
}

function CanvaIcon() {
  return (
    <div className="relative size-5 shrink-0 overflow-hidden rounded-[6px]">
      <svg
        viewBox="0 0 32.1469 29.7378"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <defs>
          <radialGradient
            id="canva-gradient-1"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(15.5258 -17.4805 -18.127 -14.972 4.44878 29.7569)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6420FF" />
            <stop offset="1" stopColor="#6420FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="canva-gradient-2"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(15.5528 21.1825 21.966 -14.998 7.40357 0.376258)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#00C4CC" />
            <stop offset="1" stopColor="#00C4CC" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="canva-gradient-3"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(16.614 -16.1336 -7.69457 -7.36849 5.56923 28.1635)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6420FF" />
            <stop offset="1" stopColor="#6420FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="canva-gradient-4"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(9.67999 21.4889 37.3302 -15.6378 12.2445 4.84013)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#00C4CC" />
            <stop offset="1" stopColor="#00C4CC" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="16.8964" cy="15.0312" r="14.7057" fill="#7D2AE7" />
        <circle cx="16.8964" cy="15.0312" r="14.7057" fill="url(#canva-gradient-1)" />
        <circle cx="16.8964" cy="15.0312" r="14.7057" fill="url(#canva-gradient-2)" />
        <circle cx="16.8964" cy="15.0312" r="14.7057" fill="url(#canva-gradient-3)" />
        <circle cx="15.2505" cy="14.7066" r="14.7066" fill="url(#canva-gradient-4)" />
      </svg>
      <svg
        viewBox="0 0 9.04096 12"
        className="absolute inset-0 m-auto h-[58%] w-[42%]"
      >
        <path
          d="M8.82536 7.89362C8.74929 7.89362 8.68222 7.95799 8.61245 8.09843C7.82476 9.69542 6.46452 10.8252 4.89047 10.8252C3.07022 10.8252 1.94314 9.1823 1.94314 6.91238C1.94314 3.06752 4.08522 0.844412 5.96714 0.844412C6.84621 0.844412 7.3832 1.39715 7.3832 2.27622C7.3832 3.32003 6.7904 3.87232 6.7904 4.24051C6.7904 4.4057 6.89303 4.50563 7.09693 4.50563C7.91568 4.50563 8.87667 3.56489 8.87667 2.23571C8.87667 0.906527 7.75499 0 5.87352 0C2.76369 0 0 2.88297 0 6.87187C0 9.95964 1.76309 12 4.48357 12C7.37105 12 9.04096 9.12693 9.04096 8.19475C9.04096 7.98815 8.93518 7.89362 8.82536 7.89362Z"
          fill="white"
        />
      </svg>
    </div>
  );
}

function Microsoft360Icon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5">
      <path d="M9.50516 9.50516H0V0H9.50516V9.50516Z" fill="#F1511B" />
      <path d="M20.0001 9.50516H10.495V0H20.0001V9.50516Z" fill="#80CC28" />
      <path d="M9.50492 20.0002H0V10.495H9.50492V20.0002Z" fill="#00ADEF" />
      <path d="M20.0001 20.0002H10.495V10.495H20.0001V20.0002Z" fill="#FBBC09" />
    </svg>
  );
}

function FigmaIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5">
      <path
        d="M7.10938 20.1562C8.96875 20.1562 10.4688 18.6562 10.4688 16.7969V13.4375H7.10938C5.25 13.4375 3.75 14.9375 3.75 16.7969C3.75 18.6562 5.25 20.1562 7.10938 20.1562Z"
        fill="#0ACF83"
      />
      <path
        d="M3.75 10.0781C3.75 8.21875 5.25 6.71875 7.10938 6.71875H10.4688V13.4375H7.10938C5.25 13.4375 3.75 11.9375 3.75 10.0781Z"
        fill="#A259FF"
      />
      <path
        d="M3.75 3.35938C3.75 1.5 5.25 0 7.10938 0H10.4688V6.71875H7.10938C5.25 6.71875 3.75 5.21875 3.75 3.35938Z"
        fill="#F24E1E"
      />
      <path
        d="M10.4688 0H13.8281C15.6875 0 17.1875 1.5 17.1875 3.35938C17.1875 5.21875 15.6875 6.71875 13.8281 6.71875H10.4688V0Z"
        fill="#FF7262"
      />
      <path
        d="M17.1875 10.0781C17.1875 11.9375 15.6875 13.4375 13.8281 13.4375C11.9688 13.4375 10.4688 11.9375 10.4688 10.0781C10.4688 8.21875 11.9688 6.71875 13.8281 6.71875C15.6875 6.71875 17.1875 8.21875 17.1875 10.0781Z"
        fill="#1ABCFE"
      />
    </svg>
  );
}

function NotionIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5 rounded-[3px]">
      <rect width="20" height="20" fill="white" />
      <path

        fill="black"
      />
      <path

        fill="white"
      />
      <path
        d="M12.2051 10.6469L13.5969 12.7667V8.0511L12.8614 7.96985C12.713 7.96141 12.6873 7.89313 12.7069 7.76922C12.7472 7.51219 12.9475 7.29125 13.2116 7.27235L15.6414 7.12469C15.7342 7.55907 15.6323 7.72157 15.2258 7.80329C14.8236 7.88391 14.8236 7.88391 14.8236 8.29094L14.8284 15.2441C14.8291 15.4022 14.7809 15.4864 14.6398 15.5322L13.8269 15.7909C13.385 15.8856 12.9919 15.7691 12.7253 15.3863C12.3512 14.8478 11.9863 14.3029 11.6309 13.7519L9.21374 9.97797C9.19671 9.9511 9.17717 9.9261 9.13561 9.86875V14.9567L10.1873 15.1966C10.1434 15.5231 9.96764 15.7231 9.64108 15.777C9.39202 15.8178 9.13639 15.8239 8.88358 15.8392L6.96046 15.9497C6.87561 15.6781 6.98358 15.4656 7.23577 15.3913L7.80452 15.2308V8.46625L6.96952 8.39485C6.86217 8.01704 7.09655 7.65266 7.48405 7.61719C8.00842 7.56828 8.53514 7.53844 9.06061 7.50188C9.34624 7.48235 9.63311 7.475 9.91764 7.44391C10.047 7.42985 10.1161 7.46516 10.1861 7.57203L12.2051 10.6469Z"
        fill="black"
      />
    </svg>
  );
}

function LinearIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5">
      <path

        fill="#222326"
      />
    </svg>
  );
}

function MiroIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5 rounded-[4px]">
      <path
        d="M0 5C0 2.23859 2.23859 0 5 0H15C17.7614 0 20 2.23859 20 5V15C20 17.7614 17.7614 20 15 20H5C2.23859 20 0 17.7614 0 15V5Z"
        fill="#FFDD33"
      />
      <path
        d="M13.2965 3.81248H11.4809L12.9939 6.47077L9.66539 3.81248H7.84984L9.51414 7.06155L6.0343 3.81248H4.21875L6.0343 7.94819L4.21875 16.2187H6.0343L9.51414 7.35733L7.84984 16.2187H9.66539L12.9939 6.76655L11.4809 16.2187H13.2965L16.625 5.87991L13.2965 3.81248Z"
        fill="black"
      />
    </svg>
  );
}

function GoogleCalendarIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5">
      <path d="M15.2631 4.73686H4.73686V15.2631H15.2631V4.73686Z" fill="white" />
      <path
        d="M15.2631 20L20 15.2631L17.6316 14.859L15.2631 15.2631L14.8309 17.4295L15.2631 20Z"
        fill="#EA4335"
      />
      <path
        d="M0 15.2631V18.421C0 19.2934 0.706562 20 1.57891 20H4.73687L5.2232 17.6315L4.73687 15.2631L2.15617 14.859L0 15.2631Z"
        fill="#188038"
      />
      <path
        d="M20 4.73687V1.57891C20 0.706562 19.2934 0 18.4211 0H15.2631C14.975 1.17469 14.8309 2.03917 14.8309 2.59344C14.8309 3.14766 14.9749 3.86214 15.2631 4.73687C16.3108 5.03687 17.1003 5.18687 17.6316 5.18687C18.1629 5.18687 18.9523 5.03693 20 4.73687Z"
        fill="#1967D2"
      />
      <path d="M20 4.73686H15.2631V15.2631H20V4.73686Z" fill="#FBBC04" />
      <path d="M15.2631 15.2631H4.73686V20H15.2631V15.2631Z" fill="#34A853" />
      <path
        d="M15.2631 0H1.57898C0.706563 0 0 0.706562 0 1.57891V15.2631H4.73687V4.73687H15.2631V0Z"
        fill="#4285F4"
      />
      <path

        fill="#4285F4"
      />
    </svg>
  );
}

function SlackIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5">
      <path
        d="M4.20634 12.6031C4.20634 13.7619 3.26985 14.6984 2.1111 14.6984C0.952354 14.6984 0.0158691 13.7619 0.0158691 12.6031C0.0158691 11.4445 0.952354 10.508 2.11118 10.508H4.20626L4.20634 12.6031ZM5.25399 12.6031C5.25399 11.4445 6.19048 10.508 7.34923 10.508C8.50798 10.508 9.44446 11.4444 9.44446 12.6032V17.8412C9.44446 19 8.50798 19.9366 7.34915 19.9366C6.19056 19.9366 5.25399 19 5.25399 17.8412V12.6031Z"
        fill="#E01E5A"
      />
      <path
        d="M7.34922 4.19047C6.19047 4.19047 5.25391 3.25398 5.25391 2.09523C5.25391 0.936484 6.19055 0 7.34922 0C8.50789 0 9.44445 0.936484 9.44445 2.09523V4.19055L7.34922 4.19047ZM7.34922 5.25398C8.50797 5.25398 9.44445 6.19047 9.44445 7.34922C9.44445 8.50797 8.50797 9.44445 7.34914 9.44445H2.09531C0.936484 9.44445 0 8.50797 0 7.34914C0 6.19055 0.936484 5.25398 2.09523 5.25398H7.34922Z"
        fill="#36C5F0"
      />
      <path
        d="M15.7461 7.34922C15.7461 6.19047 16.6826 5.25391 17.8412 5.25391C18.9999 5.25391 19.9366 6.19047 19.9366 7.34922C19.9366 8.50797 19 9.44445 17.8412 9.44445H15.7461V7.34922ZM14.6984 7.34922C14.6984 8.50797 13.7619 9.44445 12.6031 9.44445C11.4445 9.44445 10.508 8.50797 10.508 7.34914V2.09531C10.508 0.936484 11.4445 0 12.6031 0C13.7618 0 14.6984 0.936484 14.6984 2.09523L14.6984 7.34922Z"
        fill="#2EB67D"
      />
      <path
        d="M12.6031 15.7461C13.7619 15.7461 14.6984 16.6826 14.6984 17.8412C14.6984 18.9999 13.7619 19.9366 12.6031 19.9366C11.4445 19.9366 10.508 19 10.508 17.8412V15.7461H12.6031ZM12.6031 14.6984C11.4445 14.6984 10.508 13.7619 10.508 12.6031C10.508 11.4445 11.4444 10.508 12.6032 10.508H17.8571C19.0159 10.508 19.9524 11.4444 19.9524 12.6032C19.9524 13.7619 19.0159 14.6984 17.8571 14.6984H12.6031Z"
        fill="#ECB22E"
      />
    </svg>
  );
}

const connectors = [
  { name: "Gmail", description: "Email, inbox, and contacts", Icon: GmailIcon },
  {
    name: "Google Drive",
    description: "Files, folders, cloud storage",
    Icon: GoogleDriveIcon,
  },
  {
    name: "Canva",
    description: "Design and collaborate visually",
    Icon: CanvaIcon,
  },
  {
    name: "Microsoft 360",
    description: "Docs, sheets, cloud storage",
    Icon: Microsoft360Icon,
  },
  { name: "Figma", description: "Sync files and team designs", Icon: FigmaIcon },
  {
    name: "Notion",
    description: "Search and update workspaces",
    Icon: NotionIcon,
  },
  { name: "Linear", description: "Track issues and sprints", Icon: LinearIcon },
  {
    name: "Miro",
    description: "Boards and team whiteboards",
    Icon: MiroIcon,
  },
  {
    name: "Google Calendar",
    description: "Sync meetings and events",
    Icon: GoogleCalendarIcon,
  },
  {
    name: "Slack",
    description: "Channels, messages, team chats",
    Icon: SlackIcon,
  },
];

export default function Dialog08() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" className="cursor-pointer" />}>
        Add Connector
      </DialogTrigger>
      <DialogContent className="gap-6 sm:max-w-3xl">
        <DialogHeader className="flex-row items-center justify-between gap-4 space-y-0">
          <div className="space-y-1">
            <DialogTitle>Connectors</DialogTitle>
            <DialogDescription>Choose one source to connect</DialogDescription>
          </div>
        </DialogHeader>
        <div className="relative w-full">
          <SearchIcon
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input placeholder="search connector..." className="h-9 pl-9" />
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">Popular</p>
          <div className="grid grid-cols-2 gap-3">
            {connectors.map(({ name, description, Icon }) => (
              <button
                key={name}
                type="button"
                className="flex items-center gap-3 rounded-xl border p-4 text-left transition-colors hover:bg-muted/50 cursor-pointer"
              >
                <div className="flex shrink-0 items-center justify-center rounded-md border p-2">
                  <Icon />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground">{name}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {description}
                  </p>
                </div>
                <PlusIcon size={20} className="shrink-0 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}