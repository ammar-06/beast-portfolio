# BRAND.md: Ammar Ahmad Portfolio

Design system and brand rules for **https://ammar-ahmad.vercel.app** (repo: `ammar-06/beast-portfolio`).
Everything here comes from the live code. Class strings are exact copies, so reuse them as they are.

---

## 0. Instructions for AI assistants (read first)

You are editing a **Next.js + Tailwind CSS v4** portfolio. When you add or change anything:

1. **Dark only.** The base is near-black (`#000` / `#050505` / `#0a0a0a`). Never add light sections, white backgrounds or a light mode.
2. **One brand accent: the blue → cyan gradient.** Everything else is white plus the `zinc` greys. Other hues are only for meanings (section 2.4) or per-item accents (section 2.5).
3. **Headings are two-tone:** white words followed by one gradient accent word or phrase.
4. **The primary button is a white pill with black text.** Never make a solid blue button.
5. **Cards are dark translucent glass:** `bg-[#111111]/60 backdrop-blur-md border border-zinc-800 rounded-3xl`.
6. **Colour is light, not paint.** Use colour for text, borders, glows and faint tints (`/5` to `/20` opacity). Never fill large areas with solid colour.
7. **Inter is the only font.** The navbar links also use `font-mono`. Don't add fonts.
8. **Use Tailwind's default palette names** (`blue-500`, `zinc-800`). Don't invent hex values, except the dark surface hexes listed in section 2.1.
9. **Homepage sections must stay `bg-transparent`** so the particle background shows through.
10. **Motion is subtle (Framer Motion):** fade in with a 20–30px rise on scroll, a small lift on hover, ~0.5s `easeOut`.
11. **Return complete, working code** with the file path. Keep the existing imports, the `"use client"` directive and the `cn()` helper usage.

---

## 1. Tech context

| Thing | Detail |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | **Tailwind CSS v4**. There is **no `tailwind.config.js`**. If a custom token is truly needed, add it in an `@theme { }` block in `app/globals.css` |
| Animation | `framer-motion` v12 |
| Icons | `lucide-react` (plus a custom inline Upwork SVG) |
| Background | `@tsparticles/react` + `@tsparticles/slim` (`MotionBackground.tsx`) |
| Card tilt | `react-tilt` (project cards only) |
| Forms | Contact form writes to Firebase Firestore, collection `contacts` |
| Class helper | `cn()` from `@/lib/utils` (clsx + tailwind-merge) |
| Deploy | Push to `main` on GitHub → Vercel auto-deploys to production |

> ⚠️ `components.json` (shadcn) exists, but **no shadcn theme variables are defined**. Classes like `bg-primary`, `text-muted-foreground`, `border-border`, `bg-background` **will not work**. Use raw Tailwind colours.

---

## 2. Colour palette

### 2.1 Surfaces (backgrounds)

| Role | Class / value | Hex | Used in |
|---|---|---|---|
| Page base | `bg-black` | `#000000` | `<body>` in `layout.tsx` |
| Canvas | `#050505` | `#050505` | Particle background; "Or connect via social" divider label |
| Surface | `bg-[#0a0a0a]` | `#0a0a0a` | Hero scrolled state, project detail page, scrollbar track |
| Card | `bg-[#111111]/60 backdrop-blur-md` | `#111111` @ 60% | Every card |
| Card hover | `hover:bg-[#161616]/80` (projects) · `hover:bg-[#151515]/80` (certs) | | Card hover state |
| Inset / well | `bg-zinc-950` | `#09090b` | Icon boxes, tech chips, image wells |
| Field / subtle | `bg-zinc-900/50` → `hover:bg-zinc-900` | `#18181b` | Inputs, social buttons |
| White glass | `bg-white/5` → `hover:bg-white/10` | | Skill tiles, small icon chips |
| Navbar | `bg-black/50 backdrop-blur-md` | | Floating pill navbar |
| Mobile menu | `bg-black/90 backdrop-blur-2xl` + `bg-gradient-to-b from-blue-900/20 to-transparent` | | Fullscreen mobile overlay |

