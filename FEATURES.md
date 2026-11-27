# MediVoice — Complete Feature Catalog

> Auto-generated feature inventory. Last updated: 2026-07-12

---

## Summary

| Category                       | Real Features | Placeholder/Partial |
| ------------------------------ | :-----------: | :-----------------: |
| Authentication                 |       8       |          1          |
| Clinic Management              |       4       |          1          |
| Patient Management             |       7       |          0          |
| Call Logging / Voice AI        |       7       |          0          |
| Appointment Scheduling         |       9       |          0          |
| Knowledge Base / RAG           |      16       |          1          |
| Billing / Subscriptions        |      12       |          0          |
| Voice AI Tool Calls            |       7       |          1          |
| AI / LLM                       |       6       |          0          |
| Email                          |       2       |          1          |
| Background Jobs (Inngest)      |       3       |          1          |
| Staff Management               |       5       |          1          |
| Dashboard / Analytics          |       5       |          1          |
| Error Handling & Observability |       4       |          0          |
| Middleware & Security          |       5       |          0          |
| Infrastructure / Caching       |       7       |          0          |
| Landing Page / Marketing       |      19       |          0          |
| UI Component Library           |      20+      |          0          |
| Onboarding Flow                |       3       |          0          |
| **TOTAL**                      |   **~140**    |        **8**        |

---

## Category 1: Authentication

| Feature                                |     Status     | Key Files                                                                            |
| -------------------------------------- | :------------: | ------------------------------------------------------------------------------------ |
| Better Auth (email+password)           |    ✅ Real     | `apps/api/src/lib/auth.ts`, `apps/api/src/routes/auth.ts`                            |
| Sign Up                                |    ✅ Real     | `apps/api/src/routes/auth.ts`, `apps/web/src/modules/auth/components/SignUpForm.tsx` |
| Sign In                                |    ✅ Real     | `apps/api/src/routes/auth.ts`, `apps/web/src/modules/auth/components/LoginForm.tsx`  |
| Sign Out                               |    ✅ Real     | `apps/api/src/routes/auth.ts`                                                        |
| Session Check                          |    ✅ Real     | `apps/api/src/routes/auth.ts` (GET /auth/session)                                    |
| Auth Middleware                        |    ✅ Real     | `apps/api/src/middleware/auth.ts`                                                    |
| Admin-Only Guard                       |    ✅ Real     | `apps/api/src/middleware/auth.ts` (`adminOnly`)                                      |
| Frontend Auth Context                  |    ✅ Real     | `apps/web/src/modules/auth/context.tsx`                                              |
| Frontend Route Guard                   |    ✅ Real     | `apps/web/src/middleware.ts`                                                         |
| Server Actions (login/register/logout) | ⚠️ Placeholder | `apps/web/src/modules/auth/actions/index.ts` — all throw "Not implemented"           |

---

## Category 2: Clinic Management

| Feature                        |   Status   | Key Files                                             |
| ------------------------------ | :--------: | ----------------------------------------------------- |
| Create Clinic                  |  ✅ Real   | `apps/api/src/routes/clinics.ts` (POST)               |
| Get Clinic                     |  ✅ Real   | `apps/api/src/routes/clinics.ts` (GET /:id)           |
| Update Clinic                  |  ✅ Real   | `apps/api/src/routes/clinics.ts` (PATCH /:id)         |
| Zod Validation                 |  ✅ Real   | `apps/api/src/types/schemas.ts`                       |
| Settings (greeting/escalation) | ⚠️ Partial | Frontend sends fields but API/DB doesn't persist them |

---

## Category 3: Patient Management

