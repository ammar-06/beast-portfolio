# BRAND.md: Ammar Ahmad Portfolio

Design system and brand rules for **https://ammar-ahmad.vercel.app** (repo: `ammar-06/beast-portfolio`).
Everything here comes from the live code. Class strings are exact copies, so reuse them as they are.

---

## 0. Instructions for AI assistants (read first)

You are editing a **Next.js + Tailwind CSS v4** portfolio. When you add or change anything:

1. **Light theme (Kora.X palette).** Every colour is a CSS variable in `app/globals.css` (section 2). Backgrounds are soft gradients in the white / cream / peach range. The only dark area is the hero video, which keeps a thin dark overlay with white text.
2. **Use the palette tokens, never raw colours.** Write `bg-grad-card`, `text-text-muted`, `border-border`, `bg-grad-cta`, not `zinc-800`, `orange-500`, `white`, `black` or hex values.
3. **Text is always solid:** `text-text` (#111) for headings and body, `text-text-muted` (#595959) for secondary text, `text-accent` (#B83B00) for orange text and links. Never gradient text, except the single hero word "AI ENGINEER".
4. **The strong orange gradient (`bg-grad-cta`) is only for buttons and small accents** (bars, dots, the progress bar). Never on large areas. Small orange text uses `text-accent`, never `--brand-orange`.
5. **Primary button = orange gradient with dark text** (`bg-grad-cta text-on-accent hover:bg-grad-cta-hover`). White text fails contrast on this gradient. **Secondary = white card** (`bg-grad-card border border-border text-text`, hover fill `surface-2`).
6. **Cards:** `bg-grad-card border border-border shadow-card`, hover `hover:border-brand/40`. No glass blur.
7. **Inter is the only font.** The navbar links also use `font-mono`. Don't add fonts.
8. **Section backgrounds alternate:** the page gradient (section stays `bg-transparent`, so the particles show) then `bg-grad-section`. Hero uses `bg-grad-hero`, Contact (with the footer) `bg-grad-footer`.
9. **Focus is always visible:** a global 2px orange (`--brand-orange-text`) outline with a 2px offset (`:focus-visible` in `globals.css`). Never add `focus:outline-none` without a replacement.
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

> ⚠️ The palette tokens in section 2 are real Tailwind colours and utilities (`bg-surface-2`, `border-border`, `text-accent`, `bg-grad-card`, `shadow-card`…), mapped in the `@theme inline` block of `globals.css`. `components.json` (shadcn) exists, but **shadcn's own names are not defined**: `bg-primary`, `text-muted-foreground`, `bg-background`, `text-foreground` **will not work**.

---

## 2. Colour palette

All colours live in **one place**: the `:root` block at the top of `app/globals.css`. Change a value there and the whole site follows. Components use role names (`text-text`, `bg-surface-2`…) that point at the brand tokens.

### 2.1 Brand tokens (exact, do not alter)

| Token | Value | Role |
|---|---|---|
| `--brand-orange` | `#FB6013` | Primary accent: fills, dots, decoration (`bg-brand`, `text-brand`). Not for small text |
| `--brand-orange-hover` | `#E6510D` | Darker end of the button gradient |
| `--brand-orange-text` | `#B83B00` | Orange text, links, focus ring (`text-accent`) |
| `--text-primary` | `#111111` | Headings and body (`text-text`); text on orange buttons (`text-on-accent`) |
| `--text-muted` | `#595959` | Secondary text (`text-text-muted`) |
| `--white` | `#FFFFFF` | Wells, inputs, chips (`bg-bg`); text over the hero video (`text-on-media`) |
| `--surface` | `#FDFDFD` | Plain light surface (`bg-surface`) |
| `--surface-warm` | `#FFF3E9` | Hover fill, icon boxes, tags (`bg-surface-2`) |
| `--border-light` | `#E5E5E5` | Card, button and divider borders (`border-border`) |
| `--border-input` | `#8A8A8A` | Text input outlines only (`border-border-strong`, 3.45:1) |
| `--orange-light` / `--peach` / `--cream` | `#FF8A3D` / `#FFE3D1` / `#FFF8F2` | Only inside gradients (and the orbs) |

### 2.2 Gradients (Tailwind utilities)

| Utility | Gradient | Use |
|---|---|---|
| `bg-grad-page` | white → cream, 180° | `<body>`, project pages |
| `bg-grad-hero` | peach radial at 75% 20% → surface | Hero text view, phone menu |
| `bg-grad-section` | surface → warm, 160° | Services, Certifications |
| `bg-grad-card` | white → cream, 145° | Cards, secondary buttons |
| `bg-grad-cta` / `hover:bg-grad-cta-hover` | orange-light → orange → orange-hover | Primary buttons and small accents only |
| `bg-grad-footer` | warm → peach, 180° | Contact section (holds the footer) |

Card shadow: `shadow-card` = `0 8px 24px -12px rgba(251, 96, 19, 0.18)`.

### 2.3 How colour is used

- **Hierarchy comes from `text` vs `text-muted`.** Highlight a phrase inside a paragraph with `<span className="text-text">` or `<strong className="text-text">`.
- **Orange marks interaction and small accents:** link hover and active nav (`text-accent`), section icons (`text-accent`), timeline dots and the "available" dot (`bg-brand`), underline and typing bars, progress bar (`bg-grad-cta`).
- **Problem / Solution** blocks are told apart by brightness: Problem is muted, Solution is dark.
- **No other hues.** Brand logos (LinkedIn, Upwork) are monochrome and turn orange on hover.

### 2.4 Contrast (WCAG 2.x)

| Pair | White / Surface / Cream / Warm / Peach | Result |
|---|---|---|
| `text` #111 | 18.88 / 18.56 / 17.95 / 17.31 / 15.43 | AAA |
| `text-muted` #595959 | 7.00 / 6.89 / 6.66 / 6.42 / 5.72 | AA |
| `text-accent` #B83B00 | 5.73 / 5.64 / 5.45 / 5.25 / 4.68 | AA |
| `--brand-orange` #FB6013 (not for text) | 3.10 / 3.04 / 2.94 / 2.84 / 2.53 | Fills only |

| On the button gradient | #FF8A3D / #FB6013 / #E6510D | Result |
|---|---|---|
| `text-on-accent` #111 | 8.05 / 6.10 / 4.99 | AA |
| White (don't use) | 2.35 / 3.10 / 3.79 | Fails |

`border-input` vs white is 3.45:1 (input outlines); `border-light` is 1.26:1 (decorative, never the only edge of a text field).

---

## 3. Typography

- **Font:** Inter (`next/font/google`, `latin`), applied to `<body>` in `app/layout.tsx`.
- **Mono:** `font-mono` is used **only** for the desktop navbar links (the phone menu uses Inter).
- **Weights:** `font-black` (900) for section headings · `font-extrabold` (800) for the hero name · `font-bold` (700) for card titles and buttons · `font-medium` (500) for nav, tags and labels.

| Element | Classes |
|---|---|
| Hero name (video view) | `hero-name text-5xl md:text-8xl lg:text-[7rem] font-extrabold text-text leading-[1.1] tracking-tight drop-shadow-xl`. On landscape screens `.hero-name` (in `globals.css`) shrinks it so it ends before the face |
| Hero name (scrolled view) | `text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold uppercase tracking-tighter leading-none text-text` (both words plain) |
| Hero tagline (video view) | `bg-grad-cta bg-clip-text text-transparent w-fit text-lg md:text-3xl font-bold tracking-[0.1em] uppercase`. **"AI ENGINEER" is the one gradient-text word on the site** (it sits on the dark video) |
| **Section heading (H2)** | `text-4xl md:text-5xl font-black text-text` |
| Detail page title (H1) | `text-4xl md:text-6xl font-black text-text leading-tight` |
| Card title (H3) | `text-2xl font-bold text-text` (project cards use `text-3xl`) |
| Column heading (H3 with icon) | `text-2xl font-bold text-text flex items-center gap-2` |
| Hero sub-headline | `text-xl md:text-3xl font-bold text-text leading-tight` |
| **Eyebrow label** | `text-sm font-bold uppercase tracking-widest` + `text-text` (Solution) or `text-text-muted` (Problem) |
| Card tagline | `text-sm font-bold uppercase tracking-wider text-text-muted` |
| Section intro paragraph | `text-text-muted text-lg max-w-2xl` |
| Body | `text-base md:text-lg text-text-muted leading-relaxed` |
| Card body | `text-sm text-text-muted leading-relaxed` |
| Form label | `text-xs font-medium text-text-muted uppercase tracking-wider ml-1` |
| Meta / tiny | `text-xs text-text-muted` · `text-[10px] text-text-muted` |
| Divider label | `text-[10px] uppercase tracking-widest font-bold text-text-muted` |
| Nav link | `font-mono text-[13px] font-medium text-text`; active section `text-accent` |

**Section heading pattern:** one colour, no gradient word:
```tsx
<h2 className="text-4xl md:text-5xl font-black text-text mb-6">
  Featured Projects
</h2>
```
Inside body text, highlight key phrases with `<span className="text-text">…</span>` or `<strong className="text-text">…</strong>`.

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
  <div className="absolute top-0 left-0 w-full h-px bg-border" />

  <div className="max-w-6xl mx-auto px-6 relative z-10">
    <div className="mb-20">
      <h2 className="text-4xl md:text-5xl font-black text-text mb-6">
        Section Title
      </h2>
      <p className="text-text-muted text-lg max-w-2xl">
        Short intro line with a <span className="text-text">highlighted phrase</span>.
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
- **Shadows:** only the soft warm `shadow-card` on cards, the navbar and the phone menu's active row. No glows.
- Cards use `border-border` (8%). Buttons and inputs use `border-border-strong` (42%) so their edge is visible.

---

## 6. Components (copy-paste)

### 6.1 Buttons

All hero buttons share this base, and each has a fill that sweeps in from the left on hover:
```
relative group overflow-hidden flex items-center justify-center gap-2 px-8 h-14 rounded-full font-bold transition-all duration-300 w-full sm:w-auto
```

**Primary (orange gradient):** the main call to action. Use one per view.
```tsx
<a href="#projects" className="relative group overflow-hidden flex items-center justify-center gap-2 px-8 h-14 rounded-full font-bold transition-all duration-300 w-full sm:w-auto bg-grad-cta text-on-accent hover:scale-105">
  <div className="absolute inset-0 bg-grad-cta-hover transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out z-0 pointer-events-none" />
  <span className="relative z-10 flex items-center gap-2">
    View My Work
    <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
  </span>
</a>
```

**Secondary (white card):** same base, sweep `bg-surface-2`
```
text-text bg-grad-card border border-border
```

**Small navbar CTA:**
```
bg-grad-cta text-on-accent hover:bg-grad-cta-hover pl-3.5 pr-3 py-1.5 rounded-full text-[13px] font-bold transition-colors duration-300
```
(a `motion.a` with `whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}`)

**Form submit (full width), with its disabled state:**
```
w-full flex items-center justify-center gap-2 bg-grad-cta text-on-accent px-8 py-4 rounded-xl font-bold text-lg hover:bg-grad-cta-hover hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-grad-cta disabled:hover:scale-100
```

**Social / ghost button:**
```
flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-text text-sm border border-border bg-bg hover:bg-surface-2 transition-all duration-300 group
```
Its icon: `text-text-muted group-hover:text-accent transition-colors`.

**Icon-only round button** (menu close): `bg-bg border border-border shadow-card text-text hover:bg-surface-2 transition-colors`. The play button over the dark video: `bg-text/40 hover:bg-text/60 backdrop-blur-md border border-on-media/50`, icon `text-on-media`.

**States, for every button:** hover = fill steps up (`grad-cta` → `grad-cta-hover`, or white → `surface-2`); focus = the global orange outline; disabled = `opacity-50 cursor-not-allowed` with hover effects switched off.

### 6.2 Card (SpotlightCard)

`app/components/ui/SpotlightCard.tsx` adds a faint orange light that follows the mouse (`--brand-orange` at 8%). Its default classes are `rounded-xl border border-border bg-grad-card shadow-card`. Wrap every large card in it:
```tsx
<SpotlightCard className="p-8 h-full rounded-3xl bg-grad-card border border-border shadow-card hover:border-brand/40 transition-colors">
  <div className="relative z-10">…</div>
</SpotlightCard>
```
Project cards also use `react-tilt` (max 15°, scale 1.02) and add `hover:border-border-strong`.

**Small card** (certificates):
```
bg-grad-card border border-border shadow-card rounded-xl p-4 h-full hover:border-brand/40 transition-colors cursor-pointer flex flex-col
```

**Tile** (skills):
```
p-4 rounded-xl bg-grad-card border border-border shadow-card hover:border-brand/40 transition-colors flex items-center gap-4 group cursor-default
```
Its icon chip: `p-2 rounded-lg bg-surface-2 text-text-muted group-hover:text-accent transition-colors`.

### 6.3 Tags, chips and badges

| Type | Classes |
|---|---|
| Service tag | `px-3 py-1 text-xs font-medium text-text-muted bg-bg border border-border rounded-full` |
| Tech chip | `px-3 py-1.5 text-xs font-medium text-text-muted bg-surface-2 border border-border rounded-md` |
| Date chip | `text-xs text-text-muted bg-bg px-2 py-1 rounded border border-border` |
| Status badge | `inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg border border-border text-text-muted text-xs font-medium uppercase tracking-wider` + dot `w-2 h-2 rounded-full bg-brand animate-pulse` |

### 6.4 Icon boxes

- Large: `w-14 h-14 rounded-2xl bg-surface-2 border border-border flex items-center justify-center` with the icon at `w-7 h-7 text-accent`
- Small: `p-2 rounded-lg bg-surface-2 border border-border` with the icon at `w-5 h-5 text-accent`

### 6.5 Form inputs

```
w-full bg-bg border border-border-strong text-text placeholder:text-text-muted rounded-xl pl-12 pr-4 py-3 hover:border-text-muted transition-all duration-300
```
No `focus:outline-none`: the global orange `:focus-visible` outline shows the focus. Leading icon: `absolute left-4 top-3.5 w-5 h-5 text-text-muted group-focus-within/input:text-accent transition-colors` (the wrapper div has `relative group/input`).

### 6.6 Problem / Solution blocks

A left-ruled block that nudges right and warms to `surface-2` on hover:
```tsx
<motion.div
  className="pl-6 border-l-2 border-text-muted hover:border-text hover:bg-surface-2 rounded-r-xl pr-4 py-2 cursor-default transition-colors"
  initial={{ x: 0 }}
  whileHover={{ scale: 1.02, x: 10 }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
>
  <h4 className="text-text font-bold text-sm tracking-widest uppercase mb-2">My Solution</h4>
  <p className="text-text-muted text-lg leading-relaxed">…</p>
</motion.div>
```
For the "Problem" version, dim it one step: `border-border-strong hover:border-text-muted` and a `text-text-muted` heading.

### 6.7 Timeline (Education)

The line is `relative border-l border-border ml-3 space-y-12` and each item is `relative pl-8`. The dot:
```
absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-brand
```

### 6.8 Navbar

Small and minimal, so it never sits on the face in the hero video. It hides when you scroll down and comes back when you scroll up.
- **lg and up (1024px+):** a white frosted pill at the top right, centred once you scroll past the hero. Container: `fixed top-4 lg:right-6 border border-border rounded-full bg-bg/85 backdrop-blur-md shadow-card p-1`
- Links: `nav-item inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full font-mono text-[13px] font-medium`. From **1440px** each label has an animated icon in front of it (`app/components/ui/NavIcons.tsx`, `w-[15px] h-[15px]`). Below 1440px the icons are hidden so the bar stays short enough to clear the head.
- Bar items: Home, About, Services, Education, Contact. "Projects" has `inBar: false`, so it appears only in the phone/tablet menu (the hero's "View My Work" button also goes to it).
- **Active section** (tracked while scrolling): `text-accent`; other links `text-text`.
- **Hover** (the CSS is in `globals.css` under "NAVBAR HOVER ANIMATION"):
  1. A `surface-2` highlight pill glides to the hovered link.
  2. The label's letters roll up one after another (10ms stagger) to reveal an orange copy.
  3. The icon turns orange and plays a small animation: the roof drops in, the body draws, the box lid pops, the cap tips and the tassel swings, the envelope opens.
- CTA: an orange-gradient pill, "Let's Talk ↗" (`bg-grad-cta text-on-accent hover:bg-grad-cta-hover pl-3.5 pr-3 py-1.5 text-[13px] font-bold`), with the same letter roll.
- **Below lg (phones, tablets):** only a 42px round menu button at `top-4 right-4` (inside the `surface` bar). It opens the fullscreen menu, which lists every link, Projects included. Don't add anything else up there: on a phone the head fills the screen's width.
- **Phone/tablet menu** (built from the menu mockup; CSS in `globals.css` under "MOBILE MENU"):
  - Background `--grad-hero`, full screen.
  - A centred column of rows, left-aligned, each an icon then a label, in **Inter** (not mono). Inactive: weight 450, label `text`, icon `text-muted`. Hover/press: label and icon orange (`accent`) on a `surface-2` pill.
  - The active row is a `grad-card` pill with the warm card shadow, a 1px `border` outline and an orange-gradient bar inside its left end. Label and icon orange (`accent`), weight 700.
  - An orange-gradient "Let’s Talk ↗" pill (`grad-cta`, text `on-accent`, hover `grad-cta-hover`) under the list.
  - Close button: a 42px white circle with a `border` outline and the card shadow, in the same spot as the menu button.
  - Every size is in `em` of the label size, which is `clamp(14px, min(6.2vw, 3.6dvh), 30px)`. So it is ~24px on a typical phone, shrinks on small or sideways phones, and tops out at 30px on tablets. Change proportions there, not with fixed px.
  - While open, the page behind can't scroll, and Escape closes it.
- **Rule:** before making the navbar bigger, check it against the hero video on a 1280×585 and a 1514×730 screen. The top of the hair is ~7% down the video and spans ~41–61% of its width.
- To add a link: add `{ id, name, link }` to `navItems` in `Navbar.tsx`, then add a matching icon to `NavIcons.tsx`.

### 6.9 Underline bar

Under a heading:
```tsx
<motion.div initial={{ width: 0, opacity: 0 }} whileInView={{ width: 80, opacity: 1 }} className="h-1 bg-grad-cta rounded-full" />
```

### 6.10 Hero orbs

Three soft spheres float behind the hero's text view (and the phone's text block). Each is a translucent peach disc with a faint orange rim on its bottom-right edge and a faint SVG grain (`feTurbulence`, `mix-blend-mode: overlay`). They fade out towards the bottom of the hero. The CSS is in `globals.css` under "HERO ORBS":
```tsx
<div className="hero-orbs" aria-hidden="true">
  <span className="hero-orb hero-orb-1" />
  <span className="hero-orb hero-orb-2" />
  <span className="hero-orb hero-orb-3" />
</div>
```
They drift slowly (22–32s loops) and stop under `prefers-reduced-motion`. Keep them decorative: soft (peach range), never clickable, always behind the content.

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
| CSS hover timings | colours `duration-300` · button fill sweep `duration-500 ease-out` |
| Navbar | hides on scroll down, shows on scroll up; from lg up it centres itself after 50% of the viewport height; hover = gliding pill + letter roll + icon animation (section 6.8) |
| Signature effects | Typewriter loop on the hero name · nav letter roll and animated icons · tilt on project cards · faint mouse spotlight on cards · floating hero orbs · grayscale → colour on certificate images · interactive particles (repulse on hover, push on click) |

Shared easing constant that many files define:
```ts
const lightAnim = { duration: 0.5, ease: "easeOut" };
```

**Don't:** use long durations (>1s) on UI, big rotations, bouncy springs on text, or autoplaying sound.

---

## 8. Iconography

- Library: **`lucide-react`** only (the Upwork logo is the one exception, as a custom inline SVG in `Hero.tsx` and `Contact.tsx`).
- Default size `w-5 h-5`; small `w-4 h-4`; icon-box `w-7 h-7`; decorative background icon `w-24 h-24` at `opacity-5`.
- Default colour is `text-text-muted` or `text-text`; section and card icons are `text-accent`. Icons inside links turn orange on hover (`hover:text-accent`).
- `ArrowUpRight` marks outbound or "view more" links and moves up and right on hover (`group-hover:-translate-y-1 group-hover:translate-x-1`).
- Inside a row of text, put the icon before the label with `gap-2`.

---

## 9. Imagery and media

- **Hero video** (`/hero-video.mp4`): full-bleed `object-cover object-top` (anchored to the top so wide screens crop the desk, not the hair) under a thin dark `bg-text/20 md:bg-text/40` overlay (kept on purpose: the video is a dark scene, so its text stays white, `text-on-media`). The round play/pause button sits **under the name** (not over the face): `w-16 h-16 md:w-20 md:h-20 rounded-full bg-text/40 hover:bg-text/60 backdrop-blur-md border border-on-media/50`. Upright screens put the name block at the bottom (under the beard); landscape screens centre it vertically beside the face. Keep the centre and the top middle of the video clear, because that's where the face and hair are.
- **Founder video** (desktop only, `/hero-founder.mp4`): `brightness-75`, faded in from the left with `mask-image: linear-gradient(to right, transparent 0%, black 25%)`, and faded out at the bottom to `surface` (`from-surface`).
- **Certificate images** are `grayscale` by default and turn to full colour plus `scale-105` on hover.
- **Particles:** dots in `--text-muted`, links in `--border-light`, on a transparent canvas so the page gradient shows through. `MotionBackground.tsx` reads these from the CSS variables at runtime.
- **Texture:** a 3% noise overlay sits on top of the particles.
- The two hero videos are dark scenes made for a dark page. The first keeps a thin dark overlay; the founder video (world map) shows as a dark panel fading into the light hero. New images should be bright and warm, and fade into the page gradient at their edges.

---

## 10. Voice and copy

**Persona:** Ammar Ahmad, AI Engineer focused on agentic AI, n8n orchestration and RAG systems.

- **Tone:** confident, technical and focused on outcomes. Write in the first person ("I build…", "I architect…").
- **Key vocabulary:** agentic, autonomous, orchestration, workflows, RAG, multi-agent, self-healing, context-aware, ROI, scale.
- **Headlines:** short and punchy, often in two parts. Examples: "Turning Data Chaos / Into Order.", "Technical Services", "Let's Work Together", "Orchestrating Autonomous Workflows. / Powered by AI."
- **Structure:** frame work as **Problem → Solution** (muted → bright).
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
| **Colours (the palette)**, global CSS, scrollbar, focus ring, hero orbs | **`app/globals.css`** (`:root` block at the top) |
| Section order on the homepage | `app/page.tsx` |
| Navbar links / CTA | `app/components/shared/Navbar.tsx` (`navItems`) |
| Navbar icons | `app/components/ui/NavIcons.tsx` (their animations: `globals.css` → "NAVBAR HOVER ANIMATION") |
| Particle background density / behaviour (colours come from the palette) | `app/components/shared/MotionBackground.tsx` |
| Hero (video, name, tagline, buttons) | `app/components/blocks/Hero.tsx` |
| About text + skills grid | `app/components/blocks/About.tsx` (`skills` array) |
| Services | `app/components/blocks/Services.tsx` (`services` array) |
| Project cards list (homepage) | `app/components/blocks/Projects.tsx` |
| **Project content** (title, stack, problem, solution, features) | **`app/data/projectsData.ts`** |
| Project detail page layout | `app/projects/[slug]/page.tsx` |
| **Education + certificates content** | **`app/data/certificationsData.ts`** (images go in `/public`) |
| Certifications layout | `app/components/blocks/Certifications.tsx` |
| Contact form, socials, footer | `app/components/blocks/Contact.tsx` |
| Card spotlight effect | `app/components/ui/SpotlightCard.tsx` |
| Scroll progress bar | `app/components/ui/ProgressBar.tsx` |
| Favicon (dark "A" on the orange button gradient; values copied from the palette, keep in sync) | `app/icon.tsx` |
| Static files (videos, images, CV) | `public/` |

---

## 12. Site-wide behaviour (keep it)

- Text selection is **disabled** site-wide (`user-select: none`), except in `input` and `textarea`.
- Images can't be dragged.
- Scroll position resets to the top on load (`ScrollFix.tsx`).
- Smooth scrolling for anchor links (`scroll-smooth`).
- Light custom scrollbar: track white, thumb `peach`, hover `orange-light`.
- Keyboard focus: a 2px orange (`--brand-orange-text`) outline with a 2px offset on every focusable element (`:focus-visible`).
- Selected text (inputs only) is peach with `text-primary` text.

---

## 13. Known quirks (don't copy them)

- `app/icon.tsx` holds copies of `--grad-cta` and `--text-primary`, because the favicon is drawn as an image and can't read CSS variables. Update it when you change those.
- Some files start with `// @ts-nocheck`. Don't add it to new files.

---

## 14. Checklist before shipping a change

- [ ] Backgrounds are light gradients and alternate (page gradient, then `bg-grad-section`)
- [ ] Only palette tokens are used (no `zinc-*`, `blue-*`, `white`, `black` or hex in components)
- [ ] Strong orange (`bg-grad-cta`) only on buttons and small accents; small orange text is `text-accent`
- [ ] Text is solid (no gradient text except "AI ENGINEER"); no glows
- [ ] Cards are `bg-grad-card border border-border shadow-card` (plus `SpotlightCard` for large cards)
- [ ] Buttons: primary orange gradient with dark text, secondary white card; hover, focus and disabled states all work
- [ ] Radii match section 5 (`full` / `3xl` / `xl`)
- [ ] Scroll-in animation is `opacity 0 → 1, y 30 → 0, 0.5s easeOut`
- [ ] Responsive at `md` (768px); checked on mobile
- [ ] No shadcn token classes (`bg-primary`, etc.) and no new fonts
- [ ] `npm run build` passes locally before pushing to `main` (a push goes live on Vercel)