### 2.2 Brand accent: blue → cyan

| Name | Tailwind | Hex (approx.) | Role |
|---|---|---|---|
| Blue 400 | `blue-400` | `#60a5fa` | Eyebrow labels, links, small icons, soft gradient start |
| **Blue 500** | `blue-500` | `#3b82f6` | **Core brand colour.** Focus rings, dots, underline bars, primary gradient start |
| Blue 600 | `blue-600` | `#2563eb` | Progress bar start |
| Cyan 300 | `cyan-300` | `#67e8f9` | Soft gradient end |
| **Cyan 400** | `cyan-400` | `#22d3ee` | **Primary gradient end** |
| Sky 500 | `#0ea5e9` | `#0ea5e9` | Particle dots (background) |
| Blue 900 | `blue-900/10` – `/20` | `#1e3a8a` | Ambient glows, tag backgrounds |
| Blue 100 / 200 | `blue-100`, `blue-200` | `#dbeafe` / `#bfdbfe` | Card title hover, tag text |

**Gradients**

| Name | Classes | Use |
|---|---|---|
| **Primary** | `bg-gradient-to-r from-blue-500 to-cyan-400` | Accent word in section headings, hero surname, underline bar |
| Soft | `bg-gradient-to-r from-blue-400 to-cyan-300` | Subtitles, smaller accent text ("Powered by AI.", "AI Engineer") |
| Progress bar | `bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500` | 3px scroll progress bar at the top |
| *Exception* | `from-blue-400 to-purple-500` | Only on About's "Into Order." Don't reuse it elsewhere |

**Gradient text recipe:**
```
text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400
```

**Glows**

| Name | Value |
|---|---|
| Card spotlight (follows the mouse) | `radial-gradient(600px circle at X Y, rgba(59,130,246,0.15), transparent 40%)` |
| Ambient blob | `absolute w-[500px] h-[500px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none` |
| Blue dot glow | `shadow-[0_0_10px_rgba(59,130,246,0.5)]` |
| White button glow | `hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]` |
| Navbar CTA glow | `shadow-[0_0_10px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.6)]` |

### 2.3 Neutrals (text and borders)

| Role | Class | Hex |
|---|---|---|
| Headings | `text-white` | `#ffffff` |
| Emphasis inside body text | `text-zinc-200` | `#e4e4e7` |
| Secondary text, chips | `text-zinc-300` | `#d4d4d8` |
| **Body text** | `text-zinc-400` | `#a1a1aa` |
| Muted / meta | `text-zinc-500` | `#71717a` |
| Faint / placeholder | `text-zinc-600` | `#52525b` |
| **Default border** | `border-zinc-800` | `#27272a` |
| Hover border | `border-zinc-700` → `border-zinc-600` | `#3f3f46` / `#52525b` |
| Border on glass | `border-white/10` | |
| Section separator | `h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent` | |

> Use **`zinc`** in new work. `gray-*` appears only in older Hero and About code.

### 2.4 Semantic colours (meaning-based)

| Meaning | Colour | How it's used |
|---|---|---|
| Problem / pain point | `red-400` `#f87171`, border `red-500/30`, hover tint `rgba(239,68,68,0.05)` | "The Problem" blocks |
| Solution / brand | `blue-400`, border `blue-500/30`, hover tint `rgba(59,130,246,0.05)` | "My Solution" / "The Solution" blocks |
| Success / available | `green-500` `#22c55e` | Pulsing "available" dot, "Message Sent" state |
| Awards / credentials | `purple-400` `#c084fc` | Award icon in Certifications |
| Energy / highlight | `yellow-400` `#facc15` | "My Arsenal" icon; skill tile hover border plus glow `rgba(250,204,21,0.2)` |
| LinkedIn (hover only) | `#0077b5` | Social icon hover |
| Upwork (hover only) | `#14a800` | Social icon hover |

