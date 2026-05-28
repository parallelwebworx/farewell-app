# HeartSend — Farewell Gift Card Web App
## Master Build Plan · Agent Roles & Screen Specifications

> **Design System:** Editorial Warmth & Collaborative Joy
> **Stack:** React 18 + Vite + TypeScript · Python 3.11 + Django 5 · PostgreSQL + Redis
> **Figma File:** `Nn0UAFpsnWmTcM6by08Ab3`
> **Version:** 1.0 · April 2025

| Frontend | Backend | Database |
|---|---|---|
| React 18 + Vite + TypeScript | Python 3.11 + Django 5 | PostgreSQL + Redis |
| TailwindCSS + Framer Motion | Django REST Framework + Channels | S3/R2 + Stripe + SendGrid |

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [Design System Tokens](#2-design-system-tokens)
3. [System Architecture](#3-system-architecture)
4. [Database Agent — Schema & Responsibilities](#4-database-agent--schema--responsibilities)
5. [Backend Agent — API & Business Logic](#5-backend-agent--api--business-logic)
6. [Frontend Agent — Screen-by-Screen Build Spec](#6-frontend-agent--screen-by-screen-build-spec)
7. [Build Order & Milestones](#7-build-order--milestones)
8. [Quick Reference Cheat Sheet](#8-quick-reference-cheat-sheet)

---

## 1. Product Overview

HeartSend is a collaborative farewell gift card platform. An organiser creates a digital card, invites colleagues to contribute messages, photos, GIFs and emoji reactions, optionally collects a group monetary gift, and delivers the completed card to the recipient via an immersive animated viewer. The experience is designed to feel like a premium physical keepsake — warm, personal, and joyful — following the **"Digital Keepsake"** design philosophy.

### 1.1 The 7 Screens (from Figma)

| # | Screen Name | Figma Node | Viewport | Primary User |
|---|---|---|---|---|
| 1 | HeartSend Landing Page | `1-147` | Desktop 1280px | Any visitor / Organiser |
| 2 | Card Creation — Template Selection | `1-3` | Desktop 1280px | Organiser |
| 3 | Payment Page | `1-349` | Desktop 1280px | Organiser |
| 4 | Organiser Dashboard | `1-490` | Desktop 1280px | Organiser |
| 5 | Recipient Card Viewer | `1-667` | Desktop 1280px | Recipient |
| 6 | Collaborator Contribution (Mobile) | `1-760` | Mobile 390px | Contributor |
| 7 | Collaborator Contribution with Live Preview | `1-876` | Mobile 390px | Contributor |

### 1.2 Core User Journeys

1. Organiser visits Landing Page → clicks CTA → lands on Card Creation → picks template.
2. Organiser completes card setup → reaches Payment Page → pays for plan.
3. Organiser lands on Dashboard → shares contributor link → monitors progress.
4. Contributor opens link on mobile → adds message/photo/emoji (Screens 6 & 7).
5. On delivery date → Recipient opens the immersive Card Viewer (Screen 5).

---

## 2. Design System Tokens

All agents must reference these tokens. **No raw hex values in source code** — always use CSS custom properties (frontend) or constants (email templates).

### 2.1 Color Tokens

| CSS Variable | Hex | Permitted Usage |
|---|---|---|
| `--surface` | `#fbf9f5` | Main page canvas / body background |
| `--surface-container-low` | `#f5f3ef` | Sidebars, secondary panels, alternate section bg |
| `--surface-container-highest` | `#e4e2de` | Active card zones, focused editors, hover fills |
| `--primary` | `#71585b` | Brand color — gradient start, headings, shadow tint |
| `--primary-container` | `#f8d7da` | Gradient end for hero CTAs, soft decorative fills |
| `--on-primary` | `#FFFFFF` | Text/icons ON primary-colored surfaces |
| `--secondary-container` | `#e8def8` | Secondary action chips, badge fills |
| `--tertiary` | `#476083` | All hyperlinks — never use browser default blue |
| `--tertiary-container` | `#cee0ff` | Collaborative presence badges ("Sarah is editing...") |
| `--outline-variant` | `#d2c3c4` | Ghost border only — must be used at **15% opacity max** |
| `--surface-variant` | `#ece0e0` | Hover state for tertiary/text-only buttons |

### 2.2 Typography Tokens

| Role | Font Family | Size | Usage |
|---|---|---|---|
| `Display-LG` | Noto Serif | 3.5rem | Hero title on Landing Page |
| `Headline-MD` | Noto Serif | 1.75rem | Page headers, section titles |
| `Body-MD` | Plus Jakarta Sans | 0.875rem | All content, contributor messages |
| `Label-SM` | Plus Jakarta Sans | 0.6875rem | Metadata — ALL CAPS, letter-spacing `0.05rem` |

### 2.3 Spacing, Shape & Effects Tokens

| Token | Value | Usage |
|---|---|---|
| `--radius-base` | `1rem` | Cards, inputs, containers |
| `--radius-pill` | `9999px` | Primary & secondary buttons |
| `--section-gap` | `7rem` | Gap between major page sections |
| `--card-gap` | `2rem` | Gap between card list items — **NO divider lines ever** |
| `--shadow-ambient` | `0 20px 40px rgba(113,88,91,0.06)` | Floating modals, active cards, nav bar |
| `--glass-blur` | `backdrop-blur: 12px` | Glassmorphism nav, tooltips, floating toolbars |
| `--glass-bg` | `surface at 80% opacity` | Paired with `--glass-blur` for the "vellum" overlay effect |
| `--transition` | `300ms ease-in-out` | All hover/focus states — this is the **minimum** duration |

### 2.4 No-Line Rule — Hard Prohibitions

> ⚠️ **Frontend Agent must enforce all of these. They are non-negotiable mandates from the design doc.**

- ❌ **NEVER** use 1px solid borders to separate sections — use background color shifts instead.
- ❌ **NEVER** use pure black (`#000000`) or pure white (`#ffffff`) — use surface/dark tokens.
- ❌ **NEVER** use browser default blue for links — use `--tertiary` (`#476083`) only.
- ❌ **NEVER** place more than 3 shadowed elements on a single screen.
- ❌ **NEVER** use divider lines between card/list items — use 2rem vertical gap (`--card-gap`).
- ❌ **NEVER** use square corners on inputs or cards — minimum border-radius is `1rem`.
- ✅ Ghost border fallback (accessibility only): `outline-variant` at **15% opacity maximum**.

---

## 3. System Architecture

### 3.1 Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| Frontend | React 18 + Vite + TypeScript | Component-driven, fast HMR, type-safe design tokens |
| Styling | TailwindCSS + CSS Custom Props | Utility classes + token variables; enforce design system in CSS |
| Animation | Framer Motion | Card reveal, presence indicators, all hover transitions |
| State | Zustand + React Query | Lightweight global state + server state caching |
| Real-time | Django Channels + WebSocket | Live collaborative presence and card preview updates |
| Backend | Python 3.11 + Django 5 | Batteries-included: ORM, migrations, admin, auth all built-in |
| REST API | Django REST Framework (DRF) | Serializers, viewsets, token auth, browsable API |
| Admin | Django Admin (built-in) | Management dashboard for cards, users, payments — zero extra build |
| Auth | DRF TokenAuth + JWT (SimpleJWT) + tokenised links | Organiser login + passwordless contributor link tokens |
| Database | PostgreSQL + Django Migrations | ORM-managed schema — no Alembic needed |
| Cache / WS | Redis + django-redis | WebSocket pub/sub via Channels layer + session/query caching |
| Media | S3 / Cloudflare R2 + django-storages | Photo and GIF uploads from contributors |
| Payments | Stripe | Plan purchase on Payment Page + optional gift pool |
| Email | SendGrid / Resend + Django email backend | Contributor invites, delivery notification to recipient |
| Background Jobs | Celery + Celery Beat | Async task queue replaces APScheduler; Beat for cron scheduling |

### 3.2 Repository Structure

```
heartsend/                    # monorepo root
├── frontend/                 # React + Vite app
│   ├── src/
│   │   ├── pages/            # one file per route/screen
│   │   ├── components/       # shared component library
│   │   └── tokens.css        # all CSS custom properties
│   └── public/
├── backend/                  # Django project root
│   ├── config/               # settings/, urls.py, asgi.py, wsgi.py
│   │   ├── settings/
│   │   │   ├── base.py       # shared settings
│   │   │   ├── local.py      # dev overrides
│   │   │   └── production.py # prod overrides
│   │   └── urls.py           # root URL conf
│   ├── apps/
│   │   ├── accounts/         # User model, auth, JWT
│   │   ├── cards/            # Card, Template models + DRF views
│   │   ├── contributions/    # Contribution model + views
│   │   ├── payments/         # Payment model + Stripe logic
│   │   └── notifications/    # Email service, delivery logic
│   ├── consumers/            # Django Channels WebSocket consumers
│   ├── tasks/                # Celery tasks + Beat schedule
│   └── manage.py
└── infra/                    # Docker, Nginx, .env
```

### 3.3 Route Map (Frontend)

| Route | Screen | Notes |
|---|---|---|
| `/` | Landing Page | Public — no auth required |
| `/create` | Card Creation | Auth required — Organiser only |
| `/checkout/:cardId` | Payment Page | Auth required — after template selection |
| `/dashboard/:cardId` | Organiser Dashboard | Auth required — Organiser only |
| `/contribute/:token` | Contributor (Mobile) | Tokenised link — no login needed |
| `/view/:viewToken` | Recipient Card Viewer | Public link after delivery — read-only |

---

## 4. Database Agent — Schema & Responsibilities

The Database Agent owns the Django model definitions, migrations (`python manage.py makemigrations`), seed data (`management commands`), index strategy, and Redis channel configuration. **With Django, migrations are auto-generated from models** — no separate Alembic needed. All model changes are authored by this agent only — never the Backend or Frontend agents.

### 4.1 Model: `accounts.User` (extends `AbstractUser`)

> Django's built-in `AbstractUser` provides `username`, `email`, `password`, `is_staff`, `is_active`, `date_joined`. Only add custom fields below.

| Field | Type | Notes |
|---|---|---|
| `id` | UUIDField (PK) | Override default int PK with UUID |
| `email` | EmailField (UNIQUE) | Set as `USERNAME_FIELD` |
| `name` | CharField(100) | Display name (replaces first/last name) |
| `is_organiser` | BooleanField | Distinguishes organisers from admin staff |

**Django Admin registration:** `UserAdmin` — searchable by email and name. List display: email, name, is_organiser, date_joined.

### 4.2 Model: `cards.Card`

| Field | Django Field | Notes |
|---|---|---|
| `id` | UUIDField (PK) | |
| `organiser` | ForeignKey(User) | `on_delete=CASCADE` |
| `recipient_name` | CharField(100) | Shown on card and viewer |
| `template` | ForeignKey(Template) | Selected from Screen 2 right panel |
| `status` | CharField with choices | `draft / collecting / delivered / expired` |
| `delivery_date` | DateTimeField | Triggers delivery Celery task |
| `contributor_token` | CharField(128, unique) | Shareable link token |
| `view_token` | CharField(128, unique) | Recipient view link token |
| `gift_pool_enabled` | BooleanField(default=False) | Monetary gift pool toggle |
| `created_at` | DateTimeField(auto_now_add=True) | |

**Django Admin registration:** `CardAdmin` — list display: recipient_name, organiser, status, delivery_date, contributor count. List filter: status. Search: recipient_name, organiser__email. Actions: `mark_delivered`, `resend_invite`.

### 4.3 Model: `contributions.Contribution`

| Field | Django Field | Notes |
|---|---|---|
| `id` | UUIDField (PK) | |
| `card` | ForeignKey(Card) | `on_delete=CASCADE`, `related_name='contributions'` |
| `contributor_name` | CharField(100) | Display name shown on panel in viewer |
| `message` | TextField(blank=True) | Written message from contributor |
| `media_url` | URLField(blank=True) | S3 URL for uploaded photo or GIF |
| `media_type` | CharField with choices | `photo / gif / none` |
| `emoji_reactions` | JSONField(default=dict) | e.g. `{"heart": 3, "tada": 5}` |
| `panel_order` | PositiveIntegerField | Order within card layout |
| `is_approved` | BooleanField(default=True) | Organiser moderation flag |
| `created_at` | DateTimeField(auto_now_add=True) | |

**Django Admin registration:** `ContributionAdmin` — inline on CardAdmin. List display: contributor_name, card, is_approved, media_type, created_at. Action: `approve_selected`, `hide_selected`.

### 4.4 Model: `payments.Payment`

| Field | Django Field | Notes |
|---|---|---|
| `id` | UUIDField (PK) | |
| `card` | ForeignKey(Card) | `on_delete=CASCADE` |
| `stripe_payment_id` | CharField(100, unique) | Stripe PaymentIntent or Session ID |
| `plan_type` | CharField with choices | `basic / premium / enterprise` |
| `amount_cents` | PositiveIntegerField | Amount in smallest currency unit |
| `status` | CharField with choices | `pending / succeeded / failed / refunded` |
| `paid_at` | DateTimeField(null=True) | Set on Stripe webhook confirmation |

**Django Admin registration:** `PaymentAdmin` — list display: card, plan_type, amount_cents, status, paid_at. List filter: status, plan_type. Read-only fields: stripe_payment_id.

### 4.5 Model: `cards.Template`

| Field | Django Field | Notes |
|---|---|---|
| `id` | CharField(50, PK) | e.g. `"warm-floral"`, `"minimal-serif"` |
| `name` | CharField(100) | Display name in Screen 2 left panel |
| `preview_url` | URLField | Thumbnail shown in Screen 2 right panel |
| `config_json` | JSONField | Colors, fonts, layout overrides per template |

**Django Admin registration:** `TemplateAdmin` — list display with preview thumbnail. Data managed entirely via Django Admin — no separate seed scripts needed.

### 4.6 Redis Key Patterns

| Key Pattern | Purpose |
|---|---|
| `ws:presence:{card_id}` | Active contributors on a card — Channels layer group for "Sarah is editing..." badge |
| `cache:session:{user_id}` | Auth session cache via `django-redis` — avoid DB hit on every API request |
| `cache:card:preview:{card_id}` | Cached card preview payload for live preview in Screen 7 |

### 4.7 Django Admin Dashboard — Management Views

> This is the primary reason for choosing Django. The admin dashboard is available at `/admin/` with zero extra frontend build.

| Admin Page | Model | Key Features |
|---|---|---|
| Users | `accounts.User` | Search by email, filter by is_organiser, reset password |
| Cards | `cards.Card` | Filter by status/date, bulk mark_delivered, inline contributions |
| Contributions | `contributions.Contribution` | Inline on Card, bulk approve/hide, media preview |
| Payments | `payments.Payment` | Filter by status/plan, revenue summary, Stripe ID lookup |
| Templates | `cards.Template` | Add/edit/delete templates with preview image |

### 4.8 Database Agent Deliverables

1. Django app structure: `accounts`, `cards`, `contributions`, `payments`, `notifications`.
2. All model definitions with correct field types, choices, indexes and `Meta` ordering.
3. Initial migration files via `python manage.py makemigrations` for all apps.
4. Management command: `python manage.py seed_templates` to populate at least 4 templates.
5. Database indexes: `Card.organiser`, `Card.contributor_token`, `Contribution.card`, `Contribution.is_approved`.
6. `admin.py` registration for all 5 models with list display, filters, search and custom actions.
7. Redis configuration in `settings/base.py` using `django-redis` as the cache backend and Channels layer.

---

## 5. Backend Agent — API & Business Logic

The Backend Agent owns the Django application — DRF API views, URL routing, WebSocket consumers (Django Channels), Celery tasks, email service, and Stripe integration. **This agent must NOT touch frontend files or model/migration files** (those belong to the Database Agent).

### 5.1 API Endpoints by Screen

> All routes registered via DRF `DefaultRouter` + manual `path()` entries in `config/urls.py`. API root at `/api/v1/`. Browsable API available in development at each endpoint URL.

#### Screen 1 — Landing Page

| Method | Route | Auth | DRF View | Purpose |
|---|---|---|---|---|
| `GET` | `/api/v1/templates/` | None | `TemplateListView` | Return list of available card templates |

#### Screen 2 — Card Creation / Template Selection

| Method | Route | Auth | DRF View | Purpose |
|---|---|---|---|---|
| `POST` | `/api/v1/auth/register/` | None | `RegisterView` | Organiser signup (email + name + password) |
| `POST` | `/api/v1/auth/token/` | None | `TokenObtainPairView` (SimpleJWT) | Login — returns JWT access + refresh tokens |
| `POST` | `/api/v1/auth/token/refresh/` | None | `TokenRefreshView` (SimpleJWT) | Refresh access token |
| `POST` | `/api/v1/cards/` | JWT | `CardViewSet.create` | Create new card — returns `id` and `contributor_token` |
| `PATCH` | `/api/v1/cards/{id}/` | JWT | `CardViewSet.partial_update` | Update template, recipient name, delivery date |

#### Screen 3 — Payment Page

| Method | Route | Auth | DRF View | Purpose |
|---|---|---|---|---|
| `GET` | `/api/v1/cards/{id}/summary/` | JWT | `CardViewSet.summary` (`@action`) | Order summary for left aside: card details + plan options |
| `POST` | `/api/v1/payments/intent/` | JWT | `PaymentIntentView` | Create Stripe PaymentIntent — returns `client_secret` |
| `POST` | `/api/v1/payments/webhook/` | Stripe sig | `StripeWebhookView` | Handle Stripe events — update payment status, activate card |

#### Screen 4 — Organiser Dashboard

| Method | Route | Auth | DRF View | Purpose |
|---|---|---|---|---|
| `GET` | `/api/v1/cards/{id}/dashboard/` | JWT | `CardViewSet.dashboard` (`@action`) | Full dashboard data: progress %, contributors, preview |
| `GET` | `/api/v1/cards/{id}/contributors/` | JWT | `CardViewSet.contributors` (`@action`) | List all contributors + submission status |
| `POST` | `/api/v1/cards/{id}/invite/` | JWT | `CardViewSet.invite` (`@action`) | Send invite emails to a list of addresses |
| `PATCH` | `/api/v1/contributions/{id}/approve/` | JWT | `ContributionViewSet.approve` (`@action`) | Approve or hide a contribution |
| `POST` | `/api/v1/cards/{id}/deliver/` | JWT | `CardViewSet.deliver` (`@action`) | Manual early delivery trigger |

#### Screens 6 & 7 — Contributor (Mobile)

| Method | Route | Auth | DRF View | Purpose |
|---|---|---|---|---|
| `GET` | `/api/v1/contribute/{token}/` | Token | `ContributeView.get` | Validate token — return card context (recipient name, theme) |
| `POST` | `/api/v1/contribute/{token}/message/` | Token | `ContributeView.message` | Submit message + emoji reactions |
| `POST` | `/api/v1/contribute/{token}/media/` | Token | `ContributeView.media` | Upload photo/GIF (multipart) — returns S3 URL |
| `GET` | `/api/v1/contribute/{token}/preview/` | Token | `ContributeView.preview` | Live card preview payload for Screen 7 |
| `WS` | `/ws/card/{card_id}/` | Token | `CardPresenceConsumer` | Django Channels — broadcast presence + preview updates |

#### Screen 5 — Recipient Card Viewer

| Method | Route | Auth | DRF View | Purpose |
|---|---|---|---|---|
| `GET` | `/api/v1/view/{viewToken}/` | None | `CardViewerView` | Return full card payload — all approved contributions |
| `GET` | `/api/v1/view/{viewToken}/pdf/` | None | `CardPDFView` | Generate and stream PDF keepsake download |

### 5.2 WebSocket — Django Channels Consumers

WebSocket handled by `CardPresenceConsumer` in `backend/consumers/card_consumer.py` using Django Channels + Redis channel layer.

```python
# consumers/card_consumer.py (outline)
class CardPresenceConsumer(AsyncWebsocketConsumer):
    async def connect(self):     # validate token, join group
    async def disconnect(self):  # leave group, broadcast departure
    async def receive(self):     # handle incoming message types
    async def presence_update(self, event):  # broadcast to group
    async def preview_update(self, event):   # broadcast to group
```

Two event types broadcast over the `card_{card_id}` channel group:

```json
// Presence update
{ "type": "presence_update", "user_name": "Sarah", "action": "joined" }

// Preview update
{ "type": "preview_update", "card_id": "...", "contributions": [...] }
```

ASGI routing in `config/asgi.py` — HTTP requests handled by Django, WebSocket paths routed to Channels.

### 5.3 Background Jobs (Celery + Celery Beat)

> Celery replaces APScheduler. Workers process async tasks; Beat handles cron-style periodic tasks. Both use Redis as the broker.

| Task | Celery Task Name | Schedule | Logic |
|---|---|---|---|
| Delivery Scheduler | `tasks.deliver_due_cards` | Every 1 hour (Beat) | Query cards WHERE `delivery_date <= now()` AND `status = collecting` → mark delivered, send recipient email |
| Contributor Reminder | `tasks.send_contributor_reminders` | Every day at 09:00 (Beat) | 3 days before `delivery_date`, email contributors who have not submitted |
| Expiry Cleanup | `tasks.expire_stale_drafts` | Every day at 02:00 (Beat) | Cards in "draft" for > 30 days with no payment → mark expired |
| Send Invite Email | `tasks.send_invite_email` | Async (on-demand) | Triggered when organiser clicks "Invite" on Dashboard |
| Generate PDF | `tasks.generate_card_pdf` | Async (on-demand) | Triggered by `/api/v1/view/{token}/pdf/` request |

### 5.4 Backend Agent Deliverables

1. Django project scaffold: `config/settings/` (base, local, production), `config/urls.py`, `config/asgi.py`.
2. DRF ViewSets and Views for all endpoints in 5.1, with serializers for every model.
3. SimpleJWT setup: `TokenObtainPairView`, `TokenRefreshView`, custom claims if needed.
4. Contributor token middleware: custom DRF authentication class that validates `contributor_token` from URL.
5. Stripe PaymentIntent creation view + `StripeWebhookView` with signature verification.
6. S3 media upload via `django-storages` — file-type validation (images/GIFs only, 10MB max).
7. Django Channels consumer (`CardPresenceConsumer`) with Redis channel layer.
8. Celery app setup (`tasks/celery.py`) + Beat schedule for the 3 periodic tasks in 5.3.
9. Email backend configuration (SendGrid via SMTP or API) + email templates for invites and delivery.
10. PDF generation Celery task using WeasyPrint or Playwright headless.

---

## 6. Frontend Agent — Screen-by-Screen Build Spec

The Frontend Agent owns the entire React application. Every component must consume design tokens from `tokens.css` via CSS custom properties. **No hardcoded colors, no 1px dividers, no pure black/white, no default blue links.** All interactive states use Framer Motion at minimum 300ms ease-in-out.

---

### Screen 1 — HeartSend Landing Page | 1280px Desktop

**Figma node:** `1-147` | **Size:** 1280 × 3953px
**Layers:** Hero Section · Features Bento Grid · How It Works · Testimonials · Final CTA · Footer · TopNavBar

#### TopNavBar (Glassmorphism — globally injected)
- Fixed top. Background: `var(--surface)` at 80% opacity + `backdrop-blur: 12px`. Shadow: `var(--shadow-ambient)`.
- Left: HeartSend wordmark (Noto Serif, `--primary`). Right: nav links (`--tertiary`) + gradient CTA pill.
- Gradient CTA: `linear-gradient(135deg, var(--primary), var(--primary-container))`.
- No bottom border — separation via shadow only.

#### Hero Section — Intentional Asymmetry
- Two-column layout. Text block left-aligned, offset top by `3rem` versus right illustration column.
- H1: Display-LG (Noto Serif 3.5rem), color `--primary`. **NOT centered** — editorial offset.
- Sub-copy: Body-MD (Plus Jakarta Sans), color `--tertiary`.
- CTA button: Gradient pill. Framer Motion `whileHover` scale `1.02`, `300ms`.
- Background: `var(--surface)`. Section below uses `var(--surface-container-low)` — color shift, no border.

#### Section — Features Bento Grid
- Background: `var(--surface-container-low)`.
- Bento grid: 3-column asymmetric (1 large card + 2 smaller). Cards: `--radius-base` (1rem).
- Card fill: `var(--surface)`. Ambient shadow on hover only. Transition: `300ms`.
- No divider lines — use `--card-gap` (2rem) between cards.

#### Section — How It Works
- Background: `var(--surface)`. Heading: Headline-MD (Noto Serif 1.75rem), `--primary`.
- Steps: Numbered with `--primary` circles, connected by a dotted path in `--outline-variant`.

#### Section — Testimonials
- Background: `var(--surface-container-low)`.
- Cards: `--surface` fill, `--radius-base`. Avatar ring: `--tertiary-container` (`#cee0ff`).

#### Section — Final CTA
- Figma layer `"Overlay+Blur"` RECTANGLE: implement as `position: absolute` pseudo-element with glassmorphism.
- Gradient background section (`--primary` → `--primary-container` at low opacity).
- Single full-width gradient pill button. Heading: Noto Serif, `--on-primary`.

---

### Screen 2 — Card Creation / Template Selection | 1280px Desktop

**Figma node:** `1-3` | **Size:** 1280 × 2108px
**Layers:** Progress Stepper · Left Panel: Configuration · Right Panel: Live Preview

#### Progress Stepper
- Horizontal stepper: Step 1 (active) → Step 2 → Step 3.
- Active step: `--primary` fill pill. Completed: `--secondary-container`. Inactive: `--surface-container-highest`.
- Connector line: `--outline-variant` at 15% opacity. Label-SM text below each step.

#### Left Panel: Configuration (~40% width)
- Background: `var(--surface-container-low)`.
- Form inputs: fill `var(--surface-container-low)`. Active: ghost border `--primary` at 20% opacity (1px).
- Template thumbnail grid: scrollable list. Selected: `--primary` ghost border (15% opacity) + ambient shadow lift.
- All labels: Label-SM (all-caps, `letter-spacing: 0.05rem`).

#### Right Panel: Live Preview (~60% width)
- Background: `var(--surface-container-highest)`.
- Live card preview: updates reactively as organiser selects template and fills recipient name.
- Preview frame: `--radius-base`, ambient shadow, no border.
- Empty state: "Select a template to see a live preview" in `--outline-variant`.

---

### Screen 3 — Payment Page | 1280px Desktop

**Figma node:** `1-349` | **Size:** 1280 × 1196px
**Layers:** Header · Aside Left: Order Summary · Section Right: Payment Methods

#### Header
- Page title: Headline-MD (Noto Serif 1.75rem), `--primary`. Background: `var(--surface)`. No bottom border.

#### Aside Left — Order Summary
- Background: `var(--surface-container-low)`. Border-radius: `--radius-base`.
- Shows: template thumbnail, recipient name, delivery date, selected plan. No divider lines — 2rem gaps.
- Plan selector: Radio-card style. Selected: `--primary` ghost border (15% opacity) + `--surface` fill.

#### Section Right — Payment Methods
- Stripe Elements embedded. Style to match: `--surface-container-low` fill, `--radius-base`, no hard borders.
- Payment method tabs: `--surface-container-highest` for active tab.
- Submit button: full-width gradient pill CTA.
- Security note: Label-SM, `--tertiary` color, shield/lock icon.

---

### Screen 4 — Organiser Dashboard | 1280px Desktop

**Figma node:** `1-490` | **Size:** 1280 × 1296px
**Layers:** Hero Header (+ Quick Progress) · Left Column: Delivery & Contributors · Right Column: Message Preview

#### Hero Header
- Full-width. Background: `var(--surface-container-low)`.
- Card title + recipient name: Headline-MD (Noto Serif). Action buttons: Secondary pill style.
- "Quick Progress" bar: `--primary` fill, `--surface-container-highest` track. Percentage: Label-SM.

#### Left Column — Delivery & Contributors
- Delivery countdown: Large display number (Noto Serif), `--primary`. "X days remaining" Label-SM.
- Contributor list: avatar + name + status badge. **NO divider lines** — 2rem gap between items.
- Status badges: Submitted → `--tertiary-container` (`#cee0ff`). Pending → `--surface-container-highest`.
- Inline invite input: GhostInput + secondary pill "Send" button.

#### Right Column — Message Preview
- Background: `var(--surface-container-highest)`.
- Scrollable list of contribution panels. Each: `--surface` fill, `--radius-base`, ambient shadow on hover.
- Moderation: Approve/Hide toggle per panel — soft toggle style, no hard border.

---

### Screen 5 — Recipient Card Viewer | 1280px — Immersive Focus Mode

**Figma node:** `1-667` | **Size:** 1280 × 1024px
**Layers:** Main Immersive Canvas · Central Card Stage · Nav Arrows · Minimal Header · Focused Footer · Collaborative Floating Badge

#### Main Immersive Canvas
- Full-bleed `--surface` background. Two RECTANGLE `Overlay+Blur` layers = soft ambient bokeh effect (`position: absolute`, `pointer-events: none`).
- TopNavBar: `variant="minimal"` — suppressed to logo only *(Figma: "Shell suppressed for Focus Mode")*.

#### The Central Card Stage
- **"Hint of Next Card"** RECTANGLE: positioned behind active card, slightly offset + scaled `0.96`. Fill: `--surface-container-low`.
- **Active Card Container:** `--surface` fill, `--radius-base`, ambient shadow. Framer Motion: horizontal slide + fade between panels.
- **Left/Right Arrow Buttons:** Glassmorphism (`--surface` 80% + blur 12px), pill, `--primary` icon. Hover: ambient shadow.

#### Footer — Focused Actions Shell
- **Pagination:** 6 RECTANGLE pill indicators. Active: `--primary`. Inactive: `--surface-container-highest`.
- **Primary Actions (3 buttons):** "Download PDF" (gradient pill) · "Share" (secondary) · "Send Thanks" (tertiary text).
- **"Digital Gift Card Teaser"** panel: revealed at end-state card. `--surface` fill, `--tertiary-container` badge, ambient shadow.

#### Collaborative Floating Badge
- Floating bottom-left. `--tertiary-container` (`#cee0ff`) pill. Stacked contributor avatars.
- "X people signed this card". Framer Motion: float-in animation on page load.

---

### Screens 6 & 7 — Collaborator Contribution | Mobile 390px

**Figma node:** `1-760` (Screen 6), `1-876` (Screen 7)
**Screen 7 adds:** `Section — Live Card Preview` between Hero Header and Message Editor.

#### Header — TopAppBar
- Mobile app bar. Glassmorphism: `--surface` 80% + `backdrop-blur: 12px`. No bottom border.
- Left: Back arrow (css-transform chevron). Center: card title (Noto Serif, `--primary`). Right: action button.

#### Section — Hero Header
- Recipient name: Headline-MD. Organiser intro: Body-MD. Background: `--surface`.

#### Section — Live Card Preview *(Screen 7 only)*
- Horizontal scrollable mini-preview of the card in its current state.
- Container: `--radius-base`, ambient shadow (ghost border at 15% opacity for container edge).
- Updates in real-time via WebSocket subscription.

#### Section — Message Editor Card
- Contributor name input + textarea. Fill: `--surface-container-low`. Radius: `--radius-base`. No hard border.
- Active/focused: ghost border (`--primary` at 20% opacity). Character counter: Label-SM, `--outline-variant`.

#### Collaborative Presence (Bento-style)
- Two bento cells: "X people have signed" (`--tertiary-container` fill) + "Y days left" (`--surface-container-highest` fill).
- `--radius-base` on both cells. No dividers.

#### Section — Media Upload Options
- Photo button + GIF button: secondary pill style. On selection: thumbnail preview with remove (×) button.

#### Section — Emoji Reactions Row
- Horizontal scroll row of emoji chips. Selected: `--secondary-container` + `--primary` ghost border (15%). Unselected: `--surface-container-highest`. Pill shape.

#### CTA Section
- Primary: "Sign the Card" — full-width gradient pill. Framer Motion `whileTap` scale `0.97`.
- Below: privacy note in Label-SM, `--tertiary` color.

#### Bottom NavBar
- 4 tabs: Message | Preview | Reactions | Media. Active: `--primary`. Inactive: `--outline-variant`.
- Background: `--surface` 80% + `backdrop-blur: 12px`. No top border.

---

### 6.1 Shared Component Library

| Component | Design Spec |
|---|---|
| `<TopNavBar variant />` | Props: `default \| minimal \| dashboard`. Glassmorphism fixed. `minimal` = Focus Mode (Screen 5). |
| `<GradientButton />` | Gradient pill (`--primary` → `--primary-container`). Framer `whileHover` scale `1.02`. |
| `<SecondaryButton />` | `--secondary-container` bg, no border, pill. `whileHover` scale `1.01`. |
| `<TertiaryButton />` | Text-only in `--primary`. `whileHover` bg: `--surface-variant`. No border. |
| `<CardPanel />` | Contribution panel. `--surface` fill, `--radius-base`, ambient shadow on hover. No divider. |
| `<PresenceBadge />` | `--tertiary-container` (`#cee0ff`) pill. "Sarah is editing..." Stacked avatars. |
| `<GhostInput />` | Fill: `--surface-container-low`. Active: `--primary` 20% opacity ghost border. No hard border. |
| `<VellumTooltip />` | Glassmorphism: blur 12px + `--surface-container-highest` at 80% opacity. |
| `<PaginationDots />` | RECTANGLE pills. Active: `--primary`. Inactive: `--surface-container-highest`. |
| `<EmojiChip />` | Selected: `--secondary-container`. Unselected: `--surface-container-highest`. Pill. |
| `<StatusBadge />` | Submitted: `--tertiary-container`. Pending: `--surface-container-highest`. Label-SM text. |
| `<BentoCard />` | Asymmetric grid cell. `--surface` fill, `--radius-base`. Hover: ambient shadow, `300ms`. |

### 6.2 Frontend Agent Deliverables

1. `tokens.css` with every CSS custom property from Section 2 (colors, spacing, radius, shadows, transitions).
2. Google Fonts import: Noto Serif (400, 700) + Plus Jakarta Sans (400, 500, 600, 700).
3. All 12 shared components in 6.1 with Storybook stories.
4. All 7 route pages (Screens 1–7) consuming backend APIs from Section 5.1.
5. React Query hooks for all REST endpoints.
6. `usePresence()` and `useLivePreview()` WebSocket hooks for Screens 6 & 7.
7. Framer Motion: card slide animation (Screen 5), float-in badge, bento hover, hero CTA.
8. Responsive strategy: Screens 6 & 7 mobile-only (390px). Screens 1–5 desktop (1280px min-width).
9. Stripe Elements on Screen 3 styled to match design tokens.
10. PDF download: trigger `/api/v1/view/{token}/pdf/` and handle blob download.

---

## 7. Build Order & Milestones

### Phase 1 — Foundation (Week 1) · All agents parallel

| Agent | Milestone | Tasks |
|---|---|---|
| Database | Models & Migrations Ready | All 5 Django models defined, `makemigrations` run, indexes set, `admin.py` registered, `seed_templates` command written |
| Backend | Django Scaffold | `config/` settings split, DRF installed, SimpleJWT configured, Celery app wired, `/admin/` accessible |
| Frontend | Design System | `tokens.css`, font imports, all 12 shared components, Storybook running |

### Phase 2 — Core Flow (Weeks 2–3)

| Agent | Milestone | Tasks |
|---|---|---|
| Backend | Auth + Cards API | `RegisterView`, SimpleJWT token views, `CardViewSet` CRUD — all tested via DRF browsable API |
| Frontend | Screens 1 & 2 | Landing Page (all 5 sections) + Card Creation (stepper, dual-panel, live preview) |
| Database | Media & Storage | `django-storages` S3 config, contributor/view token generation utility in model manager |
| Backend | Payments | `PaymentIntentView`, `StripeWebhookView` with sig verification, plan activation signal |
| Frontend | Screen 3 | Payment Page: Stripe Elements + order summary aside |

### Phase 3 — Collaboration (Week 4)

| Agent | Milestone | Tasks |
|---|---|---|
| Backend | Contributor API + Channels | All `ContributeView` endpoints, media upload via django-storages, `CardPresenceConsumer` + Redis channel layer |
| Frontend | Screens 6 & 7 | Mobile contributor flow: message editor, emoji row, media upload, presence badge, live preview |
| Backend | Dashboard API | Dashboard/contributors actions on `CardViewSet`, `ContributionViewSet.approve`, invite Celery task |
| Frontend | Screen 4 | Organiser Dashboard: hero progress, contributor list, message preview + moderation |

### Phase 4 — Delivery & Polish (Week 5)

| Agent | Milestone | Tasks |
|---|---|---|
| Backend | Delivery Engine | Celery Beat schedule: `deliver_due_cards`, `send_contributor_reminders`, `expire_stale_drafts` + PDF Celery task |
| Frontend | Screen 5 | Recipient Card Viewer: immersive canvas, card stack effect, pagination, gift teaser, floating badge |
| All Agents | Integration QA | Full E2E: create → pay → contribute → deliver → view → PDF download + Django Admin spot-checks |

### 7.1 Agent Boundaries — Hard Rules

> ⚠️ **Violating these causes merge conflicts and rework. Each agent owns its layer exclusively.**

| Agent | MUST NOT touch |
|---|---|
| Database Agent | Any DRF views/serializers, any React/TSX components, any CSS/HTML. Owns only: `apps/*/models.py`, `apps/*/migrations/`, `apps/*/admin.py`, Redis config in settings. |
| Backend Agent | Any React `.tsx/.jsx` files, any CSS, any `models.py` or `migrations/` files. Owns only: `apps/*/views.py`, `apps/*/serializers.py`, `apps/*/urls.py`, `consumers/`, `tasks/`. |
| Frontend Agent | Any Python files, any Django files, any migration files. Owns only: `frontend/src/`, `frontend/public/`, `tokens.css`. |

---

## 8. Quick Reference Cheat Sheet

### Design Rules — Frontend Agent Memorise

| | Rule |
|---|---|
| ✅ | Section separation: shift background color (e.g. `--surface` → `--surface-container-low`). **Never** use 1px dividers. |
| ✅ | Buttons: Primary = gradient pill · Secondary = `--secondary-container` pill · Tertiary = text-only + `--surface-variant` hover. |
| ✅ | All hover/focus states: `transition: all 300ms ease-in-out`. Minimum — never go faster. |
| ✅ | Floating elements (nav, tooltips, bottom bar): `var(--surface)` 80% opacity + `backdrop-blur: 12px`. |
| ✅ | Hero sections: intentional asymmetry. Offset image vs text block — never fully centered. |
| ✅ | Presence badges: always `--tertiary-container` (`#cee0ff`) fill. No exceptions. |
| ✅ | Links: `--tertiary` (`#476083`). Never browser default blue. |
| ❌ | NO 1px solid borders for layout separation. Use background color shifts. |
| ❌ | NO pure black (`#000`) or pure white (`#fff`) anywhere in the UI. |
| ❌ | NO more than 3 elements with `box-shadow` on the same screen. |
| ❌ | NO square corners on inputs or cards. Minimum `border-radius: 1rem` (`--radius-base`). |

### Environment Variables

| Variable | Owner Agent |
|---|---|
| `DATABASE_URL` | Database Agent — PostgreSQL connection string |
| `REDIS_URL` | Database Agent — Redis connection string (broker + channel layer) |
| `DJANGO_SECRET_KEY` | Backend Agent |
| `DJANGO_DEBUG` | Backend Agent |
| `DJANGO_ALLOWED_HOSTS` | Backend Agent |
| `SIMPLE_JWT_SECRET` | Backend Agent (if using separate signing key) |
| `STRIPE_SECRET_KEY` | Backend Agent |
| `STRIPE_WEBHOOK_SECRET` | Backend Agent |
| `AWS_S3_BUCKET` / `CLOUDFLARE_R2_BUCKET` | Backend Agent |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | Backend Agent |
| `SENDGRID_API_KEY` | Backend Agent |
| `CELERY_BROKER_URL` | Backend Agent (usually same as `REDIS_URL`) |
| `VITE_API_BASE_URL` | Frontend Agent |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Frontend Agent |

### API Base URLs (Development)

```
REST API:      http://localhost:8000/api/v1/
WebSocket:     ws://localhost:8000/ws/
Django Admin:  http://localhost:8000/admin/
DRF Browsable: http://localhost:8000/api/v1/<endpoint>/  (dev only)
Celery Flower: http://localhost:5555/  (task monitoring)
Frontend Dev:  http://localhost:5173
```

---

*HeartSend Master Build Plan · Django Edition · v1.1 · April 2025*
