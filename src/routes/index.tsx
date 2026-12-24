import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  CheckCheck,
  Clock3,
  FileText,
  FolderOpen,
  LockKeyhole,
  Menu,
  Scale,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { ActaLogo } from "@/components/acta-logo";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import lawyerPhoto from "@/assets/acta-lawyer.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Acta — Every matter, on record." },
      {
        name: "description",
        content:
          "Give your law firm a clearer view of every matter. Acta brings clients, deadlines, documents, tasks and billing into one considered workspace.",
      },
      { property: "og:title", content: "Acta — Every matter, on record." },
      {
        property: "og:description",
        content:
          "A clearer view of your matters. A better way to run your firm. Discover case management by Acta.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const outcomes = [
  {
    number: "01",
    icon: FolderOpen,
    title: "Bring every matter into focus",
    body: "One connected record for the people, documents and decisions behind every case.",
    label: "Matter overview",
    detail: "Everything. In one place.",
    kind: "matter",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Stay ahead of what’s next",
    body: "Keep court dates, filing deadlines and your team’s next steps in clear view.",
    label: "Your next steps",
    detail: "A clearer day ahead.",
    kind: "calendar",
  },
  {
    number: "03",
    icon: Users,
    title: "Keep your team in step",
    body: "Assign responsibilities, share updates and give everyone the context to move forward.",
    label: "Team workspace",
    detail: "The right people. Connected.",
    kind: "team",
  },
  {
    number: "04",
    icon: Clock3,
    title: "Turn your work into value",
    body: "Record time, prepare invoices and understand the work that drives your practice.",
    label: "Time & billing",
    detail: "Make every hour count.",
    kind: "billing",
  },
];
const capabilities = [
  {
    icon: Scale,
    title: "Intake & conflict checks",
    body: "Take an inquiry from first contact to consultation, conflict review and a new matter.",
  },
  {
    icon: FolderOpen,
    title: "Matters & documents",
    body: "Keep case details, parties, notes and private documents together in one matter record.",
  },
  {
    icon: CalendarDays,
    title: "Tasks & deadlines",
    body: "Assign work, plan your calendar and confirm the filing deadlines that need a lawyer’s review.",
  },
  {
    icon: FileText,
    title: "Time & billing",
    body: "Log time against matters, create invoices and get a clearer view of outstanding balances.",
  },
  {
    icon: Users,
    title: "Team & permissions",
    body: "Give partners, lawyers, paralegals and front desk the access their work calls for.",
  },
  {
    icon: Bell,
    title: "Alerts & reporting",
    body: "See what needs attention and choose the in-app alerts that matter to you.",
  },
];
const faqs = [
  {
    question: "Who is Acta designed for?",
    answer:
      "Acta is designed for law firms, with workspaces for partners, lawyers, paralegals and front-desk staff. It brings the day-to-day work of a practice into a shared, organised system.",
  },
  {
    question: "How does my team get access?",
    answer:
      "Access is invite-only. Once your firm is set up, a managing partner can invite team members and assign their roles. Invited staff choose a password and complete their profile before entering the workspace.",
  },
  {
    question: "Can I manage the full life of a matter?",
    answer:
      "Yes. Start with an inquiry and conflict check, then open a matter and manage its parties, tasks, deadlines, documents, notes, time and invoices in one place.",
  },
  {
    question: "Can I control who sees a matter?",
    answer:
      "Acta uses roles and matter assignments to control access. Partners can also set ethical walls to screen specific team members from a matter.",
  },
  {
    question: "Are email and WhatsApp notifications available?",
    answer:
      "Staff can save separate preferences for in-app, email and WhatsApp alerts. Email and WhatsApp show as not connected until a sending service is set up; saving a preference does not enable delivery. Automated client delivery is not yet connected.",
  },
];