### 2.5 Per-item accent colours

**Skill icons (About → "My Arsenal"):** each skill's icon has its own colour inside a `bg-black/50` chip:
LangChain `emerald-400` · LangGraph `rose-400` · n8n `red-400` · Multi-Agent `blue-400` · Agentic Workflows `purple-400` · Webhooks `orange-400` · Prompt Eng. `green-400` · RAG `cyan-400` · CRM `indigo-400` · Python `yellow-400` · Vector DBs `teal-400` · Git `white` · Jira `blue-500` · Slack `pink-400`.

**Projects (`app/data/projectsData.ts`):** each project has two gradient fields:
- `gradient`: the blurred hover blob, always at **/20** opacity
- `textGradient`: the tagline text, at **-400** shades

| Project | `gradient` | `textGradient` |
|---|---|---|
| Intelligent Fleet Dispatcher | `from-blue-500/20 to-cyan-500/20` | `from-blue-400 to-cyan-400` |
| Autonomous AI Lead Qualifier | `from-violet-500/20 to-purple-500/20` | `from-violet-400 to-purple-400` |
| AI Powered Email Assistant | `from-emerald-500/20 to-green-500/20` | `from-emerald-400 to-green-400` |
| CISNR Voice-Activated RAG Agent | `from-orange-500/20 to-red-500/20` | `from-orange-400 to-red-400` |

For a **new project**, pick an unused pair that follows the same pattern, e.g.
`from-pink-500/20 to-rose-500/20` + `from-pink-400 to-rose-400`, or
`from-amber-500/20 to-yellow-500/20` + `from-amber-400 to-yellow-400`, or
`from-indigo-500/20 to-sky-500/20` + `from-indigo-400 to-sky-400`.

---

## 3. Typography

- **Font:** Inter (`next/font/google`, `latin`), applied to `<body>` in `app/layout.tsx`.
- **Mono:** `font-mono` is used **only** for the desktop navbar links (the phone menu uses Inter).
- **Weights:** `font-black` (900) for section headings · `font-extrabold` (800) for the hero name · `font-bold` (700) for card titles and buttons · `font-medium` (500) for nav, tags and labels.

| Element | Classes |
|---|---|
| Hero name (video view) | `hero-name text-5xl md:text-8xl lg:text-[7rem] font-extrabold text-white leading-[1.1] tracking-tight drop-shadow-xl`. On landscape screens `.hero-name` (in `globals.css`) shrinks it so it ends before the face |
| Hero name (scrolled view) | `text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold uppercase tracking-tighter leading-none` |
| **Section heading (H2)** | `text-4xl md:text-5xl font-black text-white` |
| Detail page title (H1) | `text-4xl md:text-6xl font-black text-white leading-tight` |
| Card title (H3) | `text-2xl font-bold text-white` (project cards use `text-3xl`) |
| Column heading (H3 with icon) | `text-2xl font-bold text-white flex items-center gap-2` |
| Hero sub-headline | `text-xl md:text-3xl font-bold text-gray-200 leading-tight` |
| **Eyebrow label** | `text-sm font-bold uppercase tracking-widest` + `text-blue-400` (or `text-red-400` for problems) |
| Card tagline | `text-sm font-bold uppercase tracking-wider` + gradient text |
| Section intro paragraph | `text-zinc-400 text-lg max-w-2xl` |
| Body | `text-base md:text-lg text-zinc-400 leading-relaxed` |
| Card body | `text-sm text-zinc-400 leading-relaxed` |
| Form label | `text-xs font-medium text-zinc-400 uppercase tracking-wider ml-1` |
| Meta / tiny | `text-xs text-zinc-500` · `text-[10px] text-zinc-500` |
| Divider label | `text-[10px] uppercase tracking-widest font-bold text-zinc-600` |
| Nav link | `font-mono text-[13px] font-medium text-zinc-300`; active section `text-blue-400` |

