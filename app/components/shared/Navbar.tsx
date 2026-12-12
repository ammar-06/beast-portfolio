"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NavIcon, type NavIconName } from "../ui/NavIcons";

// inBar: false = only in the mobile menu, not in the compact desktop bar
type NavItem = { id: NavIconName; name: string; link: string; inBar?: boolean };

// THIS IS THE LIST OF LINKS (id = which icon to show + which section it tracks)
const navItems: NavItem[] = [
  { id: "home", name: "Home", link: "/" },
  { id: "about", name: "About", link: "/#about" },
  { id: "services", name: "Services", link: "/#services" },
  { id: "projects", name: "Projects", link: "/#projects", inBar: false },
  { id: "education", name: "Education", link: "/#certifications" },
  { id: "contact", name: "Contact", link: "/#contact" },
];

const LINKEDIN_URL = "https://www.linkedin.com/in/ammar-ahmad2408/";

// Returns the section currently under the top ~35% of the screen ("home" while in the hero)
const getActiveSection = (): NavIconName => {
  const { innerHeight, scrollY } = window;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) return "contact";

  const marker = innerHeight * 0.35;
  let current: NavIconName = "home";
  for (const item of navItems) {
    const sectionId = item.link.split("#")[1];
    if (!sectionId) continue;
    const el = document.getElementById(sectionId);
    if (el && el.getBoundingClientRect().top <= marker) current = item.id;
  }
  return current;
};

// Letters roll up one after another on hover, revealing a blue copy (see .nav-roll in globals.css)
const RollText = ({ text }: { text: string }) => (
  <>
    <span className="sr-only">{text}</span>
    <span className="nav-roll" aria-hidden="true">
      {text.split("").map((char, i) => (
        <span key={i} className="nav-roll-l" style={{ "--i": i } as React.CSSProperties}>
          {char}
        </span>
      ))}
    </span>
  </>
);