function Index() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/dashboard", replace: true });
    });
  }, [navigate]);

  return (
    <div className="acta-landing bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:p-3 focus:text-foreground"
      >
        Skip to content
      </a>
      <section className="landing-cover relative isolate overflow-hidden bg-brand text-brand-foreground">
        <img
          src={lawyerPhoto.url}
          alt=""
          width={1792}
          height={1008}
          fetchPriority="high"
          className="landing-cover-photo absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="landing-cover-shade absolute inset-0 -z-10" />
        <header className="landing-container flex h-24 items-center justify-between gap-6">
          <Link to="/" aria-label="Acta home" className="flex flex-col gap-1">
            <ActaLogo size="lg" />
            <span className="pl-10 text-[10px] tracking-[0.14em] text-brand-foreground/70">
              by Revixions
            </span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm lg:flex">
            <a href="#outcomes" className="landing-cover-link">
              For law firms
            </a>
            <a href="#capabilities" className="landing-cover-link">
              Capabilities
            </a>
            <a href="#your-firm" className="landing-cover-link">
              Your firm, connected
            </a>
            <a href="#faqs" className="landing-cover-link">
              FAQs
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/auth" className="hidden items-center gap-2 text-sm font-medium sm:flex">
              <LockKeyhole className="size-4" /> Sign in <ArrowRight className="size-4" />
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg p-2 focus-visible:outline-2 focus-visible:outline-offset-4 lg:hidden"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="landing-container flex flex-col gap-4 rounded-lg bg-brand p-6 lg:hidden"
          >
            <a href="#outcomes" onClick={() => setMenuOpen(false)}>
              For law firms
            </a>
            <a href="#capabilities" onClick={() => setMenuOpen(false)}>
              Capabilities
            </a>
            <a href="#your-firm" onClick={() => setMenuOpen(false)}>
              Your firm, connected
            </a>
            <a href="#faqs" onClick={() => setMenuOpen(false)}>
              FAQs
            </a>
            <Link to="/auth">Sign in</Link>
          </nav>
        )}
        <main id="main-content" className="landing-container landing-cover-content">
          <p className="landing-label text-brand-foreground/70">Acta for law firms</p>
          <h1 className="mt-6 max-w-[650px] text-[clamp(2.6rem,4.6vw,4.25rem)] leading-[1.12] tracking-[-0.035em]">
            A clearer view of your matters. A better way to run your firm.
          </h1>
          <p className="mt-7 max-w-[520px] text-base leading-[1.8] text-brand-foreground/85">
            Give your team the clarity to do their best work. Bring clients, deadlines, documents
            and billing together in one workspace — so you can focus on what matters.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-7">
            <Button
              asChild
              size="lg"
              className="landing-light-button h-12 rounded-full px-6 text-xs font-semibold uppercase tracking-wide"
            >
              <Link to="/auth">
                Open your workspace <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <a
              href="#capabilities"
              className="inline-flex items-center gap-3 py-3 text-xs font-semibold uppercase tracking-wide"
            >
              Explore capabilities <ArrowDown className="size-4" />
            </a>
          </div>
        </main>
        <div className="landing-container landing-cover-benefits flex flex-wrap gap-x-6 gap-y-3 pb-7 text-[11px] text-brand-foreground/80">
          {[
            "Built for legal teams",
            "Role-based access",
            "Every matter, on record",
            "Your firm. Your workspace.",
          ].map((item) => (
            <span key={item} className="border-l border-brand-foreground/35 pl-3">
              {item}
            </span>
          ))}
        </div>
      </section>

      <div className="landing-section-nav sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="landing-wide flex items-center justify-between gap-4 py-4">
          <nav
            aria-label="Page sections"
            className="flex items-center gap-1 rounded-full bg-card p-1 text-xs sm:text-sm"
          >
            <a
              href="#outcomes"
              className="rounded-full bg-brand px-4 py-2.5 text-brand-foreground sm:px-6"
            >
              Outcomes
            </a>
            <a
              href="#capabilities"
              className="rounded-full px-3 py-2.5 transition-colors hover:bg-accent sm:px-5"
            >
              Capabilities
            </a>
            <a
              href="#your-firm"
              className="rounded-full px-3 py-2.5 transition-colors hover:bg-accent sm:px-5"
            >
              Your firm
            </a>
          </nav>
          <Button
            asChild
            className="hidden rounded-full bg-brand px-6 text-brand-foreground hover:bg-brand/90 sm:inline-flex"
          >
            <Link to="/auth">
              Sign in <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      <section
        id="outcomes"
        aria-labelledby="outcomes-heading"
        className="landing-wide landing-section"
      >
        <p className="landing-label text-signal">Outcomes</p>
        <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <h2 id="outcomes-heading" className="landing-heading">
            Less administration.
            <br />
            More room for good work.
          </h2>
          <p className="max-w-lg self-end text-base leading-relaxed text-muted-foreground">
            When everyone knows where a matter stands and what comes next, your firm has a better
            way to work, collaborate and grow.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map(({ number, icon: Icon, title, body, label, detail, kind }) => (
            <article key={number}>
              <div
                className={`landing-outcome-art landing-outcome-${kind} relative flex aspect-[1.2] flex-col justify-between overflow-hidden rounded-xl border border-border bg-secondary p-5`}
              >
                <div className="flex items-center justify-between text-brand">
                  <Icon className="size-6" strokeWidth={1.4} />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
                    {label}
                  </span>
                </div>
                <div aria-hidden="true" className="landing-art-lines my-5 space-y-2">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-card p-3 text-[11px] font-medium text-card-foreground shadow-sm">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-brand">
                    <Check className="size-3.5" />
                  </span>
                  {detail}
                </div>
              </div>
              <p className="mt-6 text-xs font-semibold text-signal">{number}</p>
              <h3 className="mt-2 text-xl leading-snug">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="border-y border-border bg-card"
      >
        <div className="landing-wide landing-section">
          <p className="landing-label text-signal">One connected workspace</p>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
            <h2 id="capabilities-heading" className="landing-heading">
              From first inquiry
              <br />
              to the final invoice.
            </h2>
            <p className="max-w-lg self-end text-base leading-relaxed text-muted-foreground">
              Purposeful tools for the work behind every matter. Connected from the start, with the
              context your team needs along the way.
            </p>
          </div>
          <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, body }) => (
              <article key={title} className="border-t border-border pt-6">
                <Icon className="mb-5 size-7 text-signal" strokeWidth={1.5} />
                <h3 className="text-lg">{title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="your-firm"
        aria-labelledby="firm-heading"
        className="landing-wide landing-section grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
      >
        <div>
          <p className="landing-label text-signal">Your firm, connected</p>
          <h2 id="firm-heading" className="landing-heading mt-5">
            The whole picture.
            <br />
            Not another silo.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            A matter is more than a file. It’s a team, a timeline and a series of decisions. Acta
            brings them together, so the next step is never lost in the details.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            {[
              "A shared record of every matter",
              "Clear responsibilities across your team",
              "Deadlines that stay in view",
              "Time and billing tied to the work",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCheck className="size-5 shrink-0 text-signal" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            to="/auth"
            className="mt-9 inline-flex items-center gap-3 border-b border-signal pb-2 text-sm font-semibold text-signal"
          >
            Find your workspace <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="rounded-2xl border border-border bg-secondary p-5 sm:p-8">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xl shadow-brand/5">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <ActaLogo size="sm" />
              <span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-medium text-brand">
                Illustrative workspace
              </span>
            </div>
            <div className="p-5 sm:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Your matter, at a glance
              </p>
              <h3 className="mt-3 text-xl">Everything moving together.</h3>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {[
                  { icon: FileText, text: "Documents" },
                  { icon: CalendarDays, text: "Deadlines" },
                  { icon: Clock3, text: "Time" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="rounded-lg bg-background px-2 py-4 text-center">
                    <Icon className="mx-auto mb-2 size-5 text-signal" />
                    <p className="text-[10px] font-medium sm:text-xs">{text}</p>
                  </div>
                ))}
              </div>
              <p className="mb-3 mt-7 text-xs font-semibold">A clear path forward</p>
              {[
                "Inquiry & conflict review",
                "Matter opened & team assigned",
                "Work planned & deadlines recorded",
              ].map((text, i) => (
                <div
                  key={text}
                  className="flex items-center gap-3 border-t border-border py-3 text-xs"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary font-semibold text-brand">
                    0{i + 1}
                  </span>
                  {text}
                  <Check className="ml-auto size-4 shrink-0 text-signal" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="access-heading" className="border-y border-border bg-card">
        <div className="landing-wide landing-section grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <p className="landing-label text-signal">Considered access</p>
            <h2 id="access-heading" className="landing-heading mt-5">
              Built around the way
              <br />a law firm works.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              The right context for the right people. Your team works together, with clear
              boundaries around the matters they can access.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                title: "Role-based permissions",
                body: "Access shaped around partners, lawyers, paralegals and front desk.",
              },
              {
                icon: LockKeyhole,
                title: "Ethical walls",
                body: "Screen individual team members from matters that require separation.",
              },
              {
                icon: Users,
                title: "Invite-only workspace",
                body: "Bring your people in deliberately, with a role and a personalised profile.",
              },
              {
                icon: FolderOpen,
                title: "Private matter records",
                body: "Keep documents and case details within the scope of authorised access.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <article key={title}>
                <Icon className="mb-4 size-6 text-signal" strokeWidth={1.5} />
                <h3 className="text-base">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="start-heading" className="landing-wide landing-section">
        <div className="landing-cta rounded-2xl border border-border bg-secondary p-8 sm:p-14">
          <p className="landing-label text-signal">Every matter, on record.</p>
          <div className="mt-5 grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 id="start-heading" className="landing-heading">
                Give good work
                <br />a better workspace.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                Less searching. More clarity. One place for your team to move every matter forward.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-brand px-7 text-brand-foreground hover:bg-brand/90"
              >
                <Link to="/auth">
                  Open your workspace <ArrowRight className="size-4" />
                </Link>
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">
                Already invited? Sign in to get started.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-labelledby="faq-heading"
        className="landing-wide grid gap-10 pb-24 lg:grid-cols-[1fr_1.5fr] lg:gap-24"
      >
        <div>
          <p className="landing-label text-signal">A little more clarity</p>
          <h2 id="faq-heading" className="landing-heading mt-5">
            Common questions.
          </h2>
          <p className="mt-5 text-base text-muted-foreground">
            For firms considering a more connected way to work.
          </p>
        </div>
        <Accordion type="single" collapsible>
          {faqs.map(({ question, answer }, i) => (
            <AccordionItem value={`faq-${i}`} key={question}>
              <AccordionTrigger className="py-5 text-base">{question}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <footer className="border-t border-border bg-card">
        <div className="landing-wide flex flex-col justify-between gap-8 py-10 sm:flex-row sm:items-center">
          <div>
            <ActaLogo size="lg" />
            <p className="mt-3 text-xs text-muted-foreground">
              by Revixions · Every matter, on record.
            </p>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-6 text-sm text-muted-foreground"
          >
            <a href="#capabilities" className="hover:text-foreground">
              Capabilities
            </a>
            <a href="#faqs" className="hover:text-foreground">
              FAQs
            </a>
            <Link to="/auth" className="hover:text-foreground">
              Sign in
            </Link>
          </nav>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Acta by Revixions
          </p>
        </div>
      </footer>
    </div>
  );
}