| Feature                   | Status  | Key Files                                                               |
| ------------------------- | :-----: | ----------------------------------------------------------------------- |
| Create Patient            | ✅ Real | `apps/api/src/routes/patients.ts` (POST)                                |
| List Patients             | ✅ Real | `apps/api/src/routes/patients.ts` (GET)                                 |
| Get Patient               | ✅ Real | `apps/api/src/routes/patients.ts` (GET /:id)                            |
| Update Patient            | ✅ Real | `apps/api/src/routes/patients.ts` (PATCH /:id)                          |
| Delete Patient            | ✅ Real | `apps/api/src/routes/patients.ts` (DELETE /:id)                         |
| Frontend Patients Page    | ✅ Real | `apps/web/src/app/dashboard/patients/page.tsx`                          |
| Add Patient Modal         | ✅ Real | `apps/web/src/app/dashboard/patients/AddPatientModal.tsx`               |
| Patient Details Modal     | ✅ Real | `apps/web/src/app/dashboard/patients/PatientDetailsModal.tsx`           |
| Lookup Patient (by ID)    | ✅ Real | `apps/api/src/routes/vapi-webhook.ts` (tool: `lookup_patient`)          |
| Lookup Patient (by phone) | ✅ Real | `apps/api/src/routes/vapi-webhook.ts` (tool: `lookup_patient_by_phone`) |

---

## Category 4: Call Logging / Voice AI

| Feature                 | Status  | Key Files                                                |
| ----------------------- | :-----: | -------------------------------------------------------- |
| Call Start Webhook      | ✅ Real | `apps/api/src/routes/vapi-webhook.ts` (type: call-start) |
| Call End Webhook        | ✅ Real | `apps/api/src/routes/vapi-webhook.ts` (type: call-end)   |
| Call Summary Generation | ✅ Real | `apps/api/src/services/llm.ts` (`generateCallSummary`)   |
| List Calls              | ✅ Real | `apps/api/src/routes/calls.ts` (GET)                     |
| Get Call Details        | ✅ Real | `apps/api/src/routes/calls.ts` (GET /:id)                |
| Delete Call (soft)      | ✅ Real | `apps/api/src/routes/calls.ts` (DELETE /:id)             |
| Vapi Auth Middleware    | ✅ Real | `apps/api/src/middleware/vapi-auth.ts`                   |
| Frontend Calls Page     | ✅ Real | `apps/web/src/app/dashboard/calls/page.tsx`              |
| Call Details Modal      | ✅ Real | `apps/web/src/app/dashboard/calls/CallDetailsModal.tsx`  |

---

## Category 5: Appointment Scheduling

| Feature                             | Status  | Key Files                                                                  |
| ----------------------------------- | :-----: | -------------------------------------------------------------------------- |
| Book Appointment (DB + Cal.com)     | ✅ Real | `apps/api/src/routes/appointments.ts`, `apps/api/src/services/calendar.ts` |
| List Appointments                   | ✅ Real | `apps/api/src/routes/appointments.ts` (GET)                                |
| Get Appointment                     | ✅ Real | `apps/api/src/routes/appointments.ts` (GET /:id)                           |
| Update Appointment                  | ✅ Real | `apps/api/src/routes/appointments.ts` (PATCH /:id)                         |
| Cancel Appointment (soft + Cal.com) | ✅ Real | `apps/api/src/routes/appointments.ts` (DELETE /:id)                        |
| Check Availability                  | ✅ Real | `apps/api/src/services/calendar.ts` (`getAvailableSlots`)                  |
| Book via Vapi                       | ✅ Real | `apps/api/src/routes/vapi-webhook.ts` (tool: `book_appointment`)           |
| Check Availability via Vapi         | ✅ Real | `apps/api/src/routes/vapi-webhook.ts` (tool: `check_availability`)         |
| Cancel via Vapi                     | ✅ Real | `apps/api/src/routes/vapi-webhook.ts` (tool: `cancel_appointment`)         |
| Reschedule via Vapi                 | ✅ Real | `apps/api/src/routes/vapi-webhook.ts` (tool: `reschedule_appointment`)     |
| Frontend Appointments Page          | ✅ Real | `apps/web/src/app/dashboard/appointments/page.tsx`                         |
| Appointment Details Modal           | ✅ Real | `apps/web/src/app/dashboard/appointments/AppointmentDetailsModal.tsx`      |

---

## Category 6: Knowledge Base / RAG

