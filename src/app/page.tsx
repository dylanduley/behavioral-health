import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, ClipboardList, Smile } from "lucide-react";
import { DashboardFrame } from "@/components/home/dashboard-frame";
import { HomeFooter } from "@/components/home/footer";
import { HomeNav } from "@/components/home/nav";
import { PhoneFrame } from "@/components/home/phone-frame";
import { SharingDemo } from "@/components/home/sharing-demo";
import { buttonVariants } from "@/components/ui/button";
import { IconTile } from "@/components/ui/list";
import { MoodBlob } from "@/components/mood-blob";

const steps = [
  { title: "Practice between sessions", body: "Quick check-ins, a journal, and CBT exercises like thought records and paced breathing." },
  { title: "Share only what you want", body: "Everything starts private. Clients turn on sharing for mood, thought records or journal entries, one at a time." },
  { title: "Walk into sessions prepared", body: "Therapists see who might be struggling, what clients want to talk about, and the scores behind it." },
];

const h2 = "font-display text-3xl md:text-4xl text-balance";

const photo = (id: string, w = 900) => `https://images.unsplash.com/${id}?fm=jpg&q=75&w=${w}&auto=format&fit=crop`;

/** Tiny, non-interactive glimpses of each app, so the choice shows the product instead of describing it. */
function ClientPreview() {
  return (
    <div className="flex h-56 flex-col justify-center rounded-2xl bg-[oklch(0.95_0.035_150)] px-5 sm:px-8 dark:bg-[oklch(0.3_0.04_150)]">
      <div className="rounded-xl bg-surface p-3.5 shadow-sm">
        <p className="text-xs font-medium text-muted-foreground">Check-in · Step 1 of 3</p>
        <p className="mt-1 text-sm font-semibold">How are you feeling right now?</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="shrink-0"><MoodBlob mood={5} size={34} /></span>
          <div className="relative h-1.5 flex-1 rounded-full bg-border">
            <span className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-primary" />
            <span className="absolute top-1/2 left-[62%] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-primary shadow" />
          </div>
        </div>
        <p className="mt-2 text-right text-xs font-medium text-primary">Slightly pleasant</p>
      </div>
    </div>
  );
}

