"use client";

import { useMemo, useState, useEffect } from "react";
import styles from "./slide-deck.module.css";

type Slide = {
  id: string;
  heading: string;
  subheading?: string;
  highlights?: string[];
  body?: string;
  columns?: { title: string; items: string[] }[];
  footerNote?: string;
};

const slides: Slide[] = [
  {
    id: "cover",
    heading: "Hybrid Android Vulnerability Scanner",
    subheading:
      "LLM-guided security analysis pipeline combining JADX decompilation, Gemini insight, and static tooling validation",
    highlights: [
      "Capstone Project — Final Year",
      "Focus: Deep APK security intelligence",
      "Deliverable: Automated PDF vulnerability report"
    ],
    footerNote: "advisor: School of Computing & Cybersecurity"
  },
  {
    id: "problem",
    heading: "Why This Matters",
    subheading: "Existing APK scanners miss contextual and logic flaws",
    columns: [
      {
        title: "Current Limitations",
        items: [
          "Signature-based tools lack semantic understanding",
          "Manual code reviews are slow and inconsistent",
          "Mobile threat surface evolves faster than rulesets",
          "False negatives on chained/logic vulnerabilities"
        ]
      },
      {
        title: "Opportunity",
        items: [
          "Leverage AI reasoning for contextual interpretation",
          "Fuse multiple sources to cross-validate findings",
          "Automate reporting to accelerate secure release cycles",
          "Deliver developer-ready remediation guidance"
        ]
      }
    ]
  },
  {
    id: "solution",
    heading: "Solution Blueprint",
    subheading: "Three-stage hybrid analysis pipeline",
    columns: [
      {
        title: "Stage 1 — Reverse Engineering",
        items: [
          "Upload APK securely via web portal",
          "Execute JADX to recover readable Java/Kotlin",
          "Extract manifest, resources, and dependency graph"
        ]
      },
      {
        title: "Stage 2 — Gemini Insight",
        items: [
          "Curate prompts with code context and metadata",
          "Gemini flags logic flaws, insecure patterns, misconfigs",
          "Confidence weighting + rationale per finding"
        ]
      },
      {
        title: "Stage 3 — Static Validation",
        items: [
          "Run open-source scanners (MobSF, QARK, AndroBugs)",
          "Normalize outputs into shared finding schema",
          "Aggregate, deduplicate, and rank risk scores"
        ]
      }
    ],
    footerNote: "All stages orchestrated through containerized microservices"
  },
  {
    id: "architecture",
    heading: "System Architecture",
    subheading: "Cloud-native orchestration with asynchronous workers",
    columns: [
      {
        title: "Core Services",
        items: [
          "API Gateway (Next.js) for uploads & session control",
          "Task Queue (Redis) dispatching scan jobs",
          "Analyzer Workers running JADX + static toolchain",
          "Gemini Integration Service managing prompt batching"
        ]
      },
      {
        title: "Data Flow",
        items: [
          "Scan artifacts stored in isolated object storage",
          "Findings persisted in PostgreSQL with CVSS scoring",
          "Report generator compiles Markdown → PDF",
          "Dashboard displays status & download link"
        ]
      }
    ],
    footerNote: "Security: sandboxed containers, secrets in Vault, audit logging"
  },
  {
    id: "innovation",
    heading: "Key Innovations",
    subheading: "What differentiates this scanner from existing tools",
    highlights: [
      "LLM reasoning on decompiled code to uncover logic bugs",
      "Cross-correlation between AI output and static signatures",
      "Risk triangulation with automated false-positive pruning",
      "Explainable findings: code snippet + remediation guidance"
    ]
  },
  {
    id: "workflow",
    heading: "End-to-End Workflow",
    subheading: "User journey from APK upload to actionable report",
    columns: [
      {
        title: "1. Upload & Intake",
        items: [
          "User authenticates via portal",
          "Uploads APK, selects scan depth, provides optional context"
        ]
      },
      {
        title: "2. Analysis",
        items: [
          "JADX decompilation + metadata extraction",
          "Gemini API insights with targeted prompts",
          "Static scanners executed in parallel"
        ]
      },
      {
        title: "3. Reporting",
        items: [
          "Finding correlation and severity scoring",
          "Auto-generated PDF with executive summary",
          "Developer appendix: code references & fixes"
        ]
      }
    ]
  },
  {
    id: "evaluation",
    heading: "Validation & Metrics",
    subheading: "Ensuring accuracy, performance, and usability",
    columns: [
      {
        title: "Security Benchmarks",
        items: [
          "OWASP MASVS compliance checks",
          "Sampled CVE-seeded APK testbed",
          "Precision/recall comparison vs MobSF baseline"
        ]
      },
      {
        title: "Operational KPIs",
        items: [
          "Average scan turnaround < 12 minutes",
          "False-positive rate under 8%",
          "Report readability validated through UX study"
        ]
      }
    ],
    highlights: [
      "Plan: iterative tuning of Gemini prompt templates",
      "Continuous integration with regression test APK suite"
    ]
  },
  {
    id: "roadmap",
    heading: "Roadmap & Deliverables",
    subheading: "Final year project milestones",
    columns: [
      {
        title: "Semester 1",
        items: [
          "Research + requirements finalization",
          "Prototype pipeline with sample APKs",
          "Evaluate Gemini prompt strategies"
        ]
      },
      {
        title: "Semester 2",
        items: [
          "Harden pipeline & integrate validation tools",
          "Implement dashboard + PDF reporting",
          "Conduct user testing & final defense"
        ]
      }
    ],
    highlights: [
      "Deliverables: technical report, live demo, PDF scanner output"
    ]
  },
  {
    id: "closing",
    heading: "Impact",
    subheading: "Empowering secure Android releases with AI-driven assurance",
    highlights: [
      "Bridges gap between static analysis and expert review",
      "Scales to enterprise CI/CD pipelines",
      "Extensible to other mobile ecosystems (iOS, HarmonyOS)",
      "Positions team for careers in mobile security & AI Ops"
    ],
    footerNote: "Thank you — Q&A"
  }
];

