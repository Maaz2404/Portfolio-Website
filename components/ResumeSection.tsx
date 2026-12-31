"use client";

import { useEffect, useState } from "react";

const SKILLS = [
  {
    label: "Programming Languages",
    items: "Python, JavaScript, SQL",
  },
  {
    label: "Languages & Frameworks",
    items: "FastAPI, Flask, LangChain, React.js, Next.js, Node.js, Express",
  },
  {
    label: "Databases & Infrastructure",
    items:
      "PostgreSQL, Supabase, Redis, Vector DBs (Pinecone), REST APIs, Git, Docker, Azure, Vercel, Render",
  },
  {
    label: "AI & Integrations",
    items:
      "Gemini API, OpenAI Whisper (STT), Agentic Workflows, RAG, WhatsApp Business API",
  },
];

const RESUME_PROJECTS = [
  {
    title: "Automated Cold-Email Outreach Platform",
    meta: "",
    links: [
      { label: "GitHub", href: "https://github.com/Maaz2404/Email-Outreach-System" },
    ],
    bullets: [
      "Built and deployed a production cold-email platform on an Azure VM that automates personalized AI drafting, multi-inbox scheduling, daily send limits, and follow-up sequences.",
      "Automated reply and bounce tracking with two-way Google Sheets syncing, consolidating outreach management across multiple campaigns into a single dashboard.",
    ],
  },
  {
    title: "DeBug Relay - Code Debugging Platform",
    meta: "Team Lead & Module Head · Mar-Apr 2026",
    links: [],
    bullets: [
      "Led a 3-member team to develop and deploy a code debugging platform for a university hackathon.",
      "Managed end-to-end development using Express, Next.js, Redis, and WebSockets.",
      "Optimized platform performance to support concurrent testing for up to 20 participants.",
    ],
  },
  {
    title: "FootBook - Football Match Reviewing Website",
    meta: "",
    links: [
      { label: "GitHub", href: "https://github.com/Maaz2404/FootBook" },
      { label: "Live", href: "https://www.footbook.app" },
    ],
    bullets: [
      "Built a football match journaling platform using FastAPI, PostgreSQL, and Next.js, enabling users to track reviews and season insights.",
      "Designed a normalized PostgreSQL schema supporting competitions, matches, squads, and user reviews.",
      "Automated fixture and squad updates through third-party API ingestion pipelines.",
    ],
  },
  {
    title: "YouTube RAG Assistant - Chrome Extension",
    meta: "",
    links: [
      { label: "GitHub", href: "https://github.com/Maaz2404/Youtube-RAG-Assistant" },
      { label: "Demo", href: "https://youtu.be/YMjDTDVrC5s" },
    ],
    bullets: [
      "Built a Chrome extension that transcribes YouTube videos and answers questions using a FastAPI hosted Retrieval Augmented Generation pipeline.",
      "Implemented LangChain, Pinecone, and Gemini pipeline for real-time, context-aware Q&A over video transcripts.",
    ],
  },
];

