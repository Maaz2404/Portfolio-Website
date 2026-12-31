import Image from "next/image";
import RevealObserver from "@/components/RevealObserver";
import SiteNav from "@/components/SiteNav";
import { bookingHref } from "@/lib/booking";

const SERVICES = [
  {
    title: "AI ordering automation",
    body: "WhatsApp and chat-based systems that take orders, confirm details with the customer, and route everything straight into your kitchen or fulfillment process — no missed messages, no manual entry.",
  },
  {
    title: "AI customer response",
    body: "Automated systems that answer the questions your customers ask every day, any hour, so your team only steps in for the conversations that actually need a person.",
  },
  {
    title: "Custom AI workflows",
    body: "RAG pipelines and internal tools built around how your business already runs — for the repetitive, manual work that quietly eats your team's time.",
  },
];

const STEPS = [
  {
    title: "Discovery call",
    body: "We talk through what's slow, manual, or repetitive in your business, and I tell you honestly whether AI can help — and how.",
  },
  {
    title: "Build & test",
    body: "I design and build the automation around your real workflow, then test it against real conversations before anything goes live.",
  },
  {
    title: "Launch & support",
    body: "I deploy it, confirm it's working the way you need, and stay on to fix issues or expand it as your business grows.",
  },
];

const CASE_STUDIES = [
  {
    id: "outreach-engine",
    eyebrow: "Featured · Live on Azure VM",
    title: "AI Cold Email Outreach Engine",
    subtitle:
      "Self-hosted, end-to-end B2B outreach platform — from ICP lead discovery and AI personalization to multi-mailbox sending, thread follow-ups, and IMAP reply triage.",
    videoSrc: "/outreach-demo.mp4",
    poster: "/outreach-poster.png",
    metrics: [
      "570+ leads emailed",
      "4 connected mailboxes",
      "90s IMAP reply sync",
      "24/7 Azure scheduler",
    ],
    stack: [
      "Next.js 16",
      "SQLite",
      "SMTP + IMAP",
      "Google Sheets API",
      "Multi-LLM",
      "Azure VM + Caddy",
    ],
    sections: [
      {
        heading: "The problem",
        body: "Off-the-shelf outreach tools charge per mailbox, force CSV exports out of your CRM/Sheets, and offer generic merge-tag templates that land in spam or break thread continuity on follow-ups.",
      },
      {
        heading: "The system",
        body: "Built a single-user production engine on an Azure VM behind Caddy HTTPS. It reads leads live from Google Sheets (zero duplicate DB), drafts hyper-personalized emails via a multi-provider LLM fallback chain, splits volume equally across mailboxes with timezone-aware business hours and randomized intervals, and polls IMAP every 90 seconds to classify replies and tick Sheet checkboxes automatically.",
      },
      {
        heading: "Built-in guardrails",
        body: "Per-mailbox daily soft limits and hard caps, automatic 5xx bounce suppression, thread-aware Fit-ordered follow-ups that cancel on any reply, and encrypted credential storage.",
      },
    ],
  },
  {
    id: "whatsapp-ordering",
    eyebrow: "Case study · Live in production",
    title: "AI WhatsApp Ordering Assistant",
    subtitle:
      "Built for a restaurant business in Pakistan, currently live and taking real customer orders over WhatsApp.",
    videoSrc: "/demo.mp4",
    poster: undefined,
    metrics: [
      "24/7 WhatsApp ordering",
      "Zero manual order entry",
      "Multi-branch ready",
    ],
    stack: ["WhatsApp API", "LLM Qualification", "Order Routing", "Node.js"],
    sections: [
      {
        heading: "The problem",
        body: "Restaurants take orders over WhatsApp by hand — someone reading messages, typing them into a system, and missing orders or making mistakes during a busy rush.",
      },
      {
        heading: "The system",
        body: "An AI assistant reads incoming WhatsApp messages, understands the order in plain language, confirms it with the customer, and passes it straight into the restaurant's system — no manual typing required.",
      },
      {
        heading: "Where it's headed",
        body: "Built to scale past a single location — the same assistant can handle order volume for restaurants across an entire city without adding staff.",
      },
    ],
  },
];