**Two-tone heading pattern:** use this for every section heading:
```tsx
<h2 className="text-4xl md:text-5xl font-black text-white mb-6">
  Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">Projects</span>
</h2>
```
Inside body text, highlight key phrases with `<span className="text-zinc-200">…</span>` or `<strong className="text-white">…</strong>`.

---

## 4. Layout and spacing

| Thing | Value |
|---|---|
| Container (standard) | `max-w-6xl mx-auto px-6`: Services, Projects |
| Container (wide) | `max-w-7xl mx-auto px-6` (About adds `md:px-12 lg:px-20`): About, Certifications |
| Container (reading) | `max-w-4xl mx-auto`: project detail page |
| Container (form) | `max-w-lg mx-auto`: Contact |
| Section padding | `py-24` to `py-32` desktop; `py-16` / `py-20` on mobile (`py-20 md:py-32`) |
| Below section header | `mb-16` to `mb-20` |
| Card grid gap | `gap-8` |
| Small tile gap | `gap-4` (social buttons `gap-3`) |
| Two-column gap | `gap-12` to `gap-16` |
| Card padding | `p-8` (large) · `p-4` (small) |
| Breakpoints | Tailwind defaults. The main switch is **`md` (768px)**. The Hero also has a JS `isMobile` (<768px) branch with a stacked layout |
| z-index scale | background `-10` · content `10`–`20` · navbar `50` · mobile menu `60` · progress bar `100` |

**Section skeleton:** copy this for any new homepage section:
```tsx
<section id="new-section" className="py-24 md:py-32 bg-transparent relative overflow-hidden">
  {/* Separator line */}
  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
  {/* Optional ambient glow */}
  <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />

  <div className="max-w-6xl mx-auto px-6 relative z-10">
    <div className="mb-20">
      <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
        Plain Words <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">Accent</span>
      </h2>
      <p className="text-zinc-400 text-lg max-w-2xl">
        Short intro line with a <span className="text-zinc-200">highlighted phrase</span>.
      </p>
    </div>
    {/* content grid */}
  </div>
</section>
```
Then add it to `app/page.tsx` and, if it needs a nav link, to the `navItems` array in `Navbar.tsx` (`{ name: "…", link: "/#new-section" }`).

---

## 5. Shape: radius, borders and shadows

| Element | Radius |
|---|---|
| Buttons, navbar, pills, tags, badges | `rounded-full` |
| Large cards (services, projects, contact form, architecture block) | `rounded-3xl` |
| Small cards, inputs, skill tiles, form submit, social buttons | `rounded-xl` |
| Large icon box | `rounded-2xl` |
| Small icon chip | `rounded-lg` |
| Tech stack chip | `rounded-md` (cards) · `rounded-lg` (detail page) |

- Borders are always 1px (`border`). The only exception is the accent left rule, `border-l-2`.
- **No generic drop shadows.** Depth comes from glows, glass blur and border contrast. (`shadow-lg` / `shadow-2xl` appear only on the navbar and the contact card.)

---

## 6. Components (copy-paste)

### 6.1 Buttons

All hero buttons share this base, and each has a fill that sweeps in from the left on hover:
```
relative group overflow-hidden flex items-center justify-center gap-2 px-8 h-14 rounded-full font-bold transition-all duration-300 w-full sm:w-auto
```

**Primary (white):** the main call to action
```tsx
<a href="#projects" className="relative group overflow-hidden flex items-center justify-center gap-2 px-8 h-14 rounded-full font-bold transition-all duration-300 w-full sm:w-auto bg-white text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
  <div className="absolute inset-0 bg-gray-200 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out z-0 pointer-events-none" />
  <span className="relative z-10 flex items-center gap-2">
    View My Work
    <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
  </span>
</a>
```

**Secondary (outline white):** sweep `bg-white/10`
```
text-white border border-white/20 hover:border-white/40
```

**Tertiary (outline zinc):** sweep `bg-zinc-800`
```
text-zinc-300 border border-zinc-700 hover:text-white hover:border-zinc-500
```

