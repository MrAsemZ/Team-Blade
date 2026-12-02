// Blade Services — Productized, fixed-scope engagements
// Each service has a clear outcome. No invented timelines, prices, or metrics.
// Technical details are in a collapsible "For technical teams" section on the Services page.

export const serviceCategories = [
  {
    id: 'all',
    label: 'All services',
    icon: 'grid',
    description: 'Browse all productized services',
  },
  {
    id: 'systems',
    label: 'Business systems',
    icon: 'layout',
    description: 'Operational software that runs your business — orders, inventory, customers, bookings, internal tools.',
  },
  {
    id: 'websites',
    label: 'Websites',
    icon: 'globe',
    description: 'Marketing sites, landing pages, company websites, and online stores — fast, accessible, content-managed.',
  },
  {
    id: 'engineering',
    label: 'Payments, security & testing',
    icon: 'shield',
    description: 'Specialized engineering services baked into every project — payments, security reviews, quality assurance.',
  },
]

export const services = [
  {
    // Business Systems
    id: 'systems',
    category: 'Business systems',
    items: [
      {
        title: 'Restaurant management system',
        text: 'Your staff can take orders, update tables, and send changes to the kitchen from one place.',
        outcomes: [
          'Unified order flow from front-of-house to kitchen',
          'Real-time table status and waitlist management',
          'Update a menu item once and see the change on every screen',
          'Daily/weekly sales reports with zero manual work',
        ],
        technical: [
          'React + TypeScript frontend, Node.js/Go backend',
          'PostgreSQL with row-level security for multi-tenant',
          'WebSocket for real-time kitchen/order sync',
          'Offline-first POS with background sync',
        ],
      },
      {
        title: 'Sales and customer tracking (CRM)',
        text: 'See who your team last spoke to, which deals are open, and who needs a follow-up.',
        outcomes: [
          'Contact & company records with full interaction history',
          'Deal pipelines with custom stages and probability',
          'Automated follow-up reminders and email templates',
          'Revenue forecasts and activity reports',
        ],
        technical: [
          'React + TypeScript, Node.js/PostgreSQL',
          'Full-text search (PostgreSQL or Meilisearch)',
          'Email integration (SendGrid, Resend, or SMTP)',
          'Webhook API for third-party sync',
        ],
      },
      {
        title: 'Inventory, invoicing, and staff tools',
        text: 'Inventory, invoicing, purchasing, and staff — built in phases so you only pay for what you need now.',
        outcomes: [
          'Stock levels, reorder points, and multi-location tracking',
          'Invoice generation with tax compliance built in',
          'Purchase orders with approval workflows',
          'Staff scheduling, time tracking, and payroll export',
        ],
        technical: [
          'Modular monolith or service-per-domain (your choice)',
          'PostgreSQL with advisory locks for inventory consistency',
          'PDF generation (React-PDF or Puppeteer)',
          'Role-based access control (RBAC) from day one',
        ],
      },
      {
        title: 'Booking & appointment systems',
        text: 'Customers book, you confirm. Calendar sync, reminders, deposits, and no-show protection.',
        outcomes: [
          'Real-time availability with timezone handling',
          'Automated email/SMS reminders and confirmations',
          'Deposit and cancellation policy enforcement',
          'Staff calendar sync (Google, Outlook, CalDAV)',
        ],
        technical: [
          'React + TypeScript, Node.js/PostgreSQL',
          'iCal/CalDAV export for calendar integration',
          'Twilio/SendGrid for SMS/email notifications',
          'Stripe/Payment provider for deposits',
        ],
      },
      {
        title: 'Admin dashboards & internal tools',
        text: 'Replace spreadsheets and scripts with tools your non-technical team can operate safely.',
        outcomes: [
          'Role-based access — support sees only what they need',
          'A record of who changed what and when',
          'Bulk actions with preview and undo',
          'CSV/Excel import with validation and error reporting',
        ],
        technical: [
          'React + TypeScript, Node.js/Go/PostgreSQL',
          'React Admin or custom component library',
          'Row-level security in database',
          'Feature flags for safe rollouts',
        ],
      },
    ],
  },
  {
    // Websites
    id: 'websites',
    category: 'Websites',
    items: [
      {
        title: 'Website and app design',
        text: 'Give customers familiar layouts and controls as they move between screens, including when they use a keyboard.',
        outcomes: [
          'Design tokens (color, type, spacing) in code',
          'Storybook-documented component library',
          'WCAG 2.1 AA compliance out of the box',
          'Core Web Vitals in the green',
        ],
        technical: [
          'React/Vue/Svelte + TypeScript + Tailwind/CSS Modules',
          'Storybook with Chromatic for visual regression',
          'axe-core in CI for accessibility',
          'Lighthouse CI budgets enforced',
        ],
      },
      {
        title: 'Landing pages',
        text: 'Give visitors one clear place to sign up, ask a question, or buy when you launch a campaign.',
        outcomes: [
          'Sub-100ms TTFB on global CDN',
          'A/B test ready with feature flags',
          'Form-to-CRM/webhook integration',
          'Analytics events wired and documented',
        ],
        technical: [
          'Astro/Next.js/Remix + TypeScript',
          'Edge deployment (Cloudflare, Vercel, Netlify)',
          'MDX for content authoring',
          'Plausible/GA4/PostHog via data layer',
        ],
      },
      {
        title: 'Company websites',
        text: 'Marketing site, blog, careers, case studies — content-managed, secure, and fast.',
        outcomes: [
          'Non-technical content edits via headless CMS',
          'Blog with SEO defaults (sitemap, meta, schema)',
          'Careers portal with application tracking',
          'Case study templates with metrics display',
        ],
        technical: [
          'Astro/Next.js + headless CMS (Sanity, Contentful, Strapi)',
          'ISR/SSG for near-instant page loads',
          'Image optimization pipeline (Sharp/Cloudinary)',
          'Structured data (JSON-LD) for rich results',
        ],
      },
      {
        title: 'Online stores with payments',
        text: 'Product catalog, cart, checkout, and order management — integrated with your payment provider.',
        outcomes: [
          'Variant-rich products (size, color, custom options)',
          'Cart persistence across devices',
          'Checkout with saved payment methods',
          'Order dashboard with fulfillment status',
        ],
        technical: [
          'Medusa/Shopify Headless/Custom + Stripe/Payment provider',
          'Idempotent order creation and webhook handling',
          'Tax calculation (TaxJar/Vertex) and compliance',
          'Inventory reservation on checkout start',
        ],
      },
    ],
  },
  {
    // Built into every project
    id: 'engineering',
    category: 'Payments, security & testing',
    items: [
      {
        title: 'Payments & fintech integration',
        text: 'Connect your payment providers and match incoming payments to your records.',
        outcomes: [
          'Multi-processor routing (Stripe, Adyen, Braintree, bank rails)',
          'Double-entry ledger with audit trail',
          'Automated reconciliation and settlement reporting',
          'PCI-DSS SAQ-A or Level 1 readiness',
        ],
        technical: [
          'Node.js/Go/TypeScript payment service',
          'PostgreSQL advisory locks for ledger consistency',
          'Idempotency keys on every mutation',
          'Contract tests for each processor adapter',
        ],
      },
      {
        title: 'Security review',
        text: 'We review your code, test how your software handles risks, and explain which fixes matter first.',
        outcomes: [
          'STRIDE threat model per service boundary',
          'Authenticated penetration test (not just SAST)',
          'SAST/DAST/SCA embedded in CI/CD',
          'Remediation roadmap with severity-weighted priorities',
        ],
        technical: [
          'OWASP ASVS Level 2/3 baseline',
          'Semgrep/CodeQL rules tuned to your stack',
          'Burp Suite / custom scripts for authz testing',
          'Secrets scanning (TruffleHog/GitLeaks) in pipeline',
        ],
      },
      {
        title: 'Testing & quality assurance',
        text: 'We check that important tasks still work after a change, including when another service goes offline.',
        outcomes: [
          'Consumer-driven contract tests (Pact) for every API',
          'Property-based tests for business-critical logic',
          'Chaos experiments for dependency failures',
          'SLOs with error budgets and burn-rate alerting',
        ],
        technical: [
          'Jest/Vitest + Pact + fast-check (TypeScript)',
          'LitmusChaos/Gremlin for resilience validation',
          'Grafana/Prometheus for SLO dashboards',
          'Flaky test detection and quarantine in CI',
        ],
      },
    ],
  },
]