| Feature                       |     Status     | Key Files                                                       |
| ----------------------------- | :------------: | --------------------------------------------------------------- |
| Upload Document (file)        |    ✅ Real     | `apps/api/src/routes/documents.ts` (POST /upload)               |
| Create Document (manual text) |    ✅ Real     | `apps/api/src/routes/documents.ts` (POST)                       |
| List Documents                |    ✅ Real     | `apps/api/src/routes/documents.ts` (GET)                        |
| Get Document Details          |    ✅ Real     | `apps/api/src/routes/documents.ts` (GET /:id)                   |
| Download Document             |    ✅ Real     | `apps/api/src/routes/documents.ts` (GET /:id/download)          |
| Delete Document               |    ✅ Real     | `apps/api/src/routes/documents.ts` (DELETE /:id)                |
| Full-text Search              |    ✅ Real     | `apps/api/src/controllers/document.ts` (`search`)               |
| PDF Parser                    |    ✅ Real     | `apps/api/src/services/file-processing/parsers/pdf.ts`          |
| CSV Parser                    |    ✅ Real     | `apps/api/src/services/file-processing/parsers/csv.ts`          |
| DOCX Parser                   |    ✅ Real     | `apps/api/src/services/file-processing/parsers/docx.ts`         |
| TXT Parser                    |    ✅ Real     | `apps/api/src/services/file-processing/parsers/txt.ts`          |
| Text Chunking                 |    ✅ Real     | `apps/api/src/services/file-processing/chunker.ts`              |
| Keyword Extraction            |    ✅ Real     | `apps/api/src/services/file-processing/keywords.ts`             |
| Category Detection            |    ✅ Real     | `apps/api/src/services/file-processing/keywords.ts`             |
| Embeddings Generation         |    ✅ Real     | `apps/api/src/services/embeddings.ts`                           |
| Hybrid RAG Search             |    ✅ Real     | `apps/api/src/services/rag.ts`                                  |
| Document Processing Pipeline  |    ✅ Real     | `apps/api/src/services/document-processor.ts`                   |
| Supabase Storage              |    ✅ Real     | `apps/api/src/services/storage.ts`                              |
| Vector Index (pgvector)       |    ✅ Real     | `supabase/migrations/`                                          |
| Full-Text Search Function     |    ✅ Real     | `supabase/migrations/` (PL/pgSQL)                               |
| OCR                           | ⚠️ Placeholder | `apps/api/src/services/document-processor.ts` — TODO stub       |
| Frontend Knowledge Base Page  |    ✅ Real     | `apps/web/src/app/dashboard/knowledge/page.tsx`                 |
| Upload Document Modal         |    ✅ Real     | `apps/web/src/app/dashboard/knowledge/UploadDocumentModal.tsx`  |
| Create Document Modal         |    ✅ Real     | `apps/web/src/app/dashboard/knowledge/CreateDocumentModal.tsx`  |
| Document Details Modal        |    ✅ Real     | `apps/web/src/app/dashboard/knowledge/DocumentDetailsModal.tsx` |

---

## Category 7: Billing / Subscriptions (Stripe)

| Feature                       | Status  | Key Files                                                        |
| ----------------------------- | :-----: | ---------------------------------------------------------------- |
| Stripe Customer Creation      | ✅ Real | `apps/api/src/services/billing.ts`                               |
| Checkout Session              | ✅ Real | `apps/api/src/services/billing.ts` (`createCheckoutSession`)     |
| Custom Checkout (Elements)    | ✅ Real | `apps/api/src/services/billing.ts` (`createCustomCheckout`)      |
| Customer Portal               | ✅ Real | `apps/api/src/services/billing.ts` (`createPortalSession`)       |
| Webhook Handler               | ✅ Real | `apps/api/src/index.ts` (POST /webhook/stripe)                   |
| Subscription Upsert           | ✅ Real | `apps/api/src/services/billing.ts` (`upsertSubscription`)        |
| Get Subscription              | ✅ Real | `apps/api/src/routes/billing.ts` (GET /api/billing/subscription) |
| List Invoices                 | ✅ Real | `apps/api/src/routes/billing.ts` (GET /api/billing/invoices)     |
| Get Payment Method            | ✅ Real | `apps/api/src/services/billing.ts` (`getPaymentMethod`)          |
| Change Plan                   | ✅ Real | `apps/api/src/routes/billing.ts` (POST /api/billing/change-plan) |
| Cancel Subscription           | ✅ Real | `apps/api/src/routes/billing.ts` (POST /api/billing/cancel)      |
| Plans: Starter / Professional | ✅ Real | Defined in billing service + frontend                            |
| Frontend Billing Settings     | ✅ Real | `apps/web/src/app/dashboard/settings/billing/page.tsx`           |
| Frontend Checkout Page        | ✅ Real | `apps/web/src/app/dashboard/billing/checkout/page.tsx`           |
| Stripe Provider (Elements)    | ✅ Real | `apps/web/src/modules/stripe/StripeProvider.tsx`                 |
| Checkout Success Page         | ✅ Real | `apps/web/src/app/dashboard/billing/checkout/success/page.tsx`   |
| Billing Portal Page           | ✅ Real | `apps/web/src/app/dashboard/billing/portal/page.tsx`             |

