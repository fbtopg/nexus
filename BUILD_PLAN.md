# BUILD_PLAN.md — Nexus: Geonu Bae Personal Portfolio

> **Single Source of Truth** for all workers on this project.  
> Project path: `/home/geonu/hachi/projects/nexus`  
> Last updated: 2026-02-27

---

## Project Confirmation

| Item | Value |
|---|---|
| Project root | `/home/geonu/hachi/projects/nexus` |
| Framework | Next.js **14** App Router |
| Styling | Tailwind CSS (class-based dark mode) |
| Language | TypeScript (strict) |
| Deployment target | **Vercel** |
| Tailwind config path | `tailwind.config.ts` |

---

## Architecture Decision

**Single-page application (SPA-style scroll).**

**Rationale:**
- Portfolio content is linear and narrative — visitors scroll through a story (who → what → work → contact).
- A single page avoids navigation friction and keeps the bundle small for fast Vercel cold starts.
- Each logical section is a self-contained React component, making parallel worker builds clean.
- No database or auth needed; all data is statically embedded from resume/profile sources.

**App Router layout:**
```
src/app/
  layout.tsx        ← root HTML shell, font, dark-mode class, metadata
  page.tsx          ← composes all section components top-to-bottom
  globals.css       ← Tailwind directives + CSS custom properties
  components/
    Navbar.tsx
    Hero.tsx
    Stats.tsx
    Experience.tsx
    Skills.tsx
    Projects.tsx
    Certifications.tsx
    Contact.tsx
    Footer.tsx
```

---

## Tech Stack

| Package | Version | Purpose |
|---|---|---|
| `next` | `^14` | Framework, App Router, SSG |
| `react` / `react-dom` | `^18` | UI runtime |
| `typescript` | `^5` | Type safety |
| `tailwindcss` | `^3` | Utility-first styling |
| `postcss` / `autoprefixer` | latest | Tailwind build pipeline |
| `framer-motion` | `^11` | Scroll-triggered fade/slide animations |
| `lucide-react` | `^0.378` | Icon set (Mail, Linkedin, Globe, Award, etc.) |
| `@next/font` | bundled in Next 14 | Google Fonts (Inter) |

**NOT included:** databases, auth, CMS, API routes, environment secrets.

---

## File Tree

Every file that will be created:

```
nexus/
├── package.json                  — dependencies & scripts
├── tsconfig.json                 — TypeScript strict config
├── tailwind.config.ts            — darkMode: 'class', brand color, content paths
├── postcss.config.js             — Tailwind + autoprefixer
├── next.config.js                — minimal Next.js config (no extra flags needed)
├── .gitignore                    — node_modules, .next, .env*
│
└── src/
    └── app/
        ├── layout.tsx            — Root layout: <html lang="en" className="dark">, Inter font, metadata (title: "Geonu Bae — Marketing Strategist & Builder")
        ├── page.tsx              — Assembles: Navbar + Hero + Stats + Experience + Skills + Projects + Certifications + Contact + Footer
        ├── globals.css           — @tailwind base/components/utilities; :root CSS vars for brand color (#3B82F6)
        │
        └── components/
            ├── Navbar.tsx        — Fixed top nav with name + smooth-scroll links
            ├── Hero.tsx          — Full-viewport intro section
            ├── Stats.tsx         — Key metrics in card grid
            ├── Experience.tsx    — Timeline of 4 roles
            ├── Skills.tsx        — Skill tag cloud grouped by category
            ├── Projects.tsx      — 3 project cards with links
            ├── Certifications.tsx — 2 certification badges
            ├── Contact.tsx       — Email + LinkedIn + social links
            └── Footer.tsx        — Copyright line
```

---

## Component Specifications

### 1. `Navbar.tsx`
**Purpose:** Fixed navigation bar; lets visitors jump to any section.  
**Visual:** Dark translucent bar (`bg-gray-900/80 backdrop-blur`), left-aligned name, right-aligned anchor links. Hides on very small screens, collapses to hamburger on `sm:`.  
**Needs `"use client"`:** Yes — scroll-spy active state highlighting.

```typescript
interface NavbarProps {} // no props; data is static

// Links rendered:
const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Contact',    href: '#contact' },
];
```

