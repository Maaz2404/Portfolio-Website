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

const PROJECTS = [
  {
    title: "DeBug Relay",
    role: "Team lead, hackathon build",
    body: "A code debugging platform built with Express, Next.js, Redis, and WebSockets, supporting 20 concurrent participants.",
  },
  {
    title: "FootBook",
    role: "Solo build",
    body: "A football match journaling platform with a normalized PostgreSQL schema for competitions, matches, squads, and reviews.",
  },
  {
    title: "YouTube RAG Assistant",
    role: "Chrome extension",
    body: "Transcribes YouTube videos and answers questions over them using a LangChain, Pinecone, and Gemini pipeline.",
  },
  {
    title: "E-Commerce Platform",
    role: "Solo build",
    body: "Product browsing, carts, and checkout with concurrency-safe REST APIs for product and order management.",
  },
  {
    title: "CodeTrackr",
    role: "Solo build",
    body: "An AI planner that turns ideas into structured project timelines and tracks development progress.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Working with Maaz meant we stopped losing orders during our dinner rush. It just works, night after night.",
    role: "Founder, Restaurant Business",
  },
  {
    quote:
      "He understood exactly what we needed and built it fast, with no long back-and-forth or wasted meetings.",
    role: "Operations Lead, Retail Startup",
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

        {/* Featured case study */}
        <section id="work" className="border-t border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal max-w-lg">
              <h2 className="text-[1.7rem] md:text-[2rem] font-semibold text-ink">
                Case study: AI WhatsApp ordering assistant
              </h2>
              <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
                Built for a restaurant business in Pakistan, currently live
                and taking real orders.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-10 items-start">
              <div className="reveal rounded-2xl overflow-hidden border border-line bg-black">
                {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-video"
                >
                  <source src="/demo.mp4" type="video/mp4" />
                  Your browser doesn't support embedded video.
                </video>
              </div>

              <div className="reveal space-y-6">
                <div>
                  <h3 className="text-[15px] font-semibold text-ink">
                    The problem
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                    Restaurants take orders over WhatsApp by hand — someone
                    reading messages, typing them into a system, and missing
                    orders or making mistakes during a busy rush.
                  </p>
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-ink">
                    The system
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                    An AI assistant reads incoming WhatsApp messages,
                    understands the order in plain language, confirms it with
                    the customer, and passes it straight into the
                    restaurant's system — no manual typing required.
                  </p>
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-ink">
                    Where it's headed
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                    Built to scale past a single location — the same
                    assistant can handle order volume for restaurants across
                    an entire city without adding staff.
                  </p>
                </div>
              </div>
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
                  className="reveal rounded-2xl border border-line p-6"
                >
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
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="border-t border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="reveal max-w-lg">
              <h2 className="text-[1.7rem] md:text-[2rem] font-semibold text-ink">
                What clients say
              </h2>
              <p className="mt-3 text-[15px] text-ink-faint leading-relaxed">
                Placeholder quotes — swapped for real ones as projects wrap up.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.role}
                  className="reveal rounded-2xl bg-bg border border-line p-7"
                >
                  <p className="text-[16px] leading-relaxed text-ink">
                    "{t.quote}"
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-accent-tint text-accent-dark flex items-center justify-center text-[13px] font-semibold">
                      {t.role
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                    <span className="text-[14px] text-ink-soft">
                      {t.role}
                    </span>
                  </div>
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
                I'm a Software Engineering student at FAST-NUCES in Karachi,
                and I build AI systems for a living — RAG pipelines, chat
                automations, and the workflows businesses actually run on. I
                got into this because I like watching a repetitive, manual
                process disappear into something that just runs itself, and
                I've kept building since.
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

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={bookingHref()}
          target="_blank"
          rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white hover:bg-accent-dark transition-colors"
                >
                  Book a call
                </a>
                <a
                  href="mailto:maazahmad2404@gmail.com"
                  className="text-[15px] text-ink-soft hover:text-ink transition-colors"
                >
                  maazahmad2404@gmail.com
                </a>
                <a
                  href="https://linkedin.com/in/maazahmad24"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] text-ink-soft hover:text-ink transition-colors"
                >
                  LinkedIn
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
