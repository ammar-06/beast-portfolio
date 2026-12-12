"use client";
import React, { useRef, useState } from "react";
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
          onClick={() => setIsOpen(true)}
          className="lg:hidden text-zinc-300 hover:text-white p-2 rounded-full"
        >
          <Menu className="w-5 h-5" />
        </button>
      </motion.nav>

      {/* --- MOBILE FULLSCREEN OVERLAY --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-2xl flex flex-col items-center justify-center border-l border-white/5"
          >
            {/* Ambient Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none"></div>

            {/* CLOSE BUTTON */}
            <button
              aria-label="Close Menu"
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 text-zinc-400 hover:text-white p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            {/* VERTICAL LINKS LOOP */}
            <div className="flex flex-col items-center gap-4 w-full max-w-xs px-6 relative z-10">
              {navItems.map((item, i) => (
                <Link
                  key={item.id}
                  href={item.link}
                  onClick={(e) => {
                    handleNavClick(e, item);
                    setIsOpen(false);
                  }}
                  className="w-full"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className={cn(
                      "w-full flex items-center justify-center gap-3 py-4 text-3xl font-bold hover:text-white hover:bg-white/5 rounded-2xl transition-all duration-300 border border-transparent hover:border-white/10",
                      activeId === item.id ? "text-blue-400" : "text-zinc-400"
                    )}
                  >
                    <NavIcon name={item.id} className="w-7 h-7" />
                    {item.name}
                  </motion.div>
                </Link>
              ))}

              {/* Mobile CTA */}
              <motion.a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-6 inline-flex items-center gap-2 px-10 py-4 rounded-full bg-white text-black text-xl font-bold"
              >
                Let&apos;s Talk
                <ArrowUpRight className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
