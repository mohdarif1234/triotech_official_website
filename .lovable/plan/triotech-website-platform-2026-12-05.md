# TRIOTECH website platform

## Goal
Build TRIOTECH’s public software-services website and supervised student-learning entry point, followed by a private founder content dashboard. Follow the blueprint one milestone at a time; approval of this plan starts **Milestone 1 only**.

## Current project and stack adaptation
The repository is a fresh React/TypeScript template with Tailwind and TanStack Start; no existing business content or connected database was found.

**Recommended adaptation:** retain React, TypeScript, Tailwind and the existing TanStack Start framework rather than introducing Express/MongoDB. Lovable supports this integrated framework; Lovable Cloud supplies managed PostgreSQL, authentication and storage when the forms/dashboard milestone is approved. This avoids maintaining a separate server and preserves the blueprint’s functional goals. No AWS resources or deployment are included. Cloud activation will be presented separately before any backend work.

## Visual direction
- Use the specified navy, electric blue, cyan and white palette, with Manrope typography, generous spacing, crisp borders and restrained motion.
- A premium technology-led home page, with the specified headline: “We build digital solutions that move businesses forward.”
- Shared navigation: Home, Services, Work, Videos, Student Program, About, Contact, plus Get a Quote.
- Work and student showcases use real approved media or clearly marked concept demos—not fake completed client projects. No invented testimonials or statistics.
- Use a TRIOTECH text wordmark until the approved TT logo is supplied; do not invent a replacement monogram.

## Milestones and approval gates

### 1. Design system and public shell — first implementation
- Define brand tokens, typography and reusable controls.
- Build the desktop/mobile navigation, footer and all public page skeletons.
- Replace the blank home screen with a designed TRIOTECH introduction, requested calls to action and service preview.
- Add unique page titles, descriptions and social metadata.
- Check navigation, keyboard use and phone/desktop layouts; run existing relevant tests.
- No backend, login, or simulated form success in this milestone. Report the result and pause for the next milestone.

### 2. Public content and showcases
- Complete Home, About, Services and service detail pages, Work and case studies, How We Work, Videos and video details, Student Program, Student Projects, Contact, Privacy and Terms.
- Home sections follow the blueprint: capabilities, services, featured work, videos, process, student learning, founders and final enquiry CTA. Omit unsupported testimonials.
- Add project category filters and video category/search controls.
- Only approved video URLs can play; use privacy-enhanced YouTube embeds where supported, Vimeo support, lazy loading, no sound autoplay and accessible detail views.
- Use honest empty states where real work or videos are unavailable; concept work is clearly labelled.
- Legal and program terms remain drafts for founder review, not claims of legal compliance.

### 3. Stored enquiries and student applications
- Activate Lovable Cloud with the user’s approval.
- Validate submissions on the server; add persistent spam/rate-limit controls, consent handling and safe error/success states.
- Store enquiries and applications privately, with no public read/update/delete access.
- Submit test entries, verify stored rows and remove only those test rows.
- Check whether owner email delivery is available; notifications require a verified sending domain and an owner address. Never claim delivery before testing it.
- Ask for real contact details and program eligibility, duration, availability requirements, free/paid/stipend terms and retention policy before publishing those claims.

### 4. Admin authentication and permissions
- Ask whether user profile data is needed **before writing authentication code**.
- Build invitation/provisioning-only admin access, no public admin registration, unique accounts and logout.
- Founder-admin and content-editor permissions live in a separate roles table and are enforced server-side and by database policies.
- Respect the blueprint’s no-localStorage-token requirement: implement and test secure HttpOnly session cookies, session renewal/revocation, and CSRF protection for cookie-authenticated changes.
- Confirm founder account emails and agreed access; never auto-assign admin based on a public signup or client input.
- Test signed-out, editor and founder access before claiming the permission boundary works.