**Responsive:** Full links on `md:+`; hamburger toggle on mobile.

---

### 2. `Hero.tsx`
**Purpose:** First impression — name, title, tagline, CTA buttons.  
**Visual:** Full-viewport (`min-h-screen`) dark section with subtle gradient (`from-gray-950 via-gray-900 to-gray-800`). Centered content. Framer Motion fade-in on mount.  
**Needs `"use client"`:** Yes — framer-motion animation.

```typescript
interface HeroProps {
  name: string;          // "Geonu (Andan) Bae"
  title: string;         // "Marketing Strategist & Builder"
  tagline: string;       // "Hands-on leader crafting user-centric products..."
  location: string;      // "Gangnam, Seoul"
  ctaPrimary: { label: string; href: string };   // { label: "View My Work", href: "#experience" }
  ctaSecondary: { label: string; href: string }; // { label: "Contact Me", href: "#contact" }
}
```

**Data source:** `resume.md` → Summary + Contact sections.  
**Content:**
- Name: `Geonu (Andan) Bae`
- Title: `Marketing Strategist & Builder`
- Tagline: `"Hands-on strategic leader passionate about crafting impactful user-centric products and implementing effective digital marketing strategies, with a strong command of SEO and data analytics."`
- Location badge: 📍 Gangnam, Seoul
- CTA Primary: "View My Work" → `#experience`
- CTA Secondary: "Get in Touch" → `#contact`

**Responsive:** Centered on all viewports; font scales from `text-4xl` (mobile) to `text-7xl` (desktop).

---

### 3. `Stats.tsx`
**Purpose:** Immediately-visible proof-of-impact numbers below the hero.  
**Visual:** 4-column card grid on desktop, 2-column on tablet, 1-column on mobile. Each card: large number, label, subtle icon. Dark cards with brand-blue accent border on hover.  
**Needs `"use client"`:** Optional — can add count-up animation with framer-motion.

```typescript
interface Stat {
  value: string;
  label: string;
  icon: string; // lucide-react icon name
}

interface StatsProps {
  stats: Stat[];
}
```

**Data source:** `resume.md` → Gurufin bullet points.  
**Content (exact values):**
```
[
  { value: "20K",   label: "KYC'd Users Acquired",    icon: "Users" },
  { value: "10K",   label: "Social Media Growth",     icon: "TrendingUp" },
  { value: "8K",    label: "Community Members Built", icon: "MessageCircle" },
  { value: "$1.50", label: "Cost Per Install (CPI)",  icon: "DollarSign" },
]
```

**Responsive:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`

---

### 4. `Experience.tsx`
**Purpose:** Chronological work history as a vertical timeline.  
**Visual:** Left-side vertical line with dot markers; each entry is a card with company name, role, dates, bullet points, and skill tags. Framer Motion slide-in from left on scroll.  
**Needs `"use client"`:** Yes — framer-motion scroll animation.

```typescript
interface ExperienceItem {
  role: string;
  company: string;
  url?: string;
  period: string;
  type: string;           // "Full-time" | "Self-employed"
  location: string;
  bullets: string[];
  skills: string[];
}

