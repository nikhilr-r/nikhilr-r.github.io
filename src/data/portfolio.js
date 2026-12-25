import { 
  Brain, 
  Cloud, 
  ShieldCheck, 
  Database, 
  Cpu, 
  Code2, 
  Terminal, 
  FileScanIcon,
  NewspaperIcon
} from "lucide-react";

export const PORTFOLIO_DATA = {
  // 1. Personal Identity
  name: "Nikhil Rajput",
  role: "Full-Stack / Backend Systems Engineer",
  
  // 2. The "Hero" Tagline
  bio: "Engineering high-throughput backend architectures, scalable cloud infrastructure, and AI systems.",
  
  // 3. Tech Stack (For the Marquee or Skills section)
  techStack: [
    "Python",
    "PyTorch",
    "TypeScript",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Supabase",
    "Cloudflare",
    "Prisma",
    "React",
    "Electron",
    "SQLite",
    "Docker",
    "Java",
    "C++",
    "C",
    "SQL",
    "MongoDB",
    "Android",
    "PHP",
    "HTML",
    "CSS"
  ],

  // 4. Social Links
  socials: {
    github: "https://github.com/nikhilr-r",
    linkedin: "https://www.linkedin.com/in/nikhil-rajput-nr1906/",
    email: "mailto:rajputnikhil1906@gmail.com"
  },

  // 5. PROJECTS (List-based layout)
  projects: [
    {
      title: "House of Draave — Luxury D2C Fragrance E-Commerce Platform",
      clientProject: true,
      category: "client",
      badge: "Commercial Client Project",
      role: "Full-Stack Developer & Frontend Performance Engineer",
      period: "2026–Present",
      description: "A production-ready, serverless D2C luxury fragrance e-commerce platform delivering a cinematic editorial shopping experience with sub-second edge delivery, dynamic catalog and launch-offer management, end-to-end Cashfree payment processing, and automated transactional communications — operating on a zero-fixed-cost cloud architecture.",
      challenges: [
        {
          title: "Serverless Order & Payment Pipeline (7 Deno/TypeScript Edge Functions)",
          solution: "Engineered 7 Supabase Edge Functions (get-products, create-order, verify-payment, cashfree-webhook, track-order, shipping-config, admin-shipping) on PostgreSQL with Row-Level Security to decouple checkout, order state transitions, and public tracking without maintaining a dedicated backend server."
        },
        {
          title: "Tamper-Proof Pricing & 'First 15 Patrons' Launch Offer Engine",
          solution: "Enforced strict server-side price and stock validation during order creation (create-order) against PostgreSQL product records and real-time 'First 15 Patrons — 15% OFF' offer tracking, completely preventing client-side price manipulation."
        },
        {
          title: "Idempotent Dual-Layer Payment Verification (Cashfree Production)",
          solution: "Integrated Cashfree Production Redirect Web Checkout with dual verification — immediate return-URL verification (verify-payment) backed by asynchronous, HMAC-SHA256 signature-verified webhooks (cashfree-webhook) to guarantee accurate order confirmation even on network drop-offs."
        },
        {
          title: "60 FPS Cinematic Storefront, Bottle Personalization & Retention",
          solution: "Built a Vanilla JS hash-routed SPA on Cloudflare Pages with GPU-composited bottle-opening & fragrance-spray micro-animations, custom bottle-engraving personalization, live order tracking (track-order), and domain-verified SPF/DKIM Resend emails (orders@houseofdraave.in)."
        }
      ],
      highlights: [
        "Built and deployed a serverless D2C luxury storefront on Cloudflare Pages, Supabase (PostgreSQL + 7 Deno Edge Functions), Cashfree Payments (Production), and Resend transactional email.",
        "Engineered tamper-proof server-side order creation, dynamic 'First 15' promotional pricing, dual-layer payment verification (redirect + HMAC-SHA256 webhooks), live order tracking, and custom bottle-engraving personalization.",
        "Delivered a responsive 360px–1920px, 60 FPS luxury UI featuring optimized hero video, interactive product animations, prefers-reduced-motion accessibility, and SEO (robots.txt + sitemap.xml)."
      ],
      isPrivate: true,
      privateNote: "Proprietary Commercial System (Client NDA)",
      link: "https://houseofdraave.in",
      tags: [
        "JavaScript SPA",
        "Supabase",
        "PostgreSQL",
        "Deno Edge Functions",
        "Cloudflare Pages",
        "Cashfree Payments",
        "Resend API",
        "Row-Level Security",
        "HMAC-SHA256"
      ],
      architecture: {
        layers: [
          {
            id: "client",
            tag: "01 Client",
            title: "Storefront SPA & Admin",
            nodes: ["Hash Router & Cart State", "API Client (api-client.js)", "Admin Console UI"]
          },
          {
            id: "edge-cdn",
            tag: "02 Edge / CDN",
            title: "Cloudflare Pages",
            nodes: ["Global Immutable Cache", "_headers Security Policy", "HTTPS + CORS Allowlist"]
          },
          {
            id: "api",
            tag: "03 Serverless API",
            title: "7 Deno Edge Functions",
            nodes: ["get-products / shipping-config", "create-order / track-order", "verify-payment / cashfree-webhook"]
          },
          {
            id: "db",
            tag: "04 Database",
            title: "PostgreSQL + RLS",
            nodes: ["products & app_config", "orders & order_items", "payments & audit_logs"]
          },
          {
            id: "external",
            tag: "05 Gateways",
            title: "Payment & Email",
            nodes: ["Cashfree PG (Hosted)", "HMAC-SHA256 Webhooks", "Resend API (SPF/DKIM)"]
          }
        ],
        flows: [
          { from: "SPA", to: "create-order", label: "Server-authoritative paise totals" },
          { from: "create-order", to: "Cashfree PG", label: "createCashfreePGOrder()" },
          { from: "Cashfree PG", to: "cashfree-webhook", label: "Async HMAC-SHA256 + 300s window" },
          { from: "1st PAID Flip", to: "Resend API", label: "sendOrderConfirmationEmail()" }
        ],
        lifecycle: [
          {
            title: "Server-Authoritative Price Sync & Order Initialization",
            detail: "api-client.js hydrates live minor-unit (paise) prices and launch offer quota via get-products (no-store). On checkout, create-order ignores client totals, re-fetches active products & app_config, clamps quantities (1–10), recomputes subtotal/discount/shipping server-side, and writes PENDING_PAYMENT rows."
          },
          {
            title: "Payment Session Creation (createCashfreePGOrder)",
            detail: "create-order invokes Cashfree PG /orders with server-side credentials, mapping internal orders.id to gateway order_id and returning paymentSessionId + cfOrderId to launch the hosted checkout."
          },
          {
            title: "Dual-Path Settlement & Replay Protection",
            detail: "cashfree-webhook fails closed if CASHFREE_WEBHOOK_SECRET is missing, validates x-webhook-signature via Web Crypto HMAC-SHA256 with a 300s replay window + timingSafeEqual, checks UNIQUE webhookEventId, and verifies amount parity (±0.05). Browser return triggers verify-payment as a fallback."
          },
          {
            title: "Atomic State Flip & Exactly-Once Email Dispatch",
            detail: "Both paths race safely via .update({ paymentStatus: 'PAID' }).eq('id', order.id).neq('paymentStatus', 'PAID').select('id'). Only the caller returning a flipped row triggers sendOrderConfirmationEmail() via Resend."
          }
        ],
        security: [
          {
            title: "PostgreSQL Row-Level Security (RLS)",
            detail: "Enabled across all 6 tables; public SELECT restricted to active products and shipping_* config. All orders, order_items, and payments writes require service_role inside Edge Functions."
          },
          {
            title: "CORS Allowlist & Security Headers",
            detail: "Origin allowlist with Vary: Origin in _shared/cors.ts; _headers enforces X-Frame-Options: DENY, nosniff, and HSTS preload."
          },
          {
            title: "Admin & Tracking Isolation",
            detail: "admin-shipping uses constant-time safeEqual Bearer check; track-order strips PostgREST filter-injection chars and requires orderNumber + exact email or 10-digit phone."
          }
        ],
        performance: [
          {
            title: "B-Tree & Unique Indexing",
            detail: "Indexes on products(slug, isActive), order_items(orderId), and unique constraints on orders(orderNumber) & payments(webhookEventId)."
          },
          {
            title: "Tiered Edge Caching",
            detail: "Static /assets/* served with max-age=31536000, immutable on Cloudflare Pages; index.html uses no-cache; get-products uses no-store."
          },
          {
            title: "Parallelized Reads",
            detail: "Edge functions batch independent products and app_config queries concurrently via Promise.all to minimize invocation latency."
          }
        ]
      }
    },
    {
      title: "Industrial ERP, Accounting Engine & WhatsApp Dispatch Pipeline",
      clientProject: true,
      category: "client",
      badge: "Commercial Client Project",
      role: "Full-Stack / Backend Systems Engineer",
      period: "07.2026–Present",
      description: "A production industrial ERP and double-entry financial accounting system engineered for a commercial timber enterprise. Architected high-speed POS invoicing with atomic ACID transactions, row-level concurrency locking on inventory batches, multi-split payment reconciliation (Cash, Bank UPI, Credit Khata), and an asynchronous WhatsApp Cloud API notification engine for automated tax invoice dispatch.",
      challenges: [
        {
          title: "Custom WhatsApp Business API Engine with Dynamic Parameterized Templates",
          solution: "Architected an asynchronous notification pipeline decoupled from the checkout HTTP cycle using background retry queues with exponential backoff and webhook delivery tracking (sent, delivered, read, failed). Dynamically interpolates customer names, invoice numbers, payment splits, and authenticated PDF download URLs without blocking in-store POS checkouts."
        },
        {
          title: "Atomic ACID Transactions & Concurrency Control in POS Invoicing",
          solution: "Encapsulated invoice generation, multi-item batch deductions, compound GST tax splits (CGST/SGST/IGST), and debtor ledger updates inside Prisma $transaction atomic blocks with row-level pessimistic locking on SKU inventory batches to eliminate race conditions and overselling."
        },
        {
          title: "Multi-Split Payment Tracking (Cash, Bank Transfer, UPI & Credit Khata)",
          solution: "Normalized polymorphic payment records into an automated double-entry ledger. Segregates physical cash register drawer inflows from verified bank deposits while recalculating rolling debtor balances and enforcing credit limits."
        },
        {
          title: "Multi-Tier Role-Based Access Control (RBAC) & Immutable Data Auditing",
          solution: "Implemented JWT middleware enforcing role tiers (Boss, Manager, Cashier), shielding proprietary supplier purchase margins and financial P&L reports while recording all stock mutations and discount overrides into an immutable audit changelog."
        }
      ],
      highlights: [
        "Architected an asynchronous WhatsApp Business API notification pipeline with a custom template engine, dispatching dynamic invoice receipts and balance reminders with automated retry queues.",
        "Enforced ACID transactional integrity using Prisma $transaction blocks, orchestrating concurrent inventory deductions, multi-split payment logging (Cash, Bank UPI, Credit Khata), and customer ledger updates with zero race conditions.",
        "Engineered a double-entry financial ledger service segregating cash drawer registers from bank accounts, automating debtor balances, credit limits, and aging payment reports.",
        "Implemented multi-tier Role-Based Access Control (RBAC: Boss, Manager, Cashier) via JWT middleware, safeguarding proprietary purchase margins and financial P&L records."
      ],
      isPrivate: true,
      privateNote: "Proprietary Commercial System (Client NDA)",
      tags: [
        "Node.js",
        "Express.js",
        "TypeScript",
        "Prisma ORM",
        "PostgreSQL",
        "WhatsApp Cloud API",
        "React 19",
        "Tailwind CSS",
        "Docker",
        "ACID Transactions",
        "RBAC"
      ],
      architecture: {
        layers: [
          {
            id: "client",
            tag: "01 Client",
            title: "React 18 + Vite SPA",
            nodes: ["Billing / Purchase / Stock UI", "Socket.IO Live Client", "Client PDF Export (jsPDF)"]
          },
          {
            id: "edge",
            tag: "02 Reverse Proxy",
            title: "Nginx Gateway",
            nodes: ["TLS Termination", "Static Bundle Serving", "REST & WSS Proxy"]
          },
          {
            id: "api",
            tag: "03 API & RT",
            title: "Express + Socket.IO",
            nodes: ["Helmet + Rate Limiters", "JWT + 4-Role RBAC Guards", "Sales / Stock / Payment Svc"]
          },
          {
            id: "db",
            tag: "04 Persistence",
            title: "Prisma + SQLite (WAL)",
            nodes: ["$transaction (15s timeout)", "StockCell & BrandRate", "AuditLog & Ledger Tables"]
          },
          {
            id: "async",
            tag: "05 Post-Commit",
            title: "Events & Backups",
            nodes: ["Socket.IO SALE_CREATED", "WhatsApp Dispatch", "sqlite3 .backup + rclone"]
          }
        ],
        flows: [
          { from: "BillingScreen", to: "Nginx → Express", label: "POST /api/sales (Bearer JWT)" },
          { from: "SalesService", to: "Prisma $transaction", label: "Exclusivity + Floor-Price + Stock" },
          { from: "StockService", to: "AuditService", label: "Same-TX StockTransaction + AuditLog" },
          { from: "Post-Commit", to: "Socket.IO", label: "Broadcast outside DB write lock" }
        ],
        lifecycle: [
          {
            title: "Client Dimension Preview & Security Pipeline",
            detail: "BillingScreen previews totals across product families (PLYWOOD, LAMINATE, ADHESIVE, BTC_PROFILE, DOOR) and dispatches POST /api/sales through Nginx, Helmet, generalLimiter (300 req/min), JWT authenticate, readOnlyGuard, and requireRole(['software', 'manager'])."
          },
          {
            title: "Pre-Write Domain Guards Inside ACID Transaction",
            detail: "SalesService.createSale opens prisma.$transaction (maxWait: 5000ms, timeout: 15000ms), verifying Dealer existence, city-scoped BrandExclusivity, BrandRate floor-price guardrails (rate >= max(minSellingRate, buyingRate)), and StockCell availability."
          },
          {
            title: "Canonical Server Recalculation & Sequential Numbering",
            detail: "Recomputes every line item's canonical measure and amount via calculateCanonicalItemAmountAndMeasure (productMath.ts) server-side to prevent price tampering, then generates sequential billNumber and INV-YYYY-XXXXX invoiceNumber."
          },
          {
            title: "Atomic Stock Deduction, Audit & Post-Commit Broadcast",
            detail: "StockService.adjustStock decrements StockCell.quantity and appends immutable StockTransaction + AuditLog inside tx (full rollback on any failure). Only post-commit .then() emits SALE_CREATED & STOCK_UPDATED via Socket.IO to avoid P2028 write-lock deadlocks."
          }
        ],
        security: [
          {
            title: "Stateless JWT + 4-Role RBAC",
            detail: "Strict module isolation across software, boss, manager, and collection roles; readOnlyGuard blocks all mutating HTTP verbs for the boss role."
          },
          {
            title: "Transport & Brute-Force Hardening",
            detail: "bcryptjs password hashing, helmet headers, loginLimiter (20 req/15m/IP), generalLimiter (300 req/m/IP), and 10MB JSON payload cap."
          },
          {
            title: "Referential & Handover Locks",
            detail: "onDelete: Restrict protects historical SaleItem/PurchaseItem rows; field collections use two-stage handover isolation (PENDING → VERIFIED/REJECTED)."
          }
        ],
        performance: [
          {
            title: "SQLite WAL & Memory Tuning",
            detail: "Configured with PRAGMA journal_mode=WAL, busy_timeout=5000, synchronous=NORMAL, and cache_size=-64000 (~64MB page cache)."
          },
          {
            title: "Composite Domain Indexes",
            detail: "Indexed on StockCell(categoryId, brandId), StockTransaction(referenceType, referenceId), Sale(dealerId, date), and CollectionSubmission."
          },
          {
            title: "Chunked SPA & Gzip Compression",
            detail: "Express compression() cuts JSON payloads ~80%; Vite code-splits vendor-react, vendor-pdf, and vendor-icons behind Nginx."
          }
        ]
      }
    },
    {
      title: "Mobile Shop Management System — Billing, Inventory & IMEI Engine",
      clientProject: true,
      category: "client",
      badge: "Commercial Client Project",
      role: "Full-Stack Desktop & Systems Engineer",
      period: "07.2026–Present",
      description: "A production desktop management suite engineered for a retail mobile and electronics client. Encompasses POS billing, dual-IMEI device tracking, multi-mode payment handling, automated supplier purchases and customer returns, warranty management, expense tracking, and thermal printer receipt generation.",
      challenges: [
        {
          title: "Dual-IMEI Device Tracking & High-Speed POS Invoicing",
          solution: "Architected a serial-tracking data model indexing individual devices by dual-IMEI identifiers. Supports continuous barcode scanner inputs, instant warranty verification, customer khata reconciliation, and direct thermal printer dispatch."
        },
        {
          title: "Real-Time Inventory Analytics, Valuation & Margin Tracking",
          solution: "Engineered an automated business intelligence engine calculating live stock valuations, per-brand profit margins, dead-stock aging alerts, and predictive replenishment recommendations across product lines."
        },
        {
          title: "Automated WhatsApp Promoter Alerts & Target Monitoring",
          solution: "Integrated automated WhatsApp webhook messaging dispatching daily sales summaries, target achievements, and promoter commission milestones directly to store owners and staff."
        },
        {
          title: "Zero-Downtime Offline Desktop Architecture & Data Safety",
          solution: "Constructed the application on an Electron + React + Prisma ORM + SQLite stack to guarantee 100% offline availability in retail environments with automated database backup snapshots and immutable audit logs."
        }
      ],
      highlights: [
        "Delivered a production desktop POS and inventory platform actively deployed in retail mobile storefront operations.",
        "Implemented serial IMEI tracking with barcode scanner workflows, payment splits, and thermal printing support.",
        "Engineered real-time retail analytics for stock valuation, model-wise profit margins, and dead-stock insights.",
        "Integrated WhatsApp-based promoter alerts and model sales targets to automate performance communication."
      ],
      isPrivate: true,
      privateNote: "Proprietary Commercial System (Client NDA)",
      tags: [
        "Electron",
        "React",
        "TypeScript",
        "Prisma ORM",
        "SQLite",
        "Tailwind CSS",
        "Thermal Printer API",
        "POS Billing",
        "IMEI Tracking"
      ],
      architecture: {
        layers: [
          {
            id: "renderer",
            tag: "01 Renderer",
            title: "Electron + React 18",
            nodes: ["Billing / Reports / Promoters", "useBarcodeScanner Hook", "TypeScript POS State"]
          },
          {
            id: "bridge",
            tag: "02 Isolation",
            title: "Preload contextBridge",
            nodes: ["contextIsolation: true", "window.shopAPI Whitelist", "ipcRenderer.invoke"]
          },
          {
            id: "main",
            tag: "03 Main Process",
            title: "Node.js Local API",
            nodes: ["withAuth & STAFF_PERMISSIONS", "billing / reports IPC Handlers", "AuditService & BackupService"]
          },
          {
            id: "persistence",
            tag: "04 Local Disk",
            title: "Prisma + SQLite (WAL)",
            nodes: ["prisma.$transaction ACID", "Product / IMEIUnit / Sale", "mmap_size=256MB WAL"]
          },
          {
            id: "peripherals",
            tag: "05 Hardware",
            title: "Print & WhatsApp",
            nodes: ["node-thermal-printer", "Off-Screen A4 PDF Engine", "WhatsApp Media + Template"]
          }
        ],
        flows: [
          { from: "Billing.tsx", to: "Preload Bridge", label: "window.shopAPI.billing.createSale" },
          { from: "withAuth", to: "billing.handler", label: "UUID Session + RBAC Check" },
          { from: "billing.handler", to: "prisma.$transaction", label: "IMEI SOLD + StockHistory + Sale" },
          { from: "Post-Commit", to: "Print / WhatsApp", label: "Thermal Receipt + PDF Dispatch" }
        ],
        lifecycle: [
          {
            title: "Barcode/IMEI Scan & IPC Serialization",
            detail: "Cashier scans barcodes/IMEIs via useBarcodeScanner, selects payment mode (CASH, UPI, CARD, CREDIT, SPLIT), and invokes window.shopAPI.billing.createSale across contextBridge."
          },
          {
            title: "In-Memory Auth, RBAC & Serial Validation",
            detail: "withAuth validates the Main-process UUID session token (8h sliding TTL) and STAFF_PERMISSIONS. Handler verifies active products, validates serials via validateIMEI(), and checks IMEIUnit.status === 'IN_STOCK'."
          },
          {
            title: "Atomic ACID Checkout (prisma.$transaction)",
            detail: "Creates Sale, SaleItem (capturing costPrice snapshot), marks each IMEIUnit as SOLD linked to saleItemId (or decrements stockQty + logs StockHistory), inserts Payment, and increments invoice_counter atomically."
          },
          {
            title: "Non-Fatal Audit & Peripheral Dispatch",
            detail: "AuditService.log writes an append-only SALE_CREATED record post-commit; PrintService routes to node-thermal-printer or A4 PDF, and WhatsAppService uploads a temp PDF with cached auth token and cleans up."
          }
        ],
        security: [
          {
            title: "Electron Process Sandbox",
            detail: "Enforces contextIsolation: true, nodeIntegration: false, webSecurity: true, and blocks external navigation via will-navigate & setWindowOpenHandler."
          },
          {
            title: "In-Memory Sessions & Lockout",
            detail: "crypto.randomUUID() tokens stored only in Main-process Map (never localStorage) with 15-min lockout after 5 failed logins."
          },
          {
            title: "RBAC & Void-Safe Accounting",
            detail: "STAFF blocked from voidSale, purchases, profitLoss, and backups; billing:voidSale marks Sale VOIDED and atomically restores IMEIUnit to IN_STOCK."
          }
        ],
        performance: [
          {
            title: "SQLite WAL & 256MB mmap",
            detail: "Tuned with journal_mode=WAL, synchronous=NORMAL, temp_store=MEMORY, mmap_size=268435456, and foreign_keys=ON."
          },
          {
            title: "Bounded Queries & Projections",
            detail: "Reports use selective Prisma projections, paginated skip/take queries, and Promise.all parallel reads to keep Main memory bounded."
          },
          {
            title: "Zero-CLI Bootstrap & Hot Backups",
            detail: "Embedded INITIAL_SCHEMA_SQL bootstraps fresh installs; BackupService runs PRAGMA wal_checkpoint(FULL) daily at 23:59, retaining 30 snapshots."
          }
        ]
      }
    },
    {
      title: "Insight News Aggregator",
      category: "fullstack",
      role: "Full-Stack Engineer",
      badge: "MERN + Redis Caching",
      period: "11.2025–Present",
      description: "A distraction-free, personalized news briefing platform built on the MERN stack with high-speed Redis caching. Enables granular feed curation combining global geographic regions and technical sectors (AI, Cloud, Startups) with sub-50ms retrieval.",
      challenges: [
        {
          title: "Sub-50ms Feed Delivery & Third-Party Rate Limit Mitigation",
          solution: "Engineered a Redis (Upstash) cache-aside layer with auto-expiring keys for popular country-topic intersections, reducing API response times by 90% (from ~500ms down to <50ms) while eliminating external NewsAPI rate exhaustion."
        },
        {
          title: "Compound Topic-Region Filtering & Temporal Ordering",
          solution: "Formulated compound indexed queries in MongoDB to dynamically aggregate and sort multi-dimensional articles, enforcing strict 72-hour freshness windows with newest-first ordering."
        },
        {
          title: "Stateless Authentication & Adaptive Glassmorphism Interface",
          solution: "Secured personal feed endpoints using JWT and Bcrypt tokenized authorization, integrated with a responsive glassmorphic React interface featuring OS-synced dark/light theming."
        }
      ],
      highlights: [
        "Reduced API response times from ~500ms to <50ms utilizing an Upstash Redis cache-aside strategy for multi-region news feeds.",
        "Architected dual-parameter querying (Country + Topics) with MongoDB preference persistence and automated cache invalidation.",
        "Secured endpoints using JWT authentication and Bcrypt cryptographic hashing within an Express middleware pipeline."
      ],
      github: "https://github.com/nikhilr-r/insight-aggregator",
      link: "https://github.com/nikhilr-r/insight-aggregator",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Redis", "JWT", "REST API", "Tailwind CSS"]
    },
    {
      title: "Farmiq (Agriq V1)",
      category: "fullstack",
      role: "Full-Stack Developer & Product Architect",
      badge: "GovTech & AgriTech Platform",
      period: "09.2025–10.2025",
      description: "A farmer-first civic tech and agricultural intelligence platform tailored for Maharashtra's farming community. Unifies central and state government subsidy discovery, an AI-powered crop disease diagnosis tool ('Crop Doctor'), personalized crop schedules, and a geo-mapped directory of regional agricultural officers.",
      challenges: [
        {
          title: "High-Accessibility Trilingual Interface for Rural Literacy",
          solution: "Designed a zero-friction, mobile-first interface supporting native Marathi, Hindi, and English localization, eliminating complex login bottlenecks so rural farmers can immediately access subsidy eligibility data."
        },
        {
          title: "AI-Assisted Crop Disease Diagnosis ('Crop Doctor')",
          solution: "Integrated an image upload and computer vision pipeline delivering rapid identification of crop infections and tailored remedy advisories for major cash crops like cotton and sugarcane."
        },
        {
          title: "Dynamic Agronomic Lifecycle & Climate Scheduling",
          solution: "Built an interactive Crop Calendar engine calculating phased irrigation, nutrient dosage, and pest control milestones based on specific sowing dates and localized weather forecasts."
        }
      ],
      highlights: [
        "Built an intelligent repository indexing Maharashtra and central government schemes, subsidies, and agricultural loan waivers.",
        "Engineered the 'Crop Doctor' AI module for image-based disease diagnosis and actionable treatment recommendations.",
        "Developed a geo-mapped directory connecting farmers directly with district and taluka agricultural extension officers."
      ],
      github: "https://github.com/nikhilr-r/Farmiq",
      link: "https://farmiq-nikr.vercel.app",
      tags: ["React", "Vite", "Tailwind CSS", "Node.js", "AI Image Diagnosis", "i18n Localization", "AgriTech", "Vercel"]
    },
    {
      title: "Offline-First Voice Assistant (BankBot / BrainBack.AI)",
      category: "ai",
      role: "AI Systems & Backend Architect",
      badge: "2x Hackathon Winner Prototype",
      period: "10.2025–11.2025",
      description: "A 100% offline, privacy-first conversational voice assistant engineered for high-security banking kiosk terminals. Executes voice recognition (faster-whisper), vector search (ChromaDB RAG), local LLM inference (Ollama), and speech synthesis (pyttsx3) strictly on-device without internet access or external API calls.",
      challenges: [
        {
          title: "Zero-Egress Multi-Modal Pipeline on Edge Hardware",
          solution: "Choreographed an end-to-end local pipeline (faster-whisper STT → sentence-transformers embedding → ChromaDB vector retrieval → Ollama LLM → pyttsx3 TTS) ensuring sensitive customer financial inquiries never leave the kiosk terminal."
        },
        {
          title: "Sub-Second Conversational Turnaround via Audio Caching",
          solution: "Implemented an in-memory WAV caching layer for synthesized speech and optimized local embedding retrieval, reducing overall round-trip query latency to maintain conversational flow on edge devices."
        },
        {
          title: "Deterministic Banking Compliance & Hallucination Prevention",
          solution: "Structured strict banking FAQ knowledge-base context bounds in RAG system prompts, guaranteeing the model adheres strictly to verified interest rates, account policies, and KYC guidelines without hallucinating."
        }
      ],
      highlights: [
        "Won 2x Hackathons by delivering a fully operational, zero-cloud banking kiosk assistant operating entirely on local compute.",
        "Achieved sub-second vector search across 40+ operational banking policies using ChromaDB and sentence-transformers.",
        "Built a modular Flask orchestration engine managing multi-turn customer session states and live kiosk audio streams."
      ],
      github: "https://github.com/nikhilr-r/brainBack_hack",
      link: "https://github.com/nikhilr-r/brainBack_hack",
      tags: ["Python", "Flask", "faster-whisper", "ChromaDB", "RAG", "Ollama LLM", "Edge AI", "Privacy-First"]
    },
    {
      title: "AI Resume Analyzer & ATS Evaluation Engine",
      category: "ai",
      role: "Frontend & AI Systems Engineer",
      badge: "Serverless AI Web App",
      period: "06.2025–08.2025",
      description: "A modern serverless recruitment evaluation platform that parses resumes, computes ATS (Applicant Tracking System) compatibility scores, and provides real-time revision feedback tailored to target job descriptions using client-side AI evaluation.",
      challenges: [
        {
          title: "Serverless Document Vault & Encrypted Client Auth",
          solution: "Leveraged Puter.js serverless microservices for client-side authentication and zero-backend encrypted file storage, ensuring candidates' resumes remain confidential without database maintenance overhead."
        },
        {
          title: "Algorithmic ATS Parsing & Job Description Matching",
          solution: "Engineered rule-based and AI-driven ATS evaluation algorithms calculating match percentages, keyword frequency vectors, formatting compliance, and missing prerequisite skills against target job descriptions."
        },
        {
          title: "Predictable Global State in Multi-Step Workflow",
          solution: "Employed Zustand for lightweight, reactive state management across document upload, parsing, scoring visualization, and PDF report export, eliminating unnecessary re-renders."
        }
      ],
      highlights: [
        "Architected a serverless recruitment tool using Puter.js for client-side cloud auth and encrypted file storage.",
        "Constructed automated ATS metric algorithms calculating candidate-to-job match rates and missing skill recommendations.",
        "Streamlined multi-stage application state utilizing Zustand and responsive Tailwind CSS interfaces."
      ],
      github: "https://github.com/nikhilr-r/ai-resume-analyze",
      link: "https://github.com/nikhilr-r/ai-resume-analyze",
      tags: ["React", "TypeScript", "Tailwind CSS", "Puter.js", "Zustand", "ATS Evaluation", "Client-Side AI"]
    },
    {
      title: "RSA Encryption System & Cryptosystem Suite",
      category: "security",
      role: "Backend & Security Developer",
      badge: "Security & Cryptography Suite",
      period: "07.2025–08.2025",
      description: "A web-based asymmetric RSA cryptography suite built with Spring Boot and Java BigInteger. Features mathematical key-pair generation across customizable bit-lengths (2048, 3072, and 4096 bits), file-payload encryption, and secure decryption with cryptographic exception handling.",
      challenges: [
        {
          title: "High-Precision Prime Generation & Asymmetric Math",
          solution: "Implemented asymmetric key-generation algorithms using Java BigInteger probabilistic primality testing (Miller-Rabin), generating cryptographically resilient 2048, 3072, and 4096-bit public/private key pairs."
        },
        {
          title: "Memory-Safe File Encryption & Payload Chunking",
          solution: "Structured a stream-based encryption pipeline to process binary and text files in discrete mathematical blocks, preventing JVM OutOfMemory exceptions on large document payloads."
        },
        {
          title: "Cryptographic Input Validation & Attack Mitigation",
          solution: "Enforced Base64 encoding sanitization, input bounds validation, and strict private key verification to guard against malformed ciphertexts and padding vulnerability vectors."
        }
      ],
      highlights: [
        "Engineered asymmetric RSA cryptosystem supporting up to 4096-bit key-pair generation and verification.",
        "Built Spring Boot REST API for binary and text payload encryption/decryption with strict cryptographic error handling.",
        "Developed responsive, modern Tailwind CSS interface for real-time key generation and file processing."
      ],
      github: "https://github.com/nikhilr-r/RSA-Cryptography-Tool",
      link: "https://github.com/nikhilr-r/RSA-Cryptography-Tool",
      tags: ["Java 17", "Spring Boot", "Cryptography", "RSA 4096-bit", "Maven", "Tailwind CSS", "Application Security"]
    }
  ],

  // 6. Experience
  experience: [
    {
      company: "Avis Pixel",
      role: "Software Development Engineer (SDE) Intern",
      period: "Feb 2026 – Jun 2026",
      location: "Pune, India",
      description: "Responsible for developing and enhancing the enterprise Exam Management System using PHP and MySQL/DBMS. Designed and implemented backend functionalities, managed databases, streamlined exam-related workflows, and improved overall system performance and user experience.",
      achievements: [
        "Designed and implemented backend modules and RESTful endpoints for the core Exam Management System.",
        "Optimized relational database schemas and indexing in MySQL to accelerate reporting and evaluation workflows.",
        "Streamlined end-to-end examination management pipelines, reducing processing overhead for student assessments.",
        "Collaborated on responsive UI integrations and system performance tuning across high-traffic testing cycles."
      ],
      skills: ["PHP", "MySQL", "DBMS", "REST APIs", "Backend Engineering", "Workflow Optimization"]
    },
    {
      company: "Freelance Software Engineer",
      role: "Commercial Systems & Full-Stack Developer",
      period: "Jul 2026 – Present",
      location: "Pune / Remote",
      description: "Partnered directly with commercial retail and industrial enterprise clients to engineer and deploy production software solutions: an Industrial Timber ERP with automated WhatsApp dispatch & ACID financial ledger, and a Retail Mobile POS system with dual-IMEI tracking.",
      achievements: [
        "Delivered Industrial Enterprise ERP managing POS invoicing, inventory batches, multi-mode payment reconciliation, and GST compliance for a timber wholesaler.",
        "Engineered Desktop Mobile Shop Management platform with Electron, Prisma, SQLite, dual-IMEI serialization, and thermal printing.",
        "Architected automated WhatsApp Cloud API messaging pipelines for tax invoice delivery, balance reminders, and sales targets.",
        "Managed complete lifecycle from client discovery, schema design, and testing through deployment and production maintenance."
      ],
      skills: ["Node.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Electron", "React", "WhatsApp Cloud API", "SQLite", "Docker"]
    },
    {
      company: "Vishwakarma Institute of Technology (VIT Pune)",
      role: "B.Tech in Computer Science & Engineering (AI)",
      period: "2024 – 2027",
      location: "Pune, India",
      description: "Focusing on High-Throughput Distributed Systems, Data Structures & Algorithms, and Deep Learning Architectures.",
      achievements: [
        "Current Academic CGPA / SGPA: 9.29",
        "Published 2 Research Papers indexed in Scopus",
        "2x Hackathon Winner (Voice AI Banking Kiosk & Agritech)"
      ],
      skills: ["Data Structures", "Algorithms", "Distributed Systems", "Deep Learning", "Spring Boot", "MERN Stack"]
    }
  ]
};