function TherapistPreview() {
  const rows = [
    ["SP", "Sam Patel", "Worsening", "text-danger"],
    ["AR", "Alex Rivera", "Improving", "text-primary"],
    ["JL", "Jordan Lee", "No clear change", "text-muted-foreground"],
  ] as const;
  return (
    <div className="flex h-56 flex-col justify-center rounded-2xl bg-[oklch(0.95_0.03_240)] px-5 sm:px-8 dark:bg-[oklch(0.3_0.04_240)]">
      <div className="divide-y divide-border rounded-xl bg-surface shadow-sm">
        {rows.map(([initials, name, status, tone]) => (
          <div key={name} className="flex items-center gap-2.5 px-3.5 py-2.5">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-[0.65rem] font-semibold text-primary">{initials}</span>
            <span className="flex-1 text-sm font-medium">{name}</span>
            <span className={`text-xs font-medium ${tone}`}>{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const roles = [
  {
    href: "/welcome", title: "I\u2019m a client", Icon: Smile, tone: "green" as const, action: "Enter as client", Preview: ClientPreview,
    blurb: "Check in, practice skills, and jot down what to bring to your next session.",
    points: ["Log your mood in under a minute", "You decide what your therapist sees"],
    note: "Takes about 2 minutes · No sign-up",
  },
  {
    href: "/dashboard", title: "I\u2019m a therapist", Icon: ClipboardList, tone: "sky" as const, action: "Enter as therapist", Preview: TherapistPreview,
    blurb: "Know how your clients are doing before they walk in.",
    points: ["See who needs attention first", "Prep from what clients want to discuss"],
    note: "Sample caseload · No sign-up",
  },
];

export default function Home() {
  return (
    <>
      <div className="texture text-white">
        <HomeNav current="home" />
        <section className="mx-auto max-w-6xl px-6 pb-6 pt-10 text-center md:pt-16">
          <h1 className="mx-auto max-w-4xl text-balance font-display text-4xl leading-[1.15] [text-shadow:0_2px_16px_rgb(0_0_0/0.3)] md:text-[3.5rem]">
            <span className="sr-only">Steady: </span>Practice what you learn in therapy.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-xl text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.3)]">Who are you here as?</p>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-5 text-left lg:grid-cols-2">
            {roles.map(({ href, title, blurb, Icon, tone, action, points, note, Preview }) => (
              <li key={href}>
                <div className="flex h-full flex-col gap-6 rounded-3xl bg-surface p-5 text-foreground shadow-lg shadow-black/10 sm:p-6">
                  <div aria-hidden><Preview /></div>
                  <div className="flex flex-1 flex-col px-1">
                    <div className="flex items-center gap-3">
                      <IconTile icon={Icon} tone={tone} />
                      <h2 className="font-display text-[1.75rem] leading-tight">{title}</h2>
                    </div>
                    <p className="mt-3 text-base text-muted-foreground">{blurb}</p>
                    <ul className="mt-4 flex-1 space-y-2 text-[0.95rem]">
                      {points.map((t) => (
                        <li key={t} className="flex gap-2.5"><Check aria-hidden size={18} className="mt-0.5 shrink-0 text-primary" />{t}</li>
                      ))}
                    </ul>
                    <Link href={href} className={`${buttonVariants({ size: "lg" })} mt-6 w-full justify-between`}>
                      {action} <ArrowRight aria-hidden size={18} />
                    </Link>
                    <p className="mt-2.5 text-center text-xs text-muted-foreground">{note}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/case-study" className="inline-flex h-11 items-center gap-2 rounded-full border border-white/60 px-5 font-medium text-white hover:bg-white/10">
              Or read the case study <ArrowRight aria-hidden size={16} />
            </Link>
          </p>
          <p className="mx-auto mt-8 max-w-xl text-lg text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.3)]">Free to try. No sign-up, and all the data is made up.</p>
          <p className="mt-2 text-sm text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.3)]">
            Already know your way around? <Link href="/today" className="underline underline-offset-4">Skip to the client app</Link>
          </p>
        </section>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden focusable="false" className="mt-10 block h-16 w-full md:h-24">
          <path d="M0 48C260 8 520 86 800 52S1240 10 1440 44V90H0Z" fill="var(--wave)" />
          <path d="M0 62C300 34 560 90 860 64S1260 40 1440 62V90H0Z" fill="var(--background)" />
        </svg>
      </div>

      <main id="main">
        <section aria-labelledby="how-h" className="mx-auto mt-12 max-w-6xl px-6">
          <h2 id="how-h" className={h2}>How Steady works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-accent font-semibold">{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="moments-h" className="paper mt-20 md:mt-28">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:py-20 lg:grid-cols-2">
            <div>
              <h2 id="moments-h" className={h2}>A few minutes for yourself, between sessions</h2>
              <p className="mt-4 text-lg text-muted-foreground">Write a few lines, take a few slow breaths, or name what you&apos;re feeling. Most exercises take less than five minutes.</p>
              <ul className="mt-6 space-y-3">
                {["A new journal prompt every day", "Breathing and grounding you can do anywhere", "Short articles that explain each skill in plain English"].map((t) => (
                  <li key={t} className="flex gap-3"><Check aria-hidden size={20} className="mt-0.5 shrink-0 text-primary" />{t}</li>
                ))}
              </ul>
              <Link href="/learn" className={`${buttonVariants({ variant: "soft" })} mt-8`}>
                Browse the articles <ArrowRight aria-hidden size={16} />
              </Link>
            </div>
            <figure className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-xl shadow-black/10">
                <Image src={photo("photo-1652170226890-1a27ed161b0b", 1200)} alt="" fill unoptimized sizes="(min-width: 1024px) 540px, 90vw" className="object-cover" />
              </div>
              <div aria-hidden className="absolute -bottom-7 left-1/2 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center gap-3 rounded-2xl border border-border bg-surface/95 p-4 shadow-lg shadow-black/10 backdrop-blur">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[oklch(0.94_0.03_240)] text-[oklch(0.45_0.09_240)]"><BookOpen size={20} /></span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-muted-foreground">Today&apos;s prompt · 5 min</span>
                  <span className="block text-sm font-medium leading-snug">What went better than expected today?</span>
                </span>
              </div>
              <figcaption className="sr-only">A person writing in a planner at a bright desk, with an example journal prompt from the app.</figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="clients-h" className="mx-auto mt-20 md:mt-28 grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
          <div>
            <h2 id="clients-h" className={h2}>Learn to practice mindfulness</h2>
            <p className="mt-4 text-lg text-muted-foreground">Check-ins take seconds, and the exercises are short enough to fit into a real day.</p>
            <ul className="mt-6 space-y-3">
              {["Check in with a slider, a few feeling words and tags", "Eight CBT exercises, from thought records to a fear ladder", "A weekly review and a mood calendar", "Messages to your therapist and a safety plan"].map((t) => (
                <li key={t} className="flex gap-3"><Check aria-hidden size={20} className="mt-0.5 shrink-0 text-primary" />{t}</li>
              ))}
            </ul>
            <Link href="/welcome" className={`${buttonVariants({ variant: "soft" })} mt-8`}>Explore the client app <ArrowRight aria-hidden size={16} /></Link>
          </div>
          <figure className="flex h-[39rem] items-start justify-center overflow-hidden rounded-3xl bg-accent px-6 pt-10">
            <PhoneFrame />
            <figcaption className="sr-only">The Today screen of the client app on a phone, showing a mood check-in, a weekly count and an assignment from the therapist.</figcaption>
          </figure>
        </section>


        <section aria-labelledby="therapists-h" className="mist mt-20 md:mt-28">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:py-14 lg:grid-cols-2">
          <figure className="order-2 lg:order-1">
            <DashboardFrame />
            <figcaption className="sr-only">The therapist caseload, listing each client with a plain recovery status and a mood trend line.</figcaption>
          </figure>
          <div className="order-1 lg:order-2">
            <h2 id="therapists-h" className={h2}>A clear view of the caseload</h2>
            <p className="mt-4 text-lg text-foreground/80">See who might need attention first. Every status has a plain label with the score right next to it.</p>
            <ul className="mt-6 space-y-3">
              {["Session prep built from what the client wants to talk about", "Goals, programs, session notes and printable summaries", "Outcome thresholds you set yourself", "You only see what clients choose to share"].map((t) => (
                <li key={t} className="flex gap-3"><Check aria-hidden size={20} className="mt-0.5 shrink-0 text-primary" />{t}</li>
              ))}
            </ul>
            <Link href="/dashboard" className={`${buttonVariants({ variant: "soft" })} mt-8`}>Explore the dashboard <ArrowRight aria-hidden size={16} /></Link>
          </div>
          </div>
        </section>

        <section aria-labelledby="sharing-h" className="mx-auto mt-20 md:mt-28 max-w-6xl px-6">
          <h2 id="sharing-h" className={h2}>Clients decide what&apos;s shared</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Flip a switch to see what the therapist would see. In the full demo, open the client and therapist views in two tabs and watch it update.</p>
          <div className="mt-8"><SharingDemo /></div>
        </section>

        <section aria-labelledby="cta-h" className="mx-auto mt-20 md:mt-28 max-w-6xl px-6">
          <div className="grid overflow-hidden rounded-3xl texture text-white md:grid-cols-[1.3fr_1fr]">
            <div className="px-8 py-12 md:px-14 md:py-16">
              <h2 id="cta-h" className={h2}>See the thinking behind it</h2>
              <p className="mt-3 max-w-md text-lg text-white">The research, the design decisions, the design system, and what I&apos;d test next.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/case-study" className="inline-flex h-12 items-center rounded-full bg-white px-6 font-medium text-[#27392f] hover:bg-white/90">Read the case study</Link>
                <Link href="/design-system" className="inline-flex h-12 items-center rounded-full border border-white/70 px-6 font-medium text-white hover:bg-white/10">View the design system</Link>
              </div>
            </div>
            <div aria-hidden className="relative min-h-56 md:min-h-full">
              <Image src={photo("photo-1758273239676-ccfb81f6101e", 1000)} alt="" fill unoptimized sizes="(min-width: 768px) 550px, 100vw" className="object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#33503f]/15 to-transparent max-md:bg-gradient-to-b" />
            </div>
          </div>
        </section>
      </main>
      <HomeFooter />
    </>
  );
}