export function SlideDeck() {
  const [activeIndex, setActiveIndex] = useState(0);

  const orderedSlides = useMemo(() => slides, []);
  const activeSlide = orderedSlides[activeIndex];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        setActiveIndex((prev) => Math.min(prev + 1, orderedSlides.length - 1));
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [orderedSlides.length]);

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div className={styles.brand}>Agentic Security Lab</div>
        <div className={styles.progress}>
          <div
            className={styles.progressBar}
            style={{ width: `${((activeIndex + 1) / orderedSlides.length) * 100}%` }}
          />
        </div>
        <div className={styles.stepCounter}>
          {String(activeIndex + 1).padStart(2, "0")} / {String(orderedSlides.length).padStart(2, "0")}
        </div>
      </div>

      <article className={styles.slide}>
        <header className={styles.header}>
          <h1>{activeSlide.heading}</h1>
          {activeSlide.subheading && <p className={styles.subheading}>{activeSlide.subheading}</p>}
        </header>

        {activeSlide.body && <p className={styles.body}>{activeSlide.body}</p>}

        {activeSlide.highlights && (
          <ul className={styles.highlightList}>
            {activeSlide.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        {activeSlide.columns && (
          <div className={styles.columns}>
            {activeSlide.columns.map((column) => (
              <section key={column.title} className={styles.column}>
                <h2>{column.title}</h2>
                <ul>
                  {column.items.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {activeSlide.footerNote && <footer className={styles.footer}>{activeSlide.footerNote}</footer>}
      </article>

      <nav className={styles.controls}>
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => Math.max(prev - 1, 0))}
          disabled={activeIndex === 0}
        >
          ← Previous
        </button>
        <div className={styles.dots}>
          {orderedSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={index === activeIndex ? styles.activeDot : styles.dot}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to ${slide.heading}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => Math.min(prev + 1, orderedSlides.length - 1))}
          disabled={activeIndex === orderedSlides.length - 1}
        >
          Next →
        </button>
      </nav>
    </div>
  );
}