**Small navbar CTA:**
```
bg-white text-black pl-3.5 pr-3 py-1.5 rounded-full text-[13px] font-bold shadow-[0_0_10px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.6)] transition-shadow duration-300
```
(a `motion.a` with `whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}`)

**Form submit (full width):**
```
w-full flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl font-bold text-lg hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] active:scale-[0.98] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed
```

**Social / ghost button:**
```
flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-white text-sm border border-zinc-700 bg-zinc-900/50 hover:bg-zinc-800 hover:border-zinc-500 transition-all duration-300 group
```
Blue-tinted variant (LinkedIn): `hover:bg-blue-500/10 hover:border-blue-500/50 hover:text-blue-400`

### 6.2 Card (SpotlightCard)

`app/components/ui/SpotlightCard.tsx` adds a blue spotlight that follows the mouse. Wrap every large card in it:
```tsx
<SpotlightCard className="group p-8 h-full rounded-3xl bg-[#111111]/60 backdrop-blur-md border border-zinc-800 hover:border-zinc-700 transition-colors">
  <div className="relative z-10">…</div>
</SpotlightCard>
```
Project cards also use `react-tilt` (max 15°, scale 1.02) and a hidden gradient blob that fades in on hover:
```tsx
<div className={cn("absolute -right-20 -top-20 w-64 h-64 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br", project.gradient)} />
```

**Small card** (certificates):
```
bg-[#111111]/60 backdrop-blur-md border border-zinc-800 rounded-xl p-4 h-full hover:border-blue-500/50 hover:bg-[#151515]/80 transition-colors cursor-pointer flex flex-col
```

**Glass tile** (skills):
```
p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-4 group cursor-default
```

### 6.3 Tags, chips and badges

| Type | Classes |
|---|---|
| Service tag (blue pill) | `px-3 py-1 text-xs font-medium text-blue-200 bg-blue-900/10 border border-blue-900/20 rounded-full` |
| Tech chip | `px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-950 border border-zinc-800 rounded-md` |
| "+N more" chip | `px-3 py-1.5 text-xs font-medium text-zinc-500 bg-zinc-950 border border-zinc-900 rounded-md` |
| Date chip | `text-xs text-zinc-500 bg-zinc-900 px-2 py-1 rounded border border-zinc-800` |
| Status badge | `inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium uppercase tracking-wider` + dot `w-2 h-2 rounded-full bg-green-500 animate-pulse` |

### 6.4 Icon boxes

- Large: `w-14 h-14 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center` with the icon at `w-7 h-7 text-white group-hover:text-blue-400`
- Small: `p-2 rounded-lg bg-white/5 border border-white/10` with the icon at `w-5 h-5 text-zinc-300`

### 6.5 Form inputs

```
w-full bg-zinc-900/50 border border-zinc-800 text-white rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 hover:border-zinc-600 hover:bg-zinc-900 transition-all duration-300 placeholder:text-zinc-600
```
Leading icon: `absolute left-4 top-3.5 w-5 h-5 text-zinc-500 group-focus-within/input:text-blue-500 transition-colors` (the wrapper div has `relative group/input`).

### 6.6 Problem / Solution blocks

A left-ruled block that nudges right and tints on hover:
```tsx
<motion.div
  className="pl-6 border-l-2 border-blue-500/30 rounded-r-xl pr-4 py-2 cursor-default"
  initial={{ x: 0, backgroundColor: "rgba(0,0,0,0)" }}
  whileHover={{ scale: 1.02, x: 10, backgroundColor: "rgba(59, 130, 246, 0.05)", borderLeftColor: "#3b82f6" }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
>
  <h4 className="text-blue-400 font-bold text-sm tracking-widest uppercase mb-2">My Solution</h4>
  <p className="text-gray-400 text-lg leading-relaxed">…</p>
</motion.div>
```
For the red "Problem" version, swap in `border-red-500/30`, `rgba(239, 68, 68, 0.05)`, `#f87171` and `text-red-400`.