interface ExperienceProps {
  items: ExperienceItem[];
}
```

**Data source:** `resume.md` → Experience section.  
**Content (all 4 roles):**
```
[
  {
    role: "Marketing Specialist",
    company: "Gurufin",
    url: "https://gurufin.com",
    period: "Sep 2025 – Present",
    type: "Full-time",
    location: "Seoul, South Korea (On-site)",
    bullets: [
      "20K KYC'd users, 10K social growth, 8K community members, $1.5 CPI",
      "Brand built from zero in two months",
    ],
    skills: ["Marketing Strategy", "Product Marketing", "MMP", "Lead Generation"],
  },
  {
    role: "Chief Executive Officer",
    company: "Topundred Inc.",
    url: "https://topundred.com",
    period: "Jun 2023 – Present",
    type: "Self-employed",
    location: "Seoul, South Korea",
    bullets: [
      "Directed company strategy and secured government funding",
      "Pioneered sustainable urban living project in Indonesia",
      "Leveraged reward-based gamification to drive behavioral shifts toward eco-friendly transportation and infrastructure",
    ],
    skills: ["Service Development", "Marketing Strategy"],
  },
  {
    role: "Marketing Specialist",
    company: "EZtechfin",
    url: null,
    period: "Mar 2023 – May 2023",
    type: "Full-time",
    location: "Seoul, South Korea (On-site)",
    bullets: [
      "Enhanced community engagement for health and gamification mobile service GazaGo",
      "Crafted newsletters to connect with users",
    ],
    skills: ["Marketing Strategy", "Analytical Skills"],
  },
  {
    role: "Project Manager",
    company: "Wemadblock (Wemade)",
    url: null,
    period: "Mar 2022 – Oct 2022",
    type: "Full-time",
    location: "Seoul, South Korea",
    bullets: [
      "Managed community engagement for metaverse platform",
      "Drove product development and led digital marketing efforts via social media",
    ],
    skills: ["Community Management", "Digital Marketing", "Product Development"],
  },
]
```

**Responsive:** Single-column timeline on all breakpoints; card width `max-w-3xl mx-auto`.

---

### 5. `Skills.tsx`
**Purpose:** Visual overview of all professional competencies, grouped by category.  
**Visual:** Section with 4 category groups, each with a heading and pill/badge tags. Brand-blue on hover.  
**Needs `"use client"`:** No — purely static.

```typescript
interface SkillGroup {
  category: string;
  skills: string[];
}

interface SkillsProps {
  groups: SkillGroup[];
}
```

**Data source:** `resume.md` → Skills section.  
**Content (exact groupings):**
```
[
  {
    category: "Marketing & Growth",
    skills: ["Marketing Strategy", "Product Marketing", "Lead Generation", "MMP", "SEO", "Digital Marketing", "Social Media Marketing", "Content Marketing"],
  },
  {
    category: "Analytics & Data",
    skills: ["Data Analytics", "Analytical Skills"],
  },
  {
    category: "Community & Web3",
    skills: ["Community Building", "Web3", "Blockchain", "DeFi"],
  },
  {
    category: "Operations",
    skills: ["Service Development"],
  },
]
```

**Responsive:** `flex flex-wrap gap-2` within each group; groups in `grid-cols-1 md:grid-cols-2`.

---

### 6. `Projects.tsx`
**Purpose:** Showcase 3 notable personal/side projects with links.  
**Visual:** Card grid. Each card: project name (bold), date range, description, external link button. Hover: card lifts with `shadow-lg scale-[1.02]` transition.  
**Needs `"use client"`:** No — static with CSS hover.

```typescript
interface Project {
  name: string;
  period: string;
  description: string;
  url?: string;
  tags: string[];
}

interface ProjectsProps {
  projects: Project[];
}
```

**Data source:** `resume.md` → Projects section.  
**Content (exact 3 projects):**
```
[
  {
    name: "KoreaHomeConnect",
    period: "Mar 2025",
    description: "Developed and managed the website, implemented SEO strategies, and handled social media marketing to promote a relocation service for foreigners seeking housing in South Korea.",
    url: "https://koreahomeconnect.net",
    tags: ["SEO", "Web Development", "Social Media"],
  },
  {
    name: "IdoLearn",
    period: "Jan 2025 – Jul 2025",
    description: "Web app for learning 20 different languages, based on the keyword learning method — a personal language learning methodology that helped master English.",
    url: null,
    tags: ["EdTech", "Web App", "Language Learning"],
  },
  {
    name: "Hachi",
    period: "2025 – Present",
    description: "Multi-agent AI assistant with pipeline skill system, sequential/parallel phase chains, auto-retry, and web scraping capabilities.",
    url: null,
    tags: ["AI", "Automation", "Python"],
  },
]
```

**Responsive:** `grid-cols-1 md:grid-cols-3`; cards equal height with `flex flex-col justify-between`.

---

### 7. `Certifications.tsx`
**Purpose:** Display professional credentials with issuer and credential ID.  
**Visual:** Two horizontal cards side by side (stacked on mobile). Each card: icon (Award from lucide-react), cert name, issuer, issue date, credential ID in monospace.  
**Needs `"use client"`:** No.

```typescript
interface Certification {
  name: string;
  issuer: string;
  issued: string;
  credentialId: string;
}

