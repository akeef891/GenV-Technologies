# GenV Technologies — Implementation Plan (AI Planner)

Status: **DRAFT — revised with founder decisions, pending final approval**
Role: AI Planner
Project: Official GenV Technologies Website
Created: 2026-12-28
Last Revised: 2026-12-28 (Founder decisions incorporated)

---

## 1. Project Overview

Build the official website for GenV Technologies, positioning the brand as "Turning Ideas Into Digital Experiences." The site presents the company as a digital solutions and product development company, with the business model split into Digital Services (Business Websites, Web Applications, Landing Pages, Website Maintenance) and Digital Products (Smart Queue, Future SaaS applications).

Tech stack (revised with founder decisions):

- **Next.js** (latest stable)
- **TypeScript**
- **Tailwind CSS**
- **next/font/google** — for self-hosted Google Fonts (Manrope for headings, Inter for body)
- **Framer Motion** only where it adds value (scroll/hero reveals, subtle transitions)
- **Vercel deployment** (deploys after founder approval)

Design direction: premium futuristic technology aesthetic with deep navy and near-black backgrounds, electric blue and cyan accents, modern typography, subtle gradients, premium cards, clean spacing, purposeful animations, and a clear visual hierarchy. Fully responsive across Mobile (375px, 430px), Tablet (768px), and Desktop (1366px, 1440px).

## 2. Requirements Analysis

Extracted from the official project specification and founder decisions.

### 2.1 Required sections

1. Navigation
2. Hero section
3. About GenV
4. Services
5. Selected Projects
6. Digital Products
7. Development Process
8. Contact and Enquiry
9. Footer

### 2.2 Required content

- Hero message: **"Turning Ideas Into Digital Experiences."**
- Hero supporting message: **"We design and develop modern websites, web applications and digital products that help businesses move forward."**
- Primary CTA: "Explore Our Services"
- Secondary CTA: "View Our Work"
- Services: Business Websites, Web Applications, Landing Pages, Website Maintenance
- Projects (honestly presented as independently developed, not paid client projects):
  - Life Guardian — https://life-guardian.vercel.app
  - Smart Queue — https://get-smartqueue.vercel.app

### 2.3 MUST NOT be invented (per spec)

- Client testimonials
- Customer counts
- Revenue figures
- Company awards
- Partnerships
- Client case studies
- Business addresses

GitHub and Instagram links are included **only** where the founder has supplied verified URLs (see Section 4).

### 2.4 Functional requirements

- Proper SEO metadata (Next.js metadata API)
- Semantic HTML
- Accessible navigation
- Responsive images
- **Contact flow**: mailto-based — clicking the enquiry button opens the visitor's default email application with subject pre-filled as "New Business Enquiry — GenV Technologies". No fake form that simulates submission without actually sending.
- Clear loading and error states
- Good performance
- No unnecessary database or authentication system in the first version

### 2.5 Contact Flow Mechanism (founder decision)

- Start with a mailto-based contact flow.
- Display a professional contact section with a clearly visible email enquiry button.
- Clicking the button opens the visitor's default email application.
- Subject pre-filled: "New Business Enquiry — GenV Technologies".
- Architecture designed to be easy to upgrade to a proper backend or external form service in the future.
- For v1: use configurable email address rather than inventing one.

### 2.6 Verified GitHub and Instagram URLs (founder decision)

- **GitHub (Founder):** https://github.com/akeef891
- **Instagram (Official GenV Technologies):** https://www.instagram.com/genv_technologies/

Requirements:
- Clearly distinguish the founder's GitHub profile from the company's official social account.
- Include the GitHub repositories for Life Guardian and Smart Queue in their respective project sections.
- Open external links safely in a new tab.
- Do not invent a separate company GitHub account.

### 2.7 Typography Preference (founder decision)

- **Headings: Manrope**
- **Body: Inter**
- Use **next/font/google** to optimize and self-host the fonts at build time.
- Include appropriate system-font fallbacks.
- Maintain consistent typography throughout the website.
- Avoid unnecessary font weights and variations.

## 3. Technology Selection Rationale

- **Next.js + TypeScript**: strong SEO support (metadata API), file-based routing, type safety, good performance.
- **Tailwind CSS**: utility-first styling, fast iteration, easy responsive breakpoints; no config overhead.
- **next/font/google**: self-host Manrope and Inter fonts at build time; avoids FOUC and improves performance.
- **Framer Motion**: only for purposeful animations (hero entrance, scroll reveals); avoid heavy dependencies otherwise.
- **Vercel**: first-class Next.js deployment target.

Explicitly excluded (per rules: avoid unnecessary dependencies, no database/auth in v1).

## 4. Architecture Design