const PROJECTS = [
  {
    title: "DeBug Relay",
    role: "Team lead, hackathon build",
    stack: ["Next.js", "Express", "Redis", "WebSockets"],
    body: "A real-time code debugging platform supporting 20 concurrent participants with live state synchronization.",
  },
  {
    title: "FootBook",
    role: "Solo build",
    stack: ["PostgreSQL", "Full-stack"],
    body: "A football match journaling platform with a normalized relational schema for competitions, matches, squads, and reviews.",
  },
  {
    title: "YouTube RAG Assistant",
    role: "Chrome extension",
    stack: ["LangChain", "Pinecone", "Gemini"],
    body: "Transcribes YouTube videos and answers timestamped questions over them using a retrieval-augmented generation pipeline.",
  },
  {
    title: "E-Commerce Platform",
    role: "Solo build",
    stack: ["REST API", "Concurrency-safe"],
    body: "Product browsing, carts, and checkout with concurrency-safe REST APIs for inventory and order management.",
  },
  {
    title: "CodeTrackr",
    role: "Solo build",
    stack: ["AI Planning", "Web App"],
    body: "An AI planner that turns rough product ideas into structured project timelines and tracks development progress.",
  },
];

const PRINCIPLES = [
  {
    title: "Built around your existing tools",
    body: "Whether your data lives in Google Sheets, WhatsApp, or IMAP/SMTP mailboxes, automations plug straight into how your team already works.",
  },
  {
    title: "Engineered for real edge cases",
    body: "Retries, rate limits, bounce suppression, timezone windows, and graceful LLM fallbacks — designed to run unattended 24/7.",
  },
  {
    title: "Fast path from discovery to live",
    body: "Clear scope, direct communication with the engineer building your system, and working software tested on real conversations before launch.",
  },
];