interface CertificationsProps {
  certs: Certification[];
}
```

**Data source:** `resume.md` → Certifications section.  
**Content (exact 2 certs):**
```
[
  {
    name: "Search Engine Optimization (SEO) with Squarespace",
    issuer: "Coursera Project Network",
    issued: "Jul 2025",
    credentialId: "N5YEL32OX8V3",
  },
  {
    name: "Technical Support Fundamentals",
    issuer: "Google",
    issued: "Jun 2020",
    credentialId: "EMKSHLFBBEPJ",
  },
]
```

**Responsive:** `grid-cols-1 md:grid-cols-2`

---

### 8. `Contact.tsx`
**Purpose:** Clear, friendly call-to-action with all contact channels.  
**Visual:** Centered section with heading "Let's Build Something Together", subtitle, and 3 link buttons: Email, LinkedIn, X (Twitter). Each button has a lucide-react icon.  
**Needs `"use client"`:** No.

```typescript
interface ContactLink {
  label: string;
  href: string;
  icon: string; // lucide-react icon name
}

interface ContactProps {
  email: string;
  links: ContactLink[];
}
```

**Data source:** `resume.md` → Contact section + profile.txt social links.  
**Content:**
```
email: "fbtopg@gmail.com"

links: [
  { label: "fbtopg@gmail.com",                   href: "mailto:fbtopg@gmail.com",                          icon: "Mail" },
  { label: "linkedin.com/in/geonu-bae-463485199", href: "https://linkedin.com/in/geonu-bae-463485199",      icon: "Linkedin" },
  { label: "@GurufinHQ",                          href: "https://x.com/GurufinHQ",                          icon: "Twitter" },
]
```

**Responsive:** Vertical stack on mobile, horizontal row on `md:+`.

---

### 9. `Footer.tsx`
**Purpose:** Minimal closing line.  
**Visual:** Dark bar, centered text.  
**Needs `"use client"`:** No.

```typescript
interface FooterProps {
  name: string;   // "Geonu Bae"
  year: number;   // 2026
}
```

**Content:** `© 2026 Geonu Bae. Built with Next.js & Tailwind CSS.`

---

## Content Strategy

### Real Data Extracted

All content comes directly from:
- `/home/geonu/hachi/hachi/skills/linkedin/resume.md`
- `/home/geonu/hachi/hachi/skills/linkedin/profile.txt`

**NO placeholder text is permitted.** Every string rendered in the UI must trace back to one of these files or be a structural label (section heading, button label).

### Key Numbers (must appear verbatim)
| Metric | Value | Source |
|---|---|---|
| KYC'd users | 20K | resume.md → Gurufin |
| Social growth | 10K | resume.md → Gurufin |
| Community members | 8K | resume.md → Gurufin |
| CPI | $1.50 | resume.md → Gurufin |
| LinkedIn followers | 225 | profile.txt |
| Languages supported in IdoLearn | 20 | resume.md → Projects |

### Section Headings (exact copy)
| Section | Heading | Subheading |
|---|---|---|
| Hero | `Geonu (Andan) Bae` | `Marketing Strategist & Builder` |
| Stats | `Impact by the Numbers` | — |
| Experience | `Work Experience` | — |
| Skills | `Skills & Expertise` | — |
| Projects | `Projects` | — |
| Certifications | `Certifications` | — |
| Contact | `Let's Build Something Together` | `Reach out via any of the channels below.` |

---

## Visual Design System

### Color Palette (dark theme — always on)
```
Background:    gray-950  (#030712)
Surface:       gray-900  (#111827)
Card:          gray-800  (#1f2937)
Border:        gray-700  (#374151)
Text primary:  gray-50   (#f9fafb)
Text muted:    gray-400  (#9ca3af)
Brand accent:  blue-500  (#3b82f6)
Brand hover:   blue-400  (#60a5fa)
```

> Dark mode is **always active** — `<html className="dark">` set in `layout.tsx`. No toggle needed.

### Typography
- Font: `Inter` via `next/font/google`
- Headings: `font-bold tracking-tight`
- Body: `font-normal leading-relaxed`
- Code/IDs: `font-mono text-sm`