---

## Category 8: Voice AI Tool Calls (Vapi Function Webhooks)

| Feature                   |     Status     | Key Files                                              |
| ------------------------- | :------------: | ------------------------------------------------------ |
| `lookup_faq`              |    ✅ Real     | RAG search → AI response generation                    |
| `book_appointment`        |    ✅ Real     | Cal.com + DB record                                    |
| `check_availability`      |    ✅ Real     | Cal.com slots                                          |
| `lookup_patient`          |    ✅ Real     | By patientId                                           |
| `lookup_patient_by_phone` |    ✅ Real     | By phone number                                        |
| `cancel_appointment`      |    ✅ Real     | Cal.com + DB update                                    |
| `reschedule_appointment`  |    ✅ Real     | DB update                                              |
| `escalate_to_staff`       | ⚠️ Placeholder | Returns `{ transferred: true }` but no actual transfer |

---

## Category 9: AI / LLM

| Feature                 | Status  | Key Files                                                      |
| ----------------------- | :-----: | -------------------------------------------------------------- |
| Multi-Provider AI SDK   | ✅ Real | `apps/api/src/lib/ai.ts` (OpenAI, Gemini, Groq)                |
| Provider Auto-Selection | ✅ Real | `apps/api/src/lib/ai.ts` (`getDefaultProvider`)                |
| Model Registry          | ✅ Real | `apps/api/src/lib/ai.ts` (`MODELS`)                            |
| Generate Response       | ✅ Real | `apps/api/src/services/llm.ts` (`generateResponse`)            |
| Stream Response         | ✅ Real | `apps/api/src/services/llm.ts` (`streamResponse`) — not called |
| Call Summary Generation | ✅ Real | `apps/api/src/services/llm.ts` (`generateCallSummary`)         |

---

## Category 10: Email

| Feature                        |     Status     | Key Files                                           |
| ------------------------------ | :------------: | --------------------------------------------------- |
| Send Email (generic)           |    ✅ Real     | `apps/api/src/services/email.ts` (Resend SDK)       |
| Appointment Confirmation Email |    ✅ Real     | `apps/api/src/services/email.ts`                    |
| Appointment Reminder Email     |    ✅ Real     | `apps/api/src/services/email.ts`                    |
| Email Triggering               | ⚠️ Placeholder | Inngest serve disabled — emails never actually sent |

---

## Category 11: Background Jobs (Inngest)

| Feature                       |     Status     | Key Files                                    |
| ----------------------------- | :------------: | -------------------------------------------- |
| Inngest Client                |    ✅ Real     | `apps/api/src/inngest/client.ts`             |
| Document Processing Function  | ✅ Real (code) | `apps/api/src/inngest/functions.ts`          |
| Call Summary Function         | ✅ Real (code) | `apps/api/src/inngest/functions.ts`          |
| Appointment Reminder Function | ✅ Real (code) | `apps/api/src/inngest/functions.ts`          |
| Inngest Serve Endpoint        |  ❌ Disabled   | Commented out — Hono version incompatibility |

---

## Category 12: Staff Management

| Feature          |     Status     | Key Files                                    |
| ---------------- | :------------: | -------------------------------------------- |
| Invite Staff     |    ✅ Real     | `apps/api/src/routes/staff.ts` (POST)        |
| List Staff       |    ✅ Real     | `apps/api/src/routes/staff.ts` (GET)         |
| Get Staff Member |    ✅ Real     | `apps/api/src/routes/staff.ts` (GET /:id)    |
| Update Staff     |    ✅ Real     | `apps/api/src/routes/staff.ts` (PATCH /:id)  |
| Remove Staff     |    ✅ Real     | `apps/api/src/routes/staff.ts` (DELETE /:id) |
| Email Invitation | ⚠️ Placeholder | Staff created but no invite email sent       |