```
app/
  layout.tsx            — root layout, global metadata, fonts (next/font/google), theme
  page.tsx              — assembles all sections in order
  globals.css           — Tailwind + design tokens; imports next/font styles

components/
  Navigation.tsx
  Footer.tsx
  Hero.tsx
  About.tsx
  Services.tsx
  Projects.tsx          — Life Guardian + Smart Queue repos from founder's GitHub
  DigitalProducts.tsx
  DevelopmentProcess.tsx
  ContactEnquiry.tsx    — mailto-based: opens email with pre-filled subject
  Ctas.tsx              — primary "Explore Our Services", secondary "View Our Work"
```

Section order must follow the spec: Navigation, Hero, About GenV, Services, Selected Projects, Digital Products, Development Process, Contact and Enquiry, Footer.

## 5. Risks and Mitigations

| Risk | Mitigation |
|------|------------|
| Invented content (testimonials, counts, etc.) | Content restricted to spec-defined facts; no placeholders presented as real data |
| Unverified social links | Only include GitHub/Instagram where founder supplied verified URLs (see Section 4) |
| Broken external project links | Verify URLs during implementation; flag in tester report if unreachable |
| Accessibility issues | Semantic HTML, keyboard navigation, focus states, alt text for images |
| Performance issues | Self-hosted fonts via next/font/google; no heavy animation libraries; images optimized |
| Broken responsive layout | Verify at all required viewport widths; report honestly in tester results |
| Contact form appears functional but isn't | mailto approach is explicit — button opens email client; no fake submission UX |

## 6. Acceptance Criteria

The website is complete only if ALL of the following hold:

1. All 9 sections render in the specified order with the specified content.
2. Hero messages match exactly.
3. CTAs: "Explore Our Services" (→ Services section) and "View Our Work" (→ Selected Projects section).
4. All 4 services listed; both existing projects listed with correct external links and GitHub repo links in their sections.
5. Site is fully responsive at 375px, 430px, 768px, 1366px, and 1440px.
6. Proper SEO metadata present; semantic HTML used.
7. **Contact enquiry**: mailto button opens visitor's email app with subject "New Business Enquiry — GenV Technologies". No fake form that simulates submission.
8. Google Fonts (Manrope/Inter) are self-hosted via next/font/google with system fallbacks.
9. No invented content anywhere.
10. All known issues are documented (in tester and reviewer reports).

## 7. Implementation Phases

- **Phase 1 — Planning (this document)** — complete, revised with founder decisions.
- **Phase 2 — Development** — scaffold, styles, sections, contact flow. Only after founder approval (you have approved the plan).
- **Phase 3 — Testing** — viewport checks, link checks, form behavior (mailto), console errors, build/lint.
- **Phase 4 — Code Review** — independent review of all changes.
- **Phase 5 — Founder Approval** — final report to founder.

---

## 8. Founder Decisions Incorporated

| # | Decision | How It's Addressed |
|---|----------|-------------------|
| 1 | **Contact Flow Mechanism** | mailto-based: button opens email client with subject "New Business Enquiry — GenV Technologies"; no fake form; upgrade path kept simple |
| 2 | **Verified GitHub and Instagram URLs** | GitHub: https://github.com/akeef891 (founder); Instagram: https://www.instagram.com/genv_technologies/ (company). GitHub repos for Life Guardian and Smart Queue included in their project sections. External links open in new tab. |
| 3 | **Typography Preference** | Manrope for headings, Inter for body, both self-hosted via next/font/google with system-font fallbacks. |
| 4 | **About GenV — Company Description** | Exact text per founder's specification (see below). |

---

## 9. About GenV — Company Description (founder-provided)

> **GenV Technologies is an emerging digital solutions and product development studio focused on turning ideas into practical digital experiences.**
>
> We build modern business websites, web applications, landing pages and digital products that help businesses establish their online presence, improve their operations and explore new opportunities.
>
> Our approach combines thoughtful design, reliable technology and practical problem-solving to create digital experiences that are useful, accessible and scalable.
>
> ### Our Mission
> To help businesses and entrepreneurs transform their ideas into meaningful digital solutions through technology, creativity and continuous innovation.
>
> ### Our Vision
> To grow into a trusted technology brand known for building useful digital products and delivering impactful solutions for businesses.
>
> ### Our Core Values
> - Innovation
> - Reliability
> - Transparency
> - User-focused design
> - Continuous improvement
>
> Important:
> - Present GenV honestly as an emerging technology company.
> - Do not claim an established client base, large development team, awards or years of experience.
> - Do not invent customer testimonials or business statistics.
> - Maintain a professional and confident brand identity without exaggerating our achievements.

---

## 10. Open Questions (for founder record — no action needed)

These were discussed during the planning phase and resolved via founder decisions:

1. Contact flow mechanism → **Resolved**: mailto-based (founder decision #1).
2. Verified GitHub / Instagram URLs → **Resolved**: provided URLs (founder decision #2).
3. Typography preference → **Resolved**: Manrope/Inter with next/font/google (founder decision #3).
4. About GenV company description → **Resolved**: founder-provided text (founder decision #4).
