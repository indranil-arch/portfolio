import { Reveal, Section } from "../components/ui";
import { Photo } from "../components/Photo";
import { about, photos, pillars } from "../data/site";
import { Code2, Compass, Users, CalendarCheck } from "lucide-react";

const tones = {
  orange: { bg: "from-[#ff6a2b]/25 to-transparent", fg: "text-accent", icon: Code2 },
  violet: { bg: "from-violet/25 to-transparent", fg: "text-violet", icon: Compass },
  blue: { bg: "from-blue/25 to-transparent", fg: "text-blue", icon: Users },
  sand: { bg: "from-paper/15 to-transparent", fg: "text-paper", icon: CalendarCheck },
} as const;

export function WhatIDo() {
  return (
    <Section id="what" eyebrow="What I do" title="More Than Just Code." className="bg-ink-2">
      <div className="grid gap-4 md:grid-cols-2">
        {pillars.map((p, i) => {
          const t = tones[p.tone];
          const Icon = t.icon;
          return (
            <Reveal key={p.id} delay={i * 0.08}>
              <article className={`group relative h-full overflow-hidden rounded-3xl border border-line bg-gradient-to-br ${t.bg} bg-ink p-8 md:p-10 min-h-[18rem] transition-colors hover:border-white/25`}>
                <span className="absolute right-6 top-2 display select-none text-[8rem] font-bold leading-none text-white/[0.04]">0{i + 1}</span>
                <Icon className={`${t.fg} mb-14`} size={30} strokeWidth={1.5} />
                <h3 className="display text-5xl font-semibold uppercase">{p.title}</h3>
                <p className="mt-4 max-w-sm text-paper/70 leading-relaxed">{p.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Indranil Guria">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <Photo {...photos.about} position="50% 25%" className="aspect-[4/5] rounded-[2rem] border border-line" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-center">
          <div className="space-y-6 text-lg leading-relaxed text-paper/75">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {[["Degree", about.degree], ["University", about.university], ["Status", about.status]].map(([k, v]) => (
              <div key={k} className="bg-ink p-5">
                <dt className="eyebrow mb-2 !text-[0.65rem]">{k}</dt>
                <dd className="text-sm leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