---

## Category 13: Dashboard / Analytics

| Feature                   |   Status    | Key Files                                                      |
| ------------------------- | :---------: | -------------------------------------------------------------- |
| Dashboard Overview        |   ✅ Real   | `apps/web/src/app/dashboard/page.tsx`                          |
| Dashboard Data Hook       |   ✅ Real   | `apps/web/src/app/dashboard/hooks/useDashboardData.ts`         |
| Charts (Area, Bar, Donut) |   ✅ Real   | `apps/web/src/components/dashboard/charts/DashboardCharts.tsx` |
| Analytics Page            |   ✅ Real   | `apps/web/src/app/dashboard/analytics/page.tsx`                |
| Agent Status Indicator    | ⚠️ Cosmetic | Always shows "Online" — not connected to real status           |
| PostHog Analytics         |   ✅ Real   | `apps/api/src/lib/analytics.ts`                                |

---

## Category 14: Error Handling & Observability

| Feature                | Status  | Key Files                                                               |
| ---------------------- | :-----: | ----------------------------------------------------------------------- |
| Global Error Handler   | ✅ Real | `apps/api/src/middleware/error.ts`                                      |
| Custom Error Classes   | ✅ Real | `apps/api/src/lib/errors/base.ts`                                       |
| Domain-Specific Errors | ✅ Real | `apps/api/src/lib/errors/cal-com.ts`, `groq.ts`, `prisma.ts`, `vapi.ts` |
| Sentry Integration     | ✅ Real | `apps/api/src/lib/sentry.ts`                                            |

---

## Category 15: Middleware & Security

| Feature                  | Status  | Key Files                               |
| ------------------------ | :-----: | --------------------------------------- |
| CORS                     | ✅ Real | `apps/api/src/index.ts`                 |
| Secure Headers           | ✅ Real | `apps/api/src/index.ts`                 |
| Logger                   | ✅ Real | `apps/api/src/index.ts`                 |
| Rate Limiting (Redis)    | ✅ Real | `apps/api/src/middleware/rate-limit.ts` |
| Request Validation (Zod) | ✅ Real | `apps/api/src/middleware/validate.ts`   |

---

## Category 16: Infrastructure / Caching

| Feature                | Status  | Key Files                                                   |
| ---------------------- | :-----: | ----------------------------------------------------------- |
| Prisma Client          | ✅ Real | `apps/api/src/lib/prisma.ts`                                |
| Redis Client           | ✅ Real | `apps/api/src/lib/redis.ts`                                 |
| Redis Cache Class      | ✅ Real | `apps/api/src/lib/redis.ts` — defined but not actively used |
| Database Models (8)    | ✅ Real | `apps/api/prisma/schema.prisma`                             |
| Supabase Migration     | ✅ Real | `supabase/migrations/`                                      |
| Vector Index (IVFFlat) | ✅ Real | `supabase/migrations/`                                      |
| Database Seed          | ✅ Real | `apps/api/prisma/seed.ts`                                   |
| Health Check           | ✅ Real | `apps/api/src/routes/health.ts`                             |

---

## Category 17: Landing Page / Marketing