### 6.7 Timeline (Education)

The line is `relative border-l border-zinc-800 ml-3 space-y-12` and each item is `relative pl-8`. The dot:
```
absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]
```

### 6.8 Navbar

Small and minimal, so it never sits on the face in the hero video. It hides when you scroll down and comes back when you scroll up.
- **lg and up (1024px+):** a glass pill at the top right, centred once you scroll past the hero. Container: `fixed top-4 lg:right-6 border border-white/[0.1] rounded-full bg-black/50 backdrop-blur-md shadow-lg p-1`
- Links: `nav-item inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full font-mono text-[13px] font-medium`. From **1440px** each label has an animated icon in front of it (`app/components/ui/NavIcons.tsx`, `w-[15px] h-[15px]`). Below 1440px the icons are hidden so the bar stays short enough to clear the head.
- Bar items: Home, About, Services, Education, Contact. "Projects" has `inBar: false`, so it appears only in the phone/tablet menu (the hero's "View My Work" button also goes to it).
- **Active section** (tracked while scrolling): `text-blue-400`.
- **Hover** (the CSS is in `globals.css` under "NAVBAR HOVER ANIMATION"):
  1. A `blue-500/15` highlight pill glides to the hovered link.
  2. The label's letters roll up one after another (10ms stagger) to reveal a `blue-400` copy.
  3. The icon turns blue and plays a small animation: the roof drops in, the body draws, the box lid pops, the cap tips and the tassel swings, the envelope opens.
- CTA: a white pill, "Let's Talk ↗" (`pl-3.5 pr-3 py-1.5 text-[13px] font-bold`), with the same letter roll.
- **Below lg (phones, tablets):** only a 42px round glass menu button at `top-4 right-4`. It opens the fullscreen menu, which lists every link, Projects included. Don't add anything else up there: on a phone the head fills the screen's width.
- **Phone/tablet menu** (built from the menu mockup; CSS in `globals.css` under "MOBILE MENU"):
  - Background `#010615` (deep navy, not black) with two blue light streaks, top-left and bottom-right, drawn as an SVG plus soft radial glows.
  - A centred column of rows, left-aligned, each an icon then a label, in **Inter** (not mono). Inactive: weight 450, label `#c6cedf`, icon `#bdc6dc`.
  - The active row is a glass pill, a gradient from `#00326e` to `#011834` lit from below. It has a bright cyan bar (`#1fe2ff`) inside its left end and a 1px outline running from cyan (bottom-left) to dim blue (top-right). Label white, weight 700; icon `#0ad4f5`.
  - A white "Let’s Talk ↗" pill (`#f3f5fa`, text `#05070d`, soft blue glow) under the list.
  - Close button: a 42px circle, `#070b18` with a `#283144` border, in the same spot as the menu button.
  - Every size is in `em` of the label size, which is `clamp(14px, min(6.2vw, 3.6dvh), 30px)`. So it is ~24px on a typical phone, shrinks on small or sideways phones, and tops out at 30px on tablets. Change proportions there, not with fixed px.
  - While open, the page behind can't scroll, and Escape closes it.
- **Rule:** before making the navbar bigger, check it against the hero video on a 1280×585 and a 1514×730 screen. The top of the hair is ~7% down the video and spans ~41–61% of its width.
- To add a link: add `{ id, name, link }` to `navItems` in `Navbar.tsx`, then add a matching icon to `NavIcons.tsx`.

### 6.9 Accent underline bar

Under a heading:
```tsx
<motion.div initial={{ width: 0, opacity: 0 }} whileInView={{ width: 80, opacity: 1 }} className="h-1 bg-blue-500 rounded-full" />
```

---

## 7. Motion

All animation uses **Framer Motion**. The feel is smooth, quick and subtle. Nothing bounces wildly.

| Pattern | Settings |
|---|---|
| Scroll-in (default) | `initial={{ opacity: 0, y: 30 }}` → `whileInView={{ opacity: 1, y: 0 }}`, `transition={{ duration: 0.5, ease: "easeOut" }}` |
| Stagger in a list | `delay: index * 0.1` |
| Viewport | `viewport={{ once: false, margin: "-50px" }}` (re-animates when scrolling back). The Contact section uses `once: true` |
| Side entrance (2-column) | left column `x: -50`, right column `x: 50`, `duration: 0.8` |
| Card hover lift | `whileHover={{ y: -5, transition: { duration: 0.2 } }}` |
| Button hover / tap | `whileHover={{ scale: 1.05 }}`, `whileTap={{ scale: 0.9 }}` |
| Interactive blocks | `transition={{ type: "spring", stiffness: 300, damping: 20 }}` |
| CSS hover timings | colours `duration-300` · button fill sweep `duration-500 ease-out` · glow blobs `duration-700` |
| Navbar | hides on scroll down, shows on scroll up; from lg up it centres itself after 50% of the viewport height; hover = gliding pill + letter roll + icon animation (section 6.8) |
| Signature effects | Typewriter loop on the hero name · nav letter roll and animated icons · tilt on project cards · mouse spotlight on cards · grayscale → colour on certificate images · interactive particles (repulse on hover, push on click) |

Shared easing constant that many files define:
```ts
const lightAnim = { duration: 0.5, ease: "easeOut" };
```

**Don't:** use long durations (>1s) on UI, big rotations, bouncy springs on text, or autoplaying sound.

---

## 8. Iconography

- Library: **`lucide-react`** only (the Upwork logo is the one exception, as a custom inline SVG in `Hero.tsx` and `Contact.tsx`).
- Default size `w-5 h-5`; small `w-4 h-4`; icon-box `w-7 h-7`; decorative background icon `w-24 h-24` at `opacity-5`.
- Default colour is `text-zinc-400` or `text-white`, turning blue (`text-blue-400`) or white on hover.
- `ArrowUpRight` marks outbound or "view more" links and moves up and right on hover (`group-hover:-translate-y-1 group-hover:translate-x-1`).
- Inside a row of text, put the icon before the label with `gap-2`.

---

## 9. Imagery and media

- **Hero video** (`/hero-video.mp4`): full-bleed `object-cover object-top` (anchored to the top so wide screens crop the desk, not the hair) under a `bg-black/20 md:bg-black/40` overlay. The round play/pause button sits **under the name** (not over the face): `w-16 h-16 md:w-20 md:h-20 rounded-full bg-black/30 backdrop-blur-md border border-white/40`. Upright screens put the name block at the bottom (under the beard); landscape screens centre it vertically beside the face. Keep the centre and the top middle of the video clear, because that's where the face and hair are.
- **Founder video** (desktop only, `/hero-founder.mp4`): `brightness-75`, faded in from the left with `mask-image: linear-gradient(to right, transparent 0%, black 25%)`, and faded out at the bottom to `#0a0a0a`.
- **Certificate images** are `grayscale` by default and turn to full colour plus `scale-105` on hover.
- **Texture:** a 3% noise overlay sits on top of the particles.
- New images should be dark, high-contrast and moody. Avoid bright white backgrounds. Fade any edge that meets the page into the dark background.

---

## 10. Voice and copy

**Persona:** Ammar Ahmad, AI Engineer focused on agentic AI, n8n orchestration and RAG systems.

- **Tone:** confident, technical and focused on outcomes. Write in the first person ("I build…", "I architect…").
- **Key vocabulary:** agentic, autonomous, orchestration, workflows, RAG, multi-agent, self-healing, context-aware, ROI, scale.
- **Headlines:** short and punchy, in two parts, with the last word or phrase in the gradient. Examples: "Turning Data Chaos / Into Order.", "Technical **Services**", "Let's Work **Together**", "Orchestrating Autonomous Workflows. / **Powered by AI.**"
- **Structure:** frame work as **Problem → Solution** (red → blue).
- **Button labels:** Title Case, 2–3 words: "View My Work", "Contact Me", "Download CV", "Let's Talk", "Submit Request".
- **Eyebrows / labels:** UPPERCASE with wide tracking: "THE PROBLEM", "MY SOLUTION".
- **Dates:** `Mon YYYY - Mon YYYY` (e.g. `Dec 2024 - Jun 2026`).
- **Avoid:** emojis in the UI, exclamation-heavy hype, and vague filler ("passionate about technology"). Name the real tools instead (n8n, LangGraph, Pinecone, Gemini).

**Brand links:** LinkedIn `https://www.linkedin.com/in/ammar-ahmad2408/` · Upwork `https://www.upwork.com/freelancers/~0196c931ce0a2a9851` · CV `/Ammar_Ahmad_CV.pdf`

---

## 11. File map: where to change what

| To change… | Edit |
|---|---|
| Site title / meta description | `app/layout.tsx` (`metadata`) |
| Global CSS, scrollbar, custom theme tokens | `app/globals.css` |
| Section order on the homepage | `app/page.tsx` |
| Navbar links / CTA | `app/components/shared/Navbar.tsx` (`navItems`) |
| Navbar icons | `app/components/ui/NavIcons.tsx` (their animations: `globals.css` → "NAVBAR HOVER ANIMATION") |
| Particle background colours / density | `app/components/shared/MotionBackground.tsx` |
| Hero (video, name, tagline, buttons) | `app/components/blocks/Hero.tsx` |
| About text + skills grid | `app/components/blocks/About.tsx` (`skills` array) |
| Services | `app/components/blocks/Services.tsx` (`services` array) |
| Project cards list (homepage) | `app/components/blocks/Projects.tsx` |
| **Project content** (title, stack, problem, solution, features, colours) | **`app/data/projectsData.ts`** |
| Project detail page layout | `app/projects/[slug]/page.tsx` |
| **Education + certificates content** | **`app/data/certificationsData.ts`** (images go in `/public`) |
| Certifications layout | `app/components/blocks/Certifications.tsx` |
| Contact form, socials, footer | `app/components/blocks/Contact.tsx` |
| Card spotlight effect | `app/components/ui/SpotlightCard.tsx` |
| Scroll progress bar | `app/components/ui/ProgressBar.tsx` |
| Favicon (white "A" on black) | `app/icon.tsx` |
| Static files (videos, images, CV) | `public/` |

---

## 12. Site-wide behaviour (keep it)

- Text selection is **disabled** site-wide (`user-select: none`), except in `input` and `textarea`.
- Images can't be dragged.
- Scroll position resets to the top on load (`ScrollFix.tsx`).
- Smooth scrolling for anchor links (`scroll-smooth`).
- Dark custom scrollbar: track `#0a0a0a`, thumb `#333`, hover `#555`.

---

## 13. Known quirks (don't copy them)

- Hero and About mix in `gray-*`. Use `zinc-*` for new code.
- The particle colour comment says "cyan-500", but `#0ea5e9` is actually Tailwind `sky-500`.
- Some files start with `// @ts-nocheck`. Don't add it to new files.

---

## 14. Checklist before shipping a change

- [ ] Background is dark, and homepage sections are `bg-transparent`
- [ ] The only accent is the blue → cyan gradient (plus allowed semantic colours)
- [ ] The section heading uses the two-tone pattern
- [ ] Cards use the glass card classes plus `SpotlightCard`
- [ ] The primary CTA is a white pill
- [ ] Radii match section 5 (`full` / `3xl` / `xl`)
- [ ] Text colours come from the zinc scale in section 2.3
- [ ] Scroll-in animation is `opacity 0 → 1, y 30 → 0, 0.5s easeOut`
- [ ] Responsive at `md` (768px); checked on mobile
- [ ] No shadcn token classes (`bg-primary`, etc.) and no new fonts
- [ ] `npm run build` passes locally before pushing to `main` (a push goes live on Vercel)
