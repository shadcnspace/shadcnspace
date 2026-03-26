"use client"
import { useState } from 'react'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const InstagramIcon = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g clipPath="url(#clip-instagram-select02)">

    </g>
    <defs>
      <clipPath id="clip-instagram-select02">
        <rect width="24" height="24" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const DribbbleIcon = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g clipPath="url(#clip-dribbble-select02)">
      <path d="M15.942 4.242C12.683 7.617 8.333 8.7 1.874 9.117m16.25 1.583c-5.517-1.175-10.117.833-13.65 5.267M7.133 2.292c3.642 5 5 7.85 6.667 14.766M18.333 10a8.333 8.333 0 1 1-16.666 0 8.333 8.333 0 0 1 16.666 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="clip-dribbble-select02">
        <rect width="20" height="20" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const FacebookIcon = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" fill="currentColor" />
  </svg>
);

const TwitterIcon = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g clipPath="url(#clip-twitter-select02)">
      <path d="M9.333 6.667 15.153 0h-1.38L8.72 5.86 4.687 0H0l6.107 8.613L0 15.333h1.38l5.347-6.04 4.28 6.04h4.687L9.333 6.667zm-1.893.78-.62-.86L1.873 1.04h2.12l3.993 5.54.62.86 5.167 7.167h-2.12l-4.214-5.84v-.32z" fill="currentColor" />
    </g>
    <defs>
      <clipPath id="clip-twitter-select02">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const socials = [
  {
    value: 'Dribbble',
    label: 'Dribbble',
    icon: DribbbleIcon,
  },
  {
    value: 'Facebook',
    label: 'Facebook',
    icon: FacebookIcon,
  },
  {
    value: 'Instagram',
    label: 'Instagram',
    icon: InstagramIcon,
  },
  {
    value: 'Twitter',
    label: 'Twitter',
    icon: TwitterIcon,
  },
]

const SelectwithIconDemo = () => {
  const [value, setValue] = useState("Dribbble")
  const selectedSocial = socials.find((s) => s.value === value)

  return (
    <div className="w-full max-w-xs space-y-2">
      <Label htmlFor="Socials" className="gap-1">
        Socials
      </Label>

      <Select value={value} onValueChange={(val) => val && setValue(val)}>
        <SelectTrigger id="Socials" className="w-full">
          <div className="flex items-center gap-2">
            {selectedSocial && <selectedSocial.icon size={16} />}
            <SelectValue />
          </div>
        </SelectTrigger>

        <SelectContent align="start" alignItemWithTrigger={false} className="data-[state=open]:slide-in-from-bottom-8 data-[state=open]:zoom-in-100 duration-400">
          {socials.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              <item.icon size={16} />
              <span className="truncate">{item.label}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default SelectwithIconDemo