### 5. Founder content dashboard
- Overview of new enquiries, pending applications, published work/videos and recent activity.
- Create/edit/archive/publish services, projects, video metadata, approved testimonials, team/about and site settings.
- Review enquiries and student applications, update statuses and add private notes; editors cannot access sensitive submissions or grant roles.
- Drafts remain visible to authorised managers but hidden publicly. Video/student publishing requires consent and approval.
- Record audit history of content/status/role changes. Verify create → edit → publish → public read-back and review workflows with real signed-in test sessions.

### 6. QA and launch review
- Test phone/tablet/desktop, accessibility, forms, embeds, loading/error states, permissions, media approval and metadata.
- Add sitemap/robots using the confirmed production address; no invented domain.
- Document setup, environment variable purposes, admin provisioning, APIs, unresolved issues and deployment checklist.
- Launch only after founder approval, real contact/program/legal content, delivery verification and hosting cost review. Do not claim production readiness or security without the relevant checks.

## Page map
| Public URL | Content |
| --- | --- |
| `/` | Home |
| `/about` | Story, mission, founders |
| `/services` | Six service categories |
| `/services/$slug` | Service scope and enquiry CTA |
| `/work` | Filtered portfolio |
| `/work/$slug` | Case study |
| `/videos` | Filtered/searchable video library |
| `/videos/$slug` | Accessible video detail and playback |
| `/how-we-work` | Discovery → Plan → Build → Test → Launch → Support |
| `/student-program` | Program, roadmap, FAQs and application |
| `/student-projects` | Approved learner work |
| `/contact` | Contact details and enquiry |
| `/privacy` | Reviewed privacy policy |
| `/terms` | Reviewed terms and program terms |

Private dashboard: `/admin`, with an admin sign-in page and protected management views added in Milestones 4–5. Password recovery gets its own public page when implemented.

## Technical structure
```text
src/
  routes/                 Public pages and protected admin routes
  components/ui/          Shared design-system controls
  components/site/        Navigation, footer and page patterns
  features/               Services, work, videos, forms and admin views
  lib/                    Shared validation and query definitions
  lib/*.functions.ts      Server function entry points
  lib/*.server.ts         Server-only helpers
  assets/                 Asset pointers to approved media
  integrations/           Cloud-generated clients when enabled
  test/                   Critical behavior and regression tests
```
Retain the current router/bootstrap, file-based route conventions and automatic route generation. Server functions use the supported edge runtime; no Node-only server packages or standalone Express server.

## Proposed Cloud data model
All tables include identifiers and appropriate timestamps, explicit database grants, row-level policies, constraints and indexes.

| Table | Main information / access |
| --- | --- |
| Auth-managed users | Credentials handled by authentication service, never raw passwords |
| `profiles` (only if requested) | Display information linked to auth users; never roles |
| `user_roles` | Founder-admin/content-editor; no self-escalation |
| `services` | Title, slug, summary, scope, icon, order, published |
| `projects` | Category, case study, stack, approved images, demo URL, publication state |
| `videos` | Title, category, validated embed URL, thumbnail, duration, relation, draft/published, consent |
| `enquiries` | Contact details, service, message, status, assignment, private notes |
| `student_applications` | Minimal contact/skills/goals/availability, optional resume link, consent, status |
| `testimonials` | Approved display name, role, quote, permission and publication state |
| `site_settings` | Brand content, contact and social details |
| `audit_logs` | Actor, action, entity and timestamp; sensitive payloads excluded |
| `submission_rate_limits` | Persistent abuse prevention with bounded retention |

Published/approved content is publicly readable; drafts and private submissions are limited to authorised roles. Store video metadata, not video binaries. Use Cloud storage for approved images and restrict any private uploads.

## Not included in this MVP
Student accounts, LMS, course payments, certificates, live chat, student task boards and placement promises are excluded. No domain purchase, paid provisioning or automatic deployment.

## Details needed later
Approved logo (requested), real project/screenshots/videos and consent, confirmed founder bios/roles, contact email/phone, student program terms, founder login emails, privacy/retention terms and production domain. These do not block Milestone 1.
