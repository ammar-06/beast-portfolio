import React from "react";
import { cn } from "@/lib/utils";

export type NavIconName = "home" | "about" | "services" | "projects" | "education" | "contact";

// Each icon is split into named parts (roof, door, lid, flap...) so the
// hover micro-animations in globals.css ("NAVBAR HOVER ANIMATION") can move them.
const iconParts: Record<NavIconName, React.ReactNode> = {
  home: (
    <>
      <path className="roof" d="M3 11 12 3.5 21 11" />
      <path d="M5.5 9.5V20h13V9.5" />
      <rect className="door" x="10" y="14.5" width="4" height="5.5" rx="0.6" />
    </>
  ),
  about: (
    <>
      <circle className="head" cx="12" cy="8" r="3.75" />
      <path className="body" d="M4.5 20.5c.9-3.9 3.9-6.1 7.5-6.1s6.6 2.2 7.5 6.1" pathLength={30} />
    </>
  ),
  services: (
    <>
      <path className="lid" d="M12 3 4 7.4l8 4.4 8-4.4z" />
      <path d="M4 7.4v9.2L12 21l8-4.4V7.4" />
      <path d="M12 11.8V21" />
    </>
  ),
  projects: (
    <>
      <rect className="page" x="7" y="3.5" width="10" height="7" rx="1" />
      <path d="M3 7.5V18.5A1.5 1.5 0 0 0 4.5 20h15a1.5 1.5 0 0 0 1.5-1.5V10a1.5 1.5 0 0 0-1.5-1.5h-7.2L10.3 6H4.5A1.5 1.5 0 0 0 3 7.5z" />
    </>
  ),
  education: (
    <>
      <g className="cap">
        <path d="M12 4.5 2.5 9 12 13.5 21.5 9z" />
        <path className="tassel" d="M21.5 9v5" />
      </g>
      <path d="M6.5 11.2v4.6c0 1.5 2.5 2.9 5.5 2.9s5.5-1.4 5.5-2.9v-4.6" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path className="flap" d="M3.8 7.2 12 12.8l8.2-5.6" />
    </>
  ),
};

export const NavIcon = ({ name, className }: { name: NavIconName; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={cn("nav-ico", `i-${name}`, "w-[18px] h-[18px] shrink-0", className)}
  >
    {iconParts[name]}
  </svg>
);
