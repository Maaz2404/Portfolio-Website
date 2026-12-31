import Image from "next/image";
import RevealObserver from "@/components/RevealObserver";
import ResumeSection from "@/components/ResumeSection";
import SiteNav from "@/components/SiteNav";
import { bookingHref } from "@/lib/booking";

const SERVICES = [
  {
    title: "AI ordering automation",
    body: "WhatsApp and chat systems that take orders, confirm details with the customer, and route everything straight into your kitchen or fulfillment process, with no missed messages and no manual entry.",
  },
  {
    title: "AI customer response",
    body: "Automated systems that answer the questions your customers ask every day, at any hour, so your team only steps in for the conversations that actually need a person.",
  },
  {
    title: "Custom AI workflows",
    body: "Tailored automations built around how your business already runs, taking over the repetitive manual work that quietly eats up your team's time.",
  },
];

const STEPS = [
  {
    title: "Discovery call",
    body: "We talk through what is slow, manual, or repetitive in your business, and I tell you honestly whether AI can help and how.",
  },
  {
    title: "Build & test",
    body: "I design and build the automation around your real workflow, then test it against real conversations before anything goes live.",
  },
  {
    title: "Launch & support",
    body: "I launch it, confirm it is working the way you need, and stay on to fix issues or expand it as your business grows.",
  },
];