export default function ResumeSection() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <section id="resume" className="border-t border-line bg-bg-soft">
      <div className="mx-auto max-w-4xl px-6 py-20 md:py-24 text-center">
        <div className="reveal mx-auto max-w-xl">
          <span className="text-[13px] font-semibold uppercase tracking-wider text-accent">
            Resume
          </span>
          <h2 className="mt-2 text-[1.75rem] md:text-[2.1rem] font-semibold text-ink">
            Want the full background?
          </h2>
          <p className="mt-3 text-[16px] text-ink-soft leading-relaxed">
            View my interactive digital resume right here, or grab a copy in PDF
            or DOCX format.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-white shadow-sm hover:bg-accent-dark transition-colors cursor-pointer"
            >
              Show my resume
            </button>
            <a
              href="/Maaz_Ahmad_Resume.pdf"
              download="Resume_Maaz_Ahmad_AI_Engineer.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-6 py-3.5 text-[14px] font-medium text-ink shadow-xs hover:border-accent hover:text-accent transition-colors"
            >
              Download PDF
            </a>
            <a
              href="/Maaz_Ahmad_Resume.docx"
              download="Resume_Maaz_Ahmad_AI_Engineer.docx"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-6 py-3.5 text-[14px] font-medium text-ink shadow-xs hover:border-accent hover:text-accent transition-colors"
            >
              Download DOCX
            </a>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 backdrop-blur-xs p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-bg border border-line shadow-2xl overflow-hidden text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Panel header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-bg-soft px-6 py-4">
              <div>
                <h3
                  id="resume-modal-title"
                  className="text-[18px] font-semibold text-ink"
                >
                  Maaz Ahmad
                </h3>
                <p className="text-[13px] text-ink-soft">
                  Full Stack & AI Engineer
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/Maaz_Ahmad_Resume.pdf"
                  download="Resume_Maaz_Ahmad_AI_Engineer.pdf"
                  className="inline-flex items-center rounded-full bg-accent px-3.5 py-1.5 text-[13px] font-medium text-white hover:bg-accent-dark transition-colors"
                >
                  PDF
                </a>
                <a
                  href="/Maaz_Ahmad_Resume.docx"
                  download="Resume_Maaz_Ahmad_AI_Engineer.docx"
                  className="inline-flex items-center rounded-full border border-line bg-bg px-3.5 py-1.5 text-[13px] font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  DOCX
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close resume panel"
                  className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg text-ink-soft hover:text-ink hover:border-ink/30 transition-colors cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2 2L12 12M12 2L2 12"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Panel body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-7 text-[14.5px] leading-relaxed text-ink-soft">
              {/* Contact bar */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13.5px] text-ink-soft border-b border-line pb-5 text-center">
                <span>0307-2681915</span>
                <span className="text-ink-faint">·</span>
                <a
                  href="mailto:maazahmad2404@gmail.com"
                  className="hover:text-accent transition-colors"
                >
                  maazahmad2404@gmail.com
                </a>
                <span className="text-ink-faint">·</span>
                <a
                  href="https://linkedin.com/in/maazahmad24"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  linkedin.com/in/maazahmad24
                </a>
              </div>

              {/* Summary */}
              <div>
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-accent">
                  Summary
                </h4>
                <p className="mt-2">
                  Full Stack & AI Engineer with hands-on experience building
                  end-to-end web applications and agentic AI systems using
                  FastAPI, React.js, PostgreSQL, and Next.js. Skilled in
                  designing scalable architectures and integrating AI pipelines.
                </p>
              </div>

              {/* Experience */}
              <div>
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-accent">
                  Experience
                </h4>
                <div className="mt-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-ink">
                      Preplo (Pvt.) Ltd. - WhatsApp AI Ordering System
                    </p>
                    <span className="text-[13px] text-ink-faint">
                      Jul 2026 - Sep 2026
                    </span>
                  </div>
                  <p className="text-[13.5px] italic text-ink-soft">
                    AI Engineer Intern (Remote)
                  </p>
                  <ul className="mt-2.5 list-disc pl-5 space-y-1.5">
                    <li>
                      Built an agentic WhatsApp chatbot from scratch in
                      Python/FastAPI, handling menu enquiries and order
                      placement end-to-end; tested on a live WhatsApp Business
                      number.
                    </li>
                    <li>
                      Implemented Redis-backed conversational memory to retain
                      context across multi-step conversations.
                    </li>
                    <li>
                      Integrated voice-message support (OpenAI Whisper) and
                      image inputs via vision models, using Gemini for intent
                      classification and response generation.
                    </li>
                    <li>
                      Achieved average response times of ~2-3 seconds across
                      text, voice, and image workflows.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-accent">
                  Projects
                </h4>
                <div className="mt-3 space-y-5">
                  {RESUME_PROJECTS.map((project) => (
                    <div key={project.title}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-ink">
                          {project.title}
                        </p>
                        {project.links.length > 0 && (
                          <div className="flex items-center gap-3 text-[13px]">
                            {project.links.map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-accent hover:underline"
                              >
                                {link.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                      {project.meta && (
                        <p className="text-[13px] text-ink-faint">
                          {project.meta}
                        </p>
                      )}
                      <ul className="mt-2 list-disc pl-5 space-y-1">
                        {project.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-accent">
                  Education
                </h4>
                <div className="mt-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-ink">FAST-NUCES Karachi</p>
                    <span className="text-[13px] text-ink-faint">
                      Expected Graduation: 2027
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13.5px]">
                    <span className="italic">B.S. Computer Science</span>
                    <span className="font-medium text-ink">
                      GPA: 3.48 / 4.0
                    </span>
                  </div>
                  <p className="mt-2 text-[13.5px]">
                    <span className="font-medium text-ink">
                      Relevant Coursework:{" "}
                    </span>
                    Data Structures & Algorithms, Database Systems,
                    Object-Oriented Programming, Artificial Intelligence,
                    Software Design & Analysis
                  </p>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-accent">
                  Skills
                </h4>
                <div className="mt-3 space-y-2 text-[14px]">
                  {SKILLS.map((group) => (
                    <p key={group.label}>
                      <span className="font-semibold text-ink">
                        {group.label}:{" "}
                      </span>
                      {group.items}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