export default function Home() {
  return (
    <>
      <RevealObserver />
      <SiteNav />
      <main id="top" className="pt-[72px]">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-8 items-center">
          <div>
            <h1 className="text-[2.4rem] leading-[1.12] md:text-[3.2rem] md:leading-[1.1] font-semibold text-ink max-w-xl">
              Automate the conversations that run your business.
            </h1>
            <p className="mt-6 text-[17px] leading-relaxed text-ink-soft max-w-md">
              I build AI systems that take orders, answer customers, and save
              small businesses hours every day — without hiring more people.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={bookingHref()}
          target="_blank"
          rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white hover:bg-accent-dark transition-colors"
              >
                Book a call
              </a>
              <a
                href="#work"
                className="inline-flex items-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                See the work
              </a>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="absolute -inset-6 rounded-full bg-accent-tint -z-10 hidden md:block" />
            <div className="relative h-56 w-56 md:h-72 md:w-72 rounded-full overflow-hidden ring-1 ring-line">
              <Image
                src="/profile.png"
                alt="Portrait of Maaz Ahmad"
                fill
                sizes="(min-width: 768px) 288px, 224px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-t border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal max-w-lg">
              <h2 className="text-[1.7rem] md:text-[2rem] font-semibold text-ink">
                What I build
              </h2>
              <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
                Three ways AI can take work off your team's plate — scoped to
                what a small business or startup actually needs.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="reveal rounded-2xl bg-bg border border-line p-7"
                >
                  <h3 className="text-[18px] font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                    {service.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal max-w-lg">
              <h2 className="text-[1.7rem] md:text-[2rem] font-semibold text-ink">
                How it works
              </h2>
              <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
                Three steps from first conversation to a system that's
                actually running in your business.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-8 md:gap-6">
              {STEPS.map((step, i) => (
                <div key={step.title} className="reveal">
                  <span className="text-[15px] font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[18px] font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured case studies */}
        <section id="work" className="border-t border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal max-w-xl">
              <span className="text-[13px] font-semibold uppercase tracking-wider text-accent">
                Selected Work
              </span>
              <h2 className="mt-2 text-[1.7rem] md:text-[2rem] font-semibold text-ink">
                Production systems, live in the wild
              </h2>
              <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
                Real automations built end to end — running daily on real
                conversations, real mailboxes, and real orders.
              </p>
            </div>

            <div className="mt-14 space-y-20">
              {CASE_STUDIES.map((study, idx) => (
                <article
                  key={study.id}
                  className={idx > 0 ? "pt-16 border-t border-line" : ""}
                >
                  <div className="reveal max-w-2xl">
                    <span className="inline-flex items-center rounded-full bg-accent-tint px-3 py-1 text-[12px] font-semibold text-accent-dark">
                      {study.eyebrow}
                    </span>
                    <h3 className="mt-3 text-[1.45rem] md:text-[1.75rem] font-semibold text-ink">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-[15.5px] text-ink-soft leading-relaxed">
                      {study.subtitle}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {study.metrics.map((m) => (
                        <span
                          key={m}
                          className="inline-flex items-center rounded-full border border-line bg-bg px-3 py-1 text-[13px] font-medium text-ink"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 grid md:grid-cols-2 gap-10 items-start">
                    <div className="reveal space-y-4">
                      <div className="rounded-2xl overflow-hidden border border-line bg-black shadow-sm">
                        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                        <video
                          controls
                          playsInline
                          preload="metadata"
                          poster={study.poster}
                          className="w-full aspect-video"
                        >
                          <source src={study.videoSrc} type="video/mp4" />
                          Your browser doesn't support embedded video.
                        </video>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {study.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-bg border border-line px-2.5 py-1 text-[12px] font-medium text-ink-soft"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="reveal space-y-5">
                      {study.sections.map((sec) => (
                        <div key={sec.heading}>
                          <h4 className="text-[15px] font-semibold text-ink">
                            {sec.heading}
                          </h4>
                          <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                            {sec.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Other projects */}
        <section id="projects" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal max-w-lg">
              <h2 className="text-[1.7rem] md:text-[2rem] font-semibold text-ink">
                Other projects
              </h2>
              <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
                A few more things I've built, end to end.
              </p>
            </div>

            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.map((project) => (
                <div
                  key={project.title}
                  className="reveal rounded-2xl border border-line p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-[16px] font-semibold text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-ink-faint">
                      {project.role}
                    </p>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">
                      {project.body}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-bg-soft border border-line px-2 py-0.5 text-[12px] text-ink-soft"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why teams work with me */}
        <section id="principles" className="border-t border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal max-w-lg">
              <h2 className="text-[1.7rem] md:text-[2rem] font-semibold text-ink">
                Built for production, not demos
              </h2>
              <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
                Every system is scoped for reliability, low maintenance, and
                measurable time saved.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="reveal rounded-2xl bg-bg border border-line p-7"
                >
                  <h3 className="text-[17px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal max-w-2xl">
              <h2 className="text-[1.7rem] md:text-[2rem] font-semibold text-ink">
                About
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">
                I design and ship production AI systems and full-stack
                automation tools — WhatsApp ordering assistants, multi-mailbox
                outreach engines, RAG pipelines, and internal workflows that
                businesses run on every day. Based in Karachi while completing
                my Software Engineering degree at FAST-NUCES, I focus on turning
                repetitive manual operations into reliable software that runs
                itself.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal max-w-xl">
              <h2 className="text-[1.7rem] md:text-[2rem] font-semibold text-ink">
                Let's talk about what's slowing your business down.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
                Book a short call and I'll tell you honestly whether an
                automation like this makes sense for you.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={bookingHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white hover:bg-accent-dark transition-colors"
                >
                  Book a call
                </a>
                <a
                  href="mailto:maaz@synconnekt.com"
                  className="text-[15px] text-ink-soft hover:text-ink transition-colors"
                >
                  maaz@synconnekt.com
                </a>
                <a
                  href="https://linkedin.com/in/maazahmad24"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] text-ink-soft hover:text-ink transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Maaz2404"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] text-ink-soft hover:text-ink transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-ink-faint">
            <span>© {new Date().getFullYear()} Maaz Ahmad</span>
            <span>Karachi, Pakistan</span>
          </div>
        </footer>
      </main>
    </>
  );
}
