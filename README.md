<div align="center">
  <img src="public/favicon.ico" alt="Forge Logo" width="100"/>
  <h1>Forge</h1>
  <p><strong>A production-grade, highly scalable fitness & nutrition AI-coaching platform designed for top-tier athlete tracking.</strong></p>

  <!-- Badges -->
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
  [![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js)](https://nextjs.org/)
  [![Prisma](https://img.shields.io/badge/Prisma-7.4-2D3748?style=flat&logo=prisma)](https://prisma.io)
  [![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)

</div>

---

## 📸 1. Demo & Screenshots

*(Placeholder for High-Res UI Mockups / GIFs)*

| Coach Dashboard | Workout Logger | AI Assistant | Nutrition Tracker |
| :---: | :---: | :---: | :---: |
| ![Dashboard](https://via.placeholder.com/400x250?text=Dashboard+View) | ![Workout](https://via.placeholder.com/400x250?text=Workout+Logger) | ![AI Assistant](https://via.placeholder.com/400x250?text=AI+Assistant) | ![Nutrition](https://via.placeholder.com/400x250?text=Nutrition+Tracker) |

---

## 🎯 2. Problem Statement

Modern fitness applications suffer from two main issues: they act as isolated data silos (separating diet, workouts, and coach feedback), and they lack an architecture capable of supporting real-time multi-tenant interactions cleanly. Coaches struggle to track their trainees' localized diets (like nuanced Indian macros), and standard users face overwhelming manual data entry instead of AI-assisted, contextual guidance.

## 💡 3. Solution Overview

**Forge** acts as a unified hub. It bridges the gap between AI automation and professional human coaching. By leveraging an advanced data model (Prisma/PostgreSQL) and a bleeding-edge frontend stack (Next.js 16 + React 19 RSCs), it provides zero-latency interactions for logging PRs, computing daily caloric burn, evaluating progressive overload, and chatting with an AI assistant contextualized on the user's latest biometrics. 

---

## ✨ 4. Key Features

- **🏋️‍♂️ Intelligent Workout Engine:** Track sets, reps, and RPE. Auto-calculates volume and marks Personal Records (PRs) contextually. Supports customizable templates for coaches.
- **🥗 Localized Nutrition Tracker:** Comprehensive database including Indian/Global cuisines, tracking macros (Protein, Carbs, Fats) tightly integrated with daily caloric goals. 
- **🤖 AI Coach & Assistant:** Integrated with Google GenAI. Provides real-time dietary suggestions, form-checks via text, and dynamically updates training parameters based on wear-and-tear.
- **🎮 Built-In Gamification:** Engineered a custom XP, Level, and Streak engine. Users earn badges for volume milestones and consistency.
- **📸 Secure Gallery & Body Tracking:** Cloudinary-backed encrypted storage for body progress checks and dynamic weight tracking graphs (via Recharts).
- **👥 Multi-Tenant Coach/Trainee Architecture:** Coaches can natively invite, assign programs, and monitor trainee compliance in real-time through dedicated portals.
- **✍️ Integrated Blog CMS:** Embedded content management system for publishing tailored health articles and routines.

---

## 🛠 5. Tech Stack

### Frontend
- **Framework:** [Next.js 16.1](https://nextjs.org/) (App Router & React Server Components)
- **UI & Styling:** [Tailwind CSS v4](https://tailwindcss.com/), Radix UI, [shadcn/ui](https://ui.shadcn.com/)
- **State Management:** [Jotai](https://jotai.org/) (Atomic state, replacing heavy Redux workflows) & [TanStack React Query v5](https://tanstack.com/query)
- **Forms & Validation:** React Hook Form + Zod
- **Animations:** Framer Motion, Tailwind-Animate

### Backend & Database
- **Core:** Node.js, Next.js Edge Runtime, Server Actions
- **ORM:** [Prisma v7.4](https://www.prisma.io/) (@prisma/adapter-pg)
- **Database:** PostgreSQL (Neon / Supabase)
- **Authentication:** Auth.js / NextAuth v5 (Role-Based Access Control)
- **Storage:** Cloudinary API

### DevOps & Tooling
- **Package Manager:** `pnpm` (Workspace managed)
- **Formatting & Linting:** Strict ESLint Flat configs (`eslint.config.mjs`), Prettier, Husky Pre-commit hooks

---

## 🏗 6. Architecture Overview

Forge strictly implements a declarative, zero-API-route architecture utilizing Next.js **Server Actions**. 
1. **Data Layer (Postgres + Prisma):** Strictly typed relational schema enforcing data integrity (e.g., Cascade Deletes for User->Workouts->Sets).
2. **Server Layer (Next.js server environments):** Heavy computation (Auth checks, AI prompt injections, gamification XP calculation) occurs strictly on the server utilizing Edge-compatible Auth workflows.
3. **Client Layer (RSC + Jotai):** Heavy components load server-side. Highly interactive subsets (like the Workout Logger) are isolated via `'use client'` pragmas, backed by atomic Jotai stores to prevent re-rendering loops.

---

## 📂 7. Folder Structure

A standardized, highly modular feature-driven folder structure targeting enterprise scalability:

```text
src/
├── app/
│   ├── (auth)/         # Authenticated route group (Dashboard, Workouts)
│   ├── (unAuth)/       # Public routes (Login, Signup)
│   ├── api/            # API endpoints (Auth catch-all primarily)
│   └── globals.css     # Theme tokens and Tailwind base layer
├── components/         # Reusable UI system
│   ├── ui/             # Core headless UI (shadcn overrides prohibited)
│   ├── shared/         # Composed organizational UI abstractions
│   └── forms/          # Standardized form implementations
├── server/             # Backend operations
│   ├── actions/        # Separated server RPCs ('use server')
│   └── auth/           # NextAuth v5 configurations & Providers
├── jotai/              # Granular client atomic state management
├── constants/          # Environment maps, generic app constants
├── utils/              # Pure TS functions (date parsing, formatting)
└── types/              # Domain-driven TS interfaces and DTOs
prisma/
└── schema.prisma       # Explicit Relational Data Definition
```

---

## 🚀 8. Installation & Setup

**Prerequisites:** Node.js (v20+), `pnpm` (v9+), and a PostgreSQL database.

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/forge.git
cd forge

# 2. Install dependencies (strictly use pnpm)
pnpm install

# 3. Generate Prisma Types
pnpm dlx prisma generate

# 4. Apply Database Migrations
pnpm dlx prisma db push

# 5. Start the Development Server
pnpm run dev
```

---

## 🔐 9. Environment Variables

Create a `.env.local` file at the root:

```env
# Database
DATABASE_URL="postgresql://user:password@hostname:5432/forge"

# Next Auth v5
AUTH_SECRET="super-secure-secret-generated-by-openssl"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# OAuth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Integrations
GOOGLE_GENAI_API_KEY="your-gemini-api-key"
CLOUDINARY_URL="cloudinary://api_key:api_secret@cloud_name"
```

---

## 📖 10. Usage Guide

1. **User Onboarding:** Sign up and accurately fill out biometric data to calibrate baseline BMR/TDEE calculations.
2. **Creating a Routine:** Navigate to the "Workouts" tab to construct a Template. Assign exercises based on targeted muscle groups.
3. **Logging the Grind:** Boot up the live-tracker. Auto-timers handle rest periods. Finish the workout to trigger asynchronous XP calculations.
4. **Nutrition:** Go to "Diet" and quick-add measured portions. The UI dynamically fills macro rings gracefully powered by Framer Motion.
5. **Coach Mode:** If assigned a coach role, gain access to an abstracted Trainee Dashboard to dispatch messaging and adjust dietary thresholds dynamically.

---

## 📡 11. API / Server Actions

To maximize type-safety across boundaries, Forge eschews REST APIs in favor of **Type-Safe RPCs (Next Server Actions)**. 

**Example RPC Implementation Pattern:**
```typescript
"use server";
import { auth } from "@/server/auth";
import { prisma } from "@/lib/prisma";

export async function logWorkoutSet(data: WorkoutSetDTO) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized Access Attempt");
  
  // Zod Validation & DB Insertion handled transactionally
  return await prisma.workoutSet.create({ data: { ...data, userId: session.user.id } });
}
```

---

## 🏗 12. Database Schema Overview

The database is robustly normalized to protect relational data integrity:
- `User` **1 : N** `Workout` **1 : N** `WorkoutSet`
- `WorkoutTemplate` **M : N** `Exercise` *(joined through `TemplateExercise` to strictly preserve custom default-set variables)*.
- `User` **1 : 1** `CoachProfile`. A User configures as a typical athlete or securely switches contexts to manage Trainees.
- `Meal` **1 : N** `MealEntry` *(mapping sequentially to an immutable `FoodItem` dictionary)*.

---

## ⚡ 13. Performance Optimizations implemented

1. **React Server Components (RSC):** JavaScript parsing overhead is drastically reduced by removing data-heavy fetching logic from the client JS bundle.
2. **Optimistic UI Updates:** TanStack Query combined with React's `useOptimistic` hook ensures mutations (like ticking off a workout set) feel instant, regardless of global payload latency.
3. **Atomic State Propagation:** Using Jotai atoms prevents disastrous top-down React tree propagation. Typing into an active workout cell only re-renders that specific micro-component.
4. **Edge Image Compression:** Media payload dramatically reduced by rendering dynamically optimized WebP files via `next-cloudinary` corresponding directly to user viewport configurations.

---

## 🛡 14. Security Practices

- **Strict Server Routing Gates:** Every server action mandates `@/server/auth` identity validation before an ORM instruction is instantiated.
- **CSRF & XSS Architecture:** Shielded natively by Next.js request pipelines and React's immediate DOM-escaping mechanisms.
- **Zod Edge Sanitization:** Types are not just enforced at compile time; server boundaries strictly throw exceptions on malformed DTO payloads before interfacing with PostgreSQL.
- **Targeted Database Indexing:** Relational queries deploy compound DB indexes (`@@index([userId, date])`) actively preventing slow throughput mapping and potential DDoS via exhaustive DB table scans.

---

## 📈 15. Scalability Considerations

- **Stateless Authentication:** Deprecating heavy stateful servers via JWT tracking using Auth.js ensures scalable, horizontal provisioning of Vercel/Next instances.
- **Vercel Edge-Ready:** Node-bound libraries were methodically avoided, optimizing the application structure to eventually execute logic closest to the user globally.
- **Robust Connection Pooling:** Built structurally ready for PgBouncer / Prisma Accelerate implementations to prevent query throttling during extreme high-concurrency event windows.

---

## 🧪 16. Testing Instructions

Forge utilizes automated tooling testing to ensure absolute regression-free deployments.

```bash
# Execute local unit test suites
pnpm run test

# Run zero-tolerance TypeScript emission checks
pnpm run typecheck

# Validate component syntax boundaries
pnpm run lint
```

---

## 🚢 17. Deployment Steps

Systematically designed for instantaneous deployment workflows via **Vercel** combined with **Neon** (Serverless Postgres):
1. Connect target GitHub branch seamlessly to Vercel.
2. Inject `.env.local` parameters securely into Vercel Platform Variables.
3. Hook deployment scripts: `pnpm install`, `prisma generate`, `next build`.
4. Deploy the Main branch. Automatic Edge caching methodologies, ISR implementations, and global CDNs absorb the latency.

---

## 🤔 18. Challenges Faced & Engineering Decisions

**Challenge:** Context APIs were inducing critical bottleneck re-renders tracking recursive rest countdown timers within the active workout session.
**Decision:** Integrated **Jotai** atom-based localized state specifically for the UI data-binding layers. Enabled exact subscription boundaries ensuring butter-smooth FPS on lower-tier devices in the middle of active tracking sessions.

**Challenge:** Developing multi-tenant custom template assignments securely without violating data boundaries.
**Decision:** Shifted to an Invite-Code bidirectional handshake model (`Invite` DB Table). Avoided forced database payload updates prioritizing strict user-consent validation using precisely mapped Prisma Relations.

---

## 🧠 19. What I Learned

Architecting `Forge` radically deepened my overall mastery mapping transitions from classical client SPA layouts correctly towards optimized **React Server Components (RSC)**. Transitioning heavy computation directly up to the Node/Edge boundary demanded rethinking traditional API paradigms, data-safety serialization (`Suspense` integrations), and fundamentally maximizing how the frontend optimally ingests payloads to execute flawlessly.

---

## 🗺 20. Future Roadmap

- [ ] **Apple Health/Google Fit Extrapolations:** Integrating device API webhooks aggregating biometric sleep and walking markers precisely into algorithmic BMR calculations.
- [ ] **Service Worker PWA Offline Implementation:** Constructing robust indexedDB local tracking layers keeping the logger functional in gyms with compromised cell service, seamlessly syncing back payloads automatically upon network reconnection.
- [ ] **Aggregated CSV/PDF Data Exports:** Implementing automated buffer workflows giving athletes complete, tangible custody over their historic fitness analytics.

---

## 🤝 21. Contributing

1. Fork the repo securely.
2. Checkout new Feature branch (`git checkout -b feature/AdvancedMechanism`).
3. Commit cleanly following semantic methodologies (`git commit -m "feat: establishing robust architectural features"`).
4. Push target bounds up (`git push origin feature/AdvancedMechanism`).
5. Open an assigned Pull Request.

---

## 👨‍💻 22. Author

**[Your First & Last Name]**
- 💼 LinkedIn: [Your Profile](https://linkedin.com/in/)
- 🐙 GitHub: [@YourUsername](https://github.com/)
- 🌐 Portfolio: [Your Website](https://)

> *"Quality is not an act, it is a habit."*