const CASE_STUDIES = [
  {
    id: "outreach-engine",
    eyebrow: "Featured · Live in production",
    title: "AI Cold Email Outreach Engine",
    subtitle:
      "End-to-end B2B outreach automation, from finding qualified leads and writing tailored emails to multi-inbox sending, automatic follow-ups, and reply tracking.",
    videoSrc: "/outreach-demo.mp4",
    poster: "/outreach-poster.png",
    sections: [
      {
        heading: "The problem",
        body: "Off-the-shelf outreach tools charge per inbox, force constant spreadsheet exports, and send generic templates that land in spam or break conversation threads on follow-ups.",
      },
      {
        heading: "What it does",
        body: "Reads leads directly from a live spreadsheet, drafts personalized emails tailored to each prospect, spreads sends evenly across multiple inboxes during local business hours, and checks for replies automatically so interested leads are flagged right away.",
      },
      {
        heading: "Practical results",
        body: "Respects daily sending limits per inbox, stops automatically on bounced addresses, cancels follow-ups the moment someone replies, and keeps every campaign running without manual babysitting.",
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
    sections: [
      {
        heading: "The problem",
        body: "Restaurants take orders over WhatsApp by hand. Someone has to read messages, type them into a system, and risk missing orders or making mistakes during a busy rush.",
      },
      {
        heading: "What it does",
        body: "An AI assistant reads incoming WhatsApp messages, understands the order in plain language, confirms it with the customer, and passes it straight into the restaurant's workflow with no manual typing required.",
      },
      {
        heading: "Where it's headed",
        body: "Built to scale past a single location so the same assistant can handle order volume for restaurants across an entire city without adding staff.",
      },
    ],
  },
];

const PRINCIPLES = [
  {
    title: "Built around your existing tools",
    body: "Whether your business runs on spreadsheets, WhatsApp, or everyday email, automations plug straight into how your team already works.",
  },
  {
    title: "Built for real-world volume",
    body: "Handles busy rushes, sending limits, timezones, and unexpected customer messages smoothly so systems run unattended 24/7.",
  },
  {
    title: "Fast path from discovery to live",
    body: "Clear scope, direct communication with the person building your system, and working software tested on real conversations before launch.",
  },
];

export default function Home() {
  return (
    <>
      <RevealObserver />
      <SiteNav />
      <main id="top" className="pt-[72px] text-center">
        {/* Hero */}
        <section className="hero-glow">
          <div className="mx-auto max-w-4xl px-6 pt-16 pb-20 md:pt-24 md:pb-28 flex flex-col items-center">
            <div className="relative mb-8 flex justify-center">
              <div className="relative h-32 w-32 md:h-40 md:w-40 rounded-full overflow-hidden ring-4 ring-white shadow-md">
                <Image
                  src="/profile.png"
                  alt="Portrait of Maaz Ahmad"
                  fill
                  sizes="(min-width: 768px) 160px, 128px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <h1 className="text-[2.25rem] leading-[1.12] md:text-[3.25rem] md:leading-[1.08] font-semibold text-ink max-w-2xl">
              Automate the processes that run your business.
            </h1>
            <p className="mt-6 text-[17px] leading-relaxed text-ink-soft max-w-xl">
              so you can setup even more processes that save your time and make
              you more money (and me).
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={bookingHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-white shadow-sm hover:bg-accent-dark transition-colors"
              >
                Book a call
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center rounded-full border border-line bg-bg px-7 py-3.5 text-[15px] font-medium text-ink shadow-xs hover:border-accent hover:text-accent transition-colors"
              >
                See the work
              </a>
            </div>
          </div>
        </section>

        {/* Featured case studies (above Services) */}
        <section id="work" className="border-t border-line bg-bg">
          <div className="mx-auto max-w-5xl px-6 py-20 md:py-24">
            <div className="reveal mx-auto max-w-xl">
              <span className="text-[13px] font-semibold uppercase tracking-wider text-accent">
                Case Studies
              </span>
              <h2 className="mt-2 text-[1.75rem] md:text-[2.1rem] font-semibold text-ink">
                Production systems, live in the wild
              </h2>
              <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
                Real automations built end to end, running daily on real
                conversations, real inboxes, and real orders.
              </p>
            </div>

            <div className="mt-14 space-y-20">
              {CASE_STUDIES.map((study, idx) => (
                <article
                  key={study.id}
                  className={idx > 0 ? "pt-16 border-t border-line" : ""}
                >
                  <div className="reveal mx-auto max-w-2xl">
                    <span className="inline-flex items-center rounded-full bg-accent-tint px-3.5 py-1 text-[12px] font-semibold text-accent-dark">
                      {study.eyebrow}
                    </span>
                    <h3 className="mt-3 text-[1.45rem] md:text-[1.75rem] font-semibold text-ink">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-[15.5px] text-ink-soft leading-relaxed">
                      {study.subtitle}
                    </p>
                  </div>

                  <div className="mt-8 mx-auto max-w-3xl space-y-8">
                    <div className="reveal rounded-2xl overflow-hidden border border-line bg-black shadow-md">
                      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={study.poster}
                        className="w-full aspect-video"
                      >
                        <source src={study.videoSrc} type="video/mp4" />
                        Your browser doesn&apos;t support embedded video.
                      </video>
                    </div>

                    <div className="reveal grid md:grid-cols-3 gap-5">
                      {study.sections.map((sec) => (
                        <div
                          key={sec.heading}
                          className="rounded-2xl bg-bg-soft border border-line p-6 shadow-xs"
                        >
                          <h4 className="text-[15px] font-semibold text-ink">
                            {sec.heading}
                          </h4>
                          <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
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

        {/* Services */}
        <section id="services" className="border-t border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal mx-auto max-w-lg">
              <span className="text-[13px] font-semibold uppercase tracking-wider text-accent">
                Services
              </span>
              <h2 className="mt-2 text-[1.75rem] md:text-[2.1rem] font-semibold text-ink">
                What I build
              </h2>
              <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
                Three ways AI can take work off your team&apos;s plate, scoped
                to what a small business or startup actually needs.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="reveal rounded-2xl bg-bg border border-line p-7 shadow-xs"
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
        <section id="process" className="border-t border-line bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal mx-auto max-w-lg">
              <h2 className="text-[1.75rem] md:text-[2.1rem] font-semibold text-ink">
                How it works
              </h2>
              <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
                Three steps from first conversation to a system that is actually
                running in your business.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {STEPS.map((step, i) => (
                <div
                  key={step.title}
                  className="reveal rounded-2xl bg-bg-soft border border-line p-7"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent-tint text-[13px] font-semibold text-accent-dark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-[18px] font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Resume */}
        <ResumeSection />

        {/* Why teams work with me */}
        <section id="principles" className="border-t border-line bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal mx-auto max-w-lg">
              <h2 className="text-[1.75rem] md:text-[2.1rem] font-semibold text-ink">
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
                  className="reveal rounded-2xl bg-bg-soft border border-line p-7 shadow-xs"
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
        <section id="about" className="border-t border-line bg-bg-soft">
          <div className="mx-auto max-w-3xl px-6 py-20 md:py-24">
            <div className="reveal mx-auto max-w-2xl">
              <h2 className="text-[1.75rem] md:text-[2.1rem] font-semibold text-ink">
                About
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-ink-soft">
                A computer science student who learnt to code for years and now
                tells AI assistants what to do the whole day so it can build
                more AI systems for me and other businesses.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-line bg-bg">
          <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
            <div className="reveal mx-auto max-w-xl">
              <h2 className="text-[1.75rem] md:text-[2.1rem] font-semibold text-ink">
                Let&apos;s talk about what&apos;s slowing your business down.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
                Book a short call and I&apos;ll tell you honestly whether an
                automation like this makes sense for you.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
                <a
                  href={bookingHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-white shadow-sm hover:bg-accent-dark transition-colors"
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

        <footer className="border-t border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-6 pt-8 pb-24 md:pb-8 flex flex-col items-center justify-center gap-1.5 text-[13px] text-ink-faint">
            <span>© {new Date().getFullYear()} Maaz Ahmad</span>
            <span>Karachi, Pakistan</span>
          </div>
        </footer>
      </main>

      {/* Mobile thumb-zone CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-line bg-bg/90 backdrop-blur-md px-4 py-3">
        <a
          href={bookingHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center rounded-full bg-accent py-3 text-[15px] font-medium text-white shadow-sm active:bg-accent-dark transition-colors"
        >
          Book a call
        </a>
      </div>
    </>
  );
}