const Navbar = () => {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [isCentered, setIsCentered] = useState(false);
  const [activeSection, setActiveSection] = useState<NavIconName>("home");

  const pillRef = useRef<HTMLSpanElement>(null);
  const pillShown = useRef(false);

  // Home page: highlight the section in view. Project pages: highlight "Projects".
  const activeId: NavIconName | null =
    pathname === "/" ? activeSection : pathname.startsWith("/projects") ? "projects" : null;

  useMotionValueEvent(scrollY, "change", (current) => {
    const direction = current - (scrollY.getPrevious() ?? 0);

    // Centre the navbar once we've scrolled past the hero video
    setIsCentered(current > window.innerHeight * 0.5);
    // Hide on scroll down, show on scroll up (always shown near the top)
    setVisible(current < 50 || direction < 0);

    if (pathname === "/") setActiveSection(getActiveSection());
  });

  // --- SLIDING HIGHLIGHT PILL ---
  // On first hover it appears in place; after that it glides from link to link.
  const movePill = (target: HTMLElement) => {
    const pill = pillRef.current;
    if (!pill) return;
    const firstShow = !pillShown.current;

    if (firstShow) pill.style.transition = "opacity 0.2s ease";
    pill.style.width = `${target.offsetWidth}px`;
    pill.style.transform = `translateX(${target.offsetLeft}px)`;
    pill.style.opacity = "1";

    if (firstShow) {
      void pill.offsetWidth; // apply the jump instantly before re-enabling the glide
      pill.style.transition = "";
      pillShown.current = true;
    }
  };

  const hidePill = () => {
    if (pillRef.current) pillRef.current.style.opacity = "0";
    pillShown.current = false;
  };

  // While the menu is open: stop the page behind it scrolling, and close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    // "Home" on the home page: smooth-scroll to the top instead of re-navigating
    if (item.id === "home" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* --- MAIN NAVBAR --- */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          // Below lg it is only a small round menu button in the corner (the head fills a
          // phone's width, so anything wider would sit on the hair). From lg up: the full bar,
          // which moves to the centre once the hero is scrolled past.
          "fixed top-4 right-4 z-50 transition-all duration-500",
          isCentered ? "lg:inset-x-0 lg:mx-auto lg:w-fit" : "lg:right-6",
          "border border-white/[0.1] rounded-full",
          "bg-black/50 backdrop-blur-md",
          "shadow-lg p-0.5 lg:p-1 flex items-center justify-between gap-1"
        )}
      >
        {/* 1. LINKS (lg and up) */}
        <div
          className="relative hidden lg:flex items-center"
          onPointerLeave={hidePill}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) hidePill();
          }}
        >
          <span ref={pillRef} className="nav-pill" aria-hidden="true" />

          {navItems.filter((item) => item.inBar !== false).map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.link}
                onClick={(e) => handleNavClick(e, item)}
                onPointerEnter={(e) => movePill(e.currentTarget)}
                onFocus={(e) => movePill(e.currentTarget)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "nav-item inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full font-mono text-[13px] font-medium transition-colors duration-300",
                  isActive ? "text-blue-400" : "text-zinc-300"
                )}
              >
                {/* Icons from 1440px: below that the bar would be wide enough to reach the head */}
                <NavIcon name={item.id} className="w-[15px] h-[15px] hidden min-[1440px]:block" />
                <RollText text={item.name} />
              </Link>
            );
          })}
        </div>

        {/* 2. DESKTOP CTA */}
        <motion.a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="nav-cta group hidden lg:inline-flex items-center gap-1 ml-1 bg-white text-black pl-3.5 pr-3 py-1.5 rounded-full text-[13px] font-bold shadow-[0_0_10px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.6)] transition-shadow duration-300"
        >
          <RollText text="Let's Talk" />
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </motion.a>

        {/* 3. MOBILE HAMBURGER BUTTON (below lg) */}
        <button
          aria-label="Open Menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
          className="lg:hidden text-zinc-300 hover:text-white p-2 rounded-full"
        >
          <Menu className="w-5 h-5" />
        </button>
      </motion.nav>

      {/* --- PHONE / TABLET MENU (below lg) ---
          Styles: globals.css -> "MOBILE MENU". Everything there is sized in em from the
          menu's font-size, so the whole menu scales as one on any screen. */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="m-menu fixed inset-0 z-[60] overflow-hidden lg:hidden"
          >
            {/* Light streaks in the top-left and bottom-right corners (coordinates are % of the screen) */}
            <svg className="m-menu-streaks" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="mm-streak-tl" gradientUnits="userSpaceOnUse" x1="21" y1="-0.6" x2="-0.5" y2="12.6">
                  <stop offset="0" stopColor="#2f9bff" stopOpacity="0.45" />
                  <stop offset="0.45" stopColor="#38b2ff" stopOpacity="1" />
                  <stop offset="1" stopColor="#1572d8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="mm-streak-br" gradientUnits="userSpaceOnUse" x1="66" y1="100.6" x2="101" y2="86.8">
                  <stop offset="0" stopColor="#1572d8" stopOpacity="0" />
                  <stop offset="0.6" stopColor="#3cc4ff" stopOpacity="1" />
                  <stop offset="1" stopColor="#2a9df4" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              <path d="M21 -0.6 Q10.5 5 -0.5 12.6" stroke="url(#mm-streak-tl)" />
              <path d="M66 100.6 Q83.6 91.9 101 86.8" stroke="url(#mm-streak-br)" />
            </svg>

            {/* Scrolls only if the screen is too short (e.g. a phone held sideways) */}
            <div className="absolute inset-0 overflow-y-auto overscroll-contain">
              <div className="m-menu-body min-h-full flex items-center justify-center px-6 py-[4.25rem] landscape:py-5">
                <div className="m-menu-list">
                  <ul className="flex flex-col">
                    {navItems.map((item, i) => {
                      const isActive = activeId === item.id;
                      return (
                        <motion.li
                          key={item.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05 + i * 0.05, duration: 0.35, ease: "easeOut" }}
                        >
                          <Link
                            href={item.link}
                            onClick={(e) => {
                              handleNavClick(e, item);
                              setIsOpen(false);
                            }}
                            aria-current={isActive ? "true" : undefined}
                            className={cn("m-menu-item", isActive && "is-active")}
                          >
                            <NavIcon name={item.id} className="m-menu-ico" />
                            {item.name}
                          </Link>
                        </motion.li>
                      );
                    })}
                  </ul>

                  <motion.a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + navItems.length * 0.05, duration: 0.35, ease: "easeOut" }}
                    whileTap={{ scale: 0.97 }}
                    className="m-menu-cta"
                  >
                    Let&rsquo;s Talk
                    <ArrowUpRight />
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Close: same spot and size as the menu button it replaces */}
            <button
              aria-label="Close Menu"
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-10 w-[42px] h-[42px] rounded-full flex items-center justify-center bg-[#070b18] border border-[#283144] text-white hover:border-[#3b4763] transition-colors"
            >
              <X className="w-[23px] h-[23px]" strokeWidth={2} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