### Animation (framer-motion)
- Hero: `opacity 0→1, y 20→0`, duration 0.6s on mount
- Experience cards: `opacity 0→1, x -20→0` staggered on scroll (`whileInView`)
- Stats: count-up on scroll entry (optional enhancement)
- All transitions: `ease-out`, no bouncing

---

## Phase Instructions

### Phase 1 — Scaffold (1 worker)
**Worker task:** Set up the base project structure.

1. Create `package.json` with all dependencies listed in Tech Stack.
2. Create `tsconfig.json` (strict mode, `@/*` path alias pointing to `src/`).
3. Create `tailwind.config.ts`:
   ```ts
   export default {
     content: ['./src/**/*.{ts,tsx}'],
     darkMode: 'class',
     theme: { extend: { colors: { brand: '#3B82F6' } } },
     plugins: [],
   }
   ```
4. Create `postcss.config.js` (tailwindcss + autoprefixer).
5. Create `next.config.js` (empty default export, no special config needed).
6. Create `src/app/globals.css` with Tailwind directives and `:root` CSS vars.
7. Create `src/app/layout.tsx` — root layout with Inter font, dark class on `<html>`, and metadata.
8. Create `src/app/page.tsx` — stub that imports and renders all 9 components in order.
9. Create `.gitignore`.

**Verification:** All files exist at correct paths; `package.json` has correct `next`, `react`, `framer-motion`, `lucide-react` entries.

---

### Phase 2 — Component Build (split across workers)

**Worker A — Top of page:**
- `Navbar.tsx` — full spec above
- `Hero.tsx` — full spec above
- `Stats.tsx` — full spec above

**Worker B — Middle sections:**
- `Experience.tsx` — full spec above (largest component; all 4 roles, timeline layout)
- `Skills.tsx` — full spec above

**Worker C — Bottom sections:**
- `Projects.tsx` — full spec above
- `Certifications.tsx` — full spec above
- `Contact.tsx` — full spec above
- `Footer.tsx` — full spec above

**Rules for all component workers:**
- Use ONLY the data specified in Component Specifications — no invented content.
- Every component file starts with `"use client"` only if specified.
- Use Tailwind classes exclusively — no inline styles, no CSS modules.
- Import icons from `lucide-react` by exact name.
- Import motion from `framer-motion` where specified.
- All external links: `target="_blank" rel="noopener noreferrer"`.
- Section elements must have `id` attributes matching nav href anchors:
  - `#experience`, `#skills`, `#projects`, `#contact`

---

### Phase 3 — Integration & Deploy (1 worker)

1. **Verify** `page.tsx` imports all 9 components correctly.
2. **Run build check:** `npm run build` — must complete with 0 errors.
3. **Deploy to Vercel:**
   ```bash
   vercel --prod --yes
   ```
4. **Confirm:** deployment URL is live and all sections render.
5. **Record** the Vercel deployment URL in `memory/HISTORY.md`.

---

## Quality Checklist (every worker must satisfy before marking done)

- [ ] No TypeScript errors (`tsc --noEmit` passes)
- [ ] No placeholder text (no "Lorem ipsum", "TODO", "placeholder")
- [ ] All data matches source files exactly (numbers, names, dates)
- [ ] All external links are real URLs from source files
- [ ] Dark background renders correctly (`bg-gray-950` on body)
- [ ] Mobile layout tested at 375px width (no horizontal overflow)
- [ ] Section IDs match Navbar href anchors
- [ ] `"use client"` only on components that need it (Navbar, Hero)
- [ ] Framer-motion used only where specified
- [ ] Build passes: `npm run build` exits 0

---

## Source File Reference

| File | Path |
|---|---|
| Resume | `/home/geonu/hachi/hachi/skills/linkedin/resume.md` |
| LinkedIn profile | `/home/geonu/hachi/hachi/skills/linkedin/profile.txt` |
| Tailwind skill | `/home/geonu/hachi/hachi/skills/tailwind/SKILL.md` |
| Project root | `/home/geonu/hachi/projects/nexus/` |

---

*End of BUILD_PLAN.md — all workers must read this file before starting any coding task.*