| Feature                | Status  | Key Files                                                           |
| ---------------------- | :-----: | ------------------------------------------------------------------- |
| Landing Page           | ✅ Real | `apps/web/src/app/page.tsx`                                         |
| Navbar                 | ✅ Real | `apps/web/src/modules/landing/components/Navbar.tsx`                |
| Hero Section           | ✅ Real | `apps/web/src/modules/landing/components/HeroSection.tsx`           |
| Stats Section          | ✅ Real | `apps/web/src/modules/landing/components/StatsSection.tsx`          |
| Live Counter           | ✅ Real | `apps/web/src/modules/landing/components/LiveCounter.tsx`           |
| Voice Demo Section     | ✅ Real | `apps/web/src/modules/landing/components/VoiceDemoSection.tsx`      |
| Interactive Phone      | ✅ Real | `apps/web/src/modules/landing/components/InteractivePhone.tsx`      |
| Interactive Chat       | ✅ Real | `apps/web/src/modules/landing/components/InteractiveChat.tsx`       |
| Features Section       | ✅ Real | `apps/web/src/modules/landing/components/FeaturesSection.tsx`       |
| Lab Section            | ✅ Real | `apps/web/src/modules/landing/components/LabSection.tsx`            |
| How It Works           | ✅ Real | `apps/web/src/modules/landing/components/HowItWorksSection.tsx`     |
| Implementation Section | ✅ Real | `apps/web/src/modules/landing/components/ImplementationSection.tsx` |
| Security Section       | ✅ Real | `apps/web/src/modules/landing/components/SecuritySection.tsx`       |
| Testimonials           | ✅ Real | `apps/web/src/modules/landing/components/TestimonialsSection.tsx`   |
| Pricing Section        | ✅ Real | `apps/web/src/modules/landing/components/PricingSection.tsx`        |
| Practice Quiz          | ✅ Real | `apps/web/src/modules/landing/components/PracticeQuiz.tsx`          |
| Tech Specs             | ✅ Real | `apps/web/src/modules/landing/components/TechSpecsSection.tsx`      |
| FAQ Section            | ✅ Real | `apps/web/src/modules/landing/components/FAQSection.tsx`            |
| CTA Section            | ✅ Real | `apps/web/src/modules/landing/components/CTASection.tsx`            |
| Footer                 | ✅ Real | `apps/web/src/modules/landing/components/Footer.tsx`                |

---

## Category 18: UI Component Library

| Component           | Location                                                       |
| ------------------- | -------------------------------------------------------------- |
| Dashboard Sidebar   | `components/dashboard/sidebar/`                                |
| Top Navbar          | `components/dashboard/navbar/TopNavbar.tsx`                    |
| Page Header         | `components/dashboard/PageHeader.tsx`                          |
| Production Table    | `components/dashboard/table/ProductionTable.tsx`               |
| Data Table          | `components/dashboard/table/DataTable.tsx`                     |
| Stat Card           | `components/dashboard/card/StatCard.tsx`                       |
| Result Card         | `components/dashboard/card/ResultCard.tsx`                     |
| Call Card           | `components/dashboard/card/CallCard.tsx`                       |
| Appointment Card    | `components/dashboard/card/AppointmentCard.tsx`                |
| Document Card       | `components/dashboard/card/DocumentCard.tsx`                   |
| Modal               | `components/dashboard/modal/Modal.tsx`                         |
| Dropdown            | `components/dashboard/dropdown/Dropdown.tsx`                   |
| Filter              | `components/dashboard/filter/Filter.tsx`                       |
| Search              | `components/dashboard/search/Search.tsx`                       |
| Loading             | `components/dashboard/loading/Loading.tsx`                     |
| Empty State         | `components/dashboard/primitives/index.tsx`                    |
| UI Primitives       | `components/ui/` (button, input, badge, card, dialog, etc.)    |
| Animated Components | `components/ui/animated/` (8 animated components)              |
| Special Effects     | `components/ui/` (particles, magnetic-button, scroll-progress) |

---

## Category 19: Onboarding Flow

| Feature             | Status  | Key Files                                         |
| ------------------- | :-----: | ------------------------------------------------- |
| Onboarding Layout   | ✅ Real | `apps/web/src/app/(onboarding)/layout.tsx`        |
| Plan Selection      | ✅ Real | `apps/web/src/app/(onboarding)/plan/page.tsx`     |
| Onboarding Complete | ✅ Real | `apps/web/src/app/(onboarding)/complete/page.tsx` |

---

## Known Issues / Gaps

1. **Server Actions** — login/register/logout all throw "Not implemented"
2. **Inngest Background Jobs** — serve endpoint disabled (Hono version incompatibility)
3. **OCR** — Document processor has TODO stub for scanned PDFs
4. **Staff Invitation Emails** — Staff created but no email sent
5. **Agent Status Indicator** — Always shows "Online" regardless of actual status
6. **Clinic Settings (greeting/escalation)** — Frontend sends but API doesn't persist
7. **Email Triggering** — Resend integration complete but Inngest disabled, so emails never send
8. **Redis Caching** — Cache class exists but never used for data caching
9. **Stream Response** — `streamResponse()` exists but never called
10. **Active Patients Stat** — Dashboard always shows 0 (hardcoded)
