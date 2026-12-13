import { Reveal, Section, Pending } from "../components/ui";
import { Photo } from "../components/Photo";
import { communities, contributionAreas, creative, events, photos, roles, techGroups, url } from "../data/site";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { site, socials } from "../data/site";
import { socialIcons } from "../components/icons";

const kindStyle = { Skill: "text-accent", Learning: "text-blue", Interest: "text-violet" } as const;

export function Tech() {
  return (
    <Section id="tech" eyebrow="Technology & tools" title="The stack behind the ideas." className="bg-ink-2">
      <div className="mb-10 flex flex-wrap gap-6 text-xs uppercase tracking-widest text-mute">
        {Object.entries(kindStyle).map(([k, c]) => (
          <span key={k} className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full bg-current ${c}`} />{k === "Skill" ? "Skills" : k === "Learning" ? "Currently learning" : "Areas of interest"}</span>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {techGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <div className="h-full rounded-3xl border border-line bg-ink p-7">
              <p className={`eyebrow mb-1 ${kindStyle[g.kind]}`}>{g.kind === "Skill" ? "Skills" : g.kind === "Learning" ? "Learning" : "Interest"}</p>
              <h3 className="display mb-6 text-2xl font-semibold">{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm transition-colors hover:border-white/30">{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Community() {
  return (
    <Section id="community" eyebrow="Community & leadership" title={<>Technology Is Better When We Build Together.</>}>
      <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr]">
        <ul className="divide-y divide-line border-y border-line">
          {roles.map((r, i) => (
            <Reveal key={r.org} delay={i * 0.04}>
              <li className="grid gap-2 py-6 md:grid-cols-[1.3fr_1fr] md:items-baseline">
                <h3 className="display text-xl font-semibold md:text-2xl">{r.org}</h3>
                <div>
                  <p className="text-accent">{r.role}</p>
                  {r.area && <p className="mt-1 text-sm text-mute">{r.area.join(" · ")}</p>}
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
        <div className="space-y-6">
          <Reveal><Photo {...photos.workshop} className="aspect-[4/3] rounded-3xl border border-line" /></Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line p-6">
              <p className="eyebrow mb-4">Also part of</p>
              <ul className="flex flex-wrap gap-2">{communities.map((c) => <li key={c} className="rounded-full bg-white/[0.06] px-4 py-2 text-sm">{c}</li>)}</ul>
              <p className="eyebrow mb-4 mt-7">Where I contribute</p>
              <ul className="flex flex-wrap gap-2">{contributionAreas.map((c) => <li key={c} className="rounded-full border border-line px-3 py-1.5 text-xs text-paper/75">{c}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export function Events() {
  return (
    <Section id="events" eyebrow="Events & experiences" title="Where Ideas Turn Into Experiences." className="bg-ink-2">
      <div className="grid gap-5 md:grid-cols-2">
        {events.map((e, i) => (
          <Reveal key={e.title} delay={(i % 2) * 0.08}>
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink">
              {e.photo && <Photo {...e.photo} className="aspect-[16/9]" />}
              <div className="flex flex-1 flex-col p-7">
                <p className="eyebrow mb-3">{e.date}</p>
                <h3 className="display text-2xl font-semibold leading-tight">{e.title}</h3>
                <dl className="mt-4 space-y-1 text-sm">
                  <div className="flex gap-2"><dt className="text-mute">Organizer</dt><dd>{e.organizer}</dd></div>
                  <div className="flex gap-2"><dt className="text-mute">My role</dt><dd>{e.role}</dd></div>
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-paper/65">{e.description}</p>
                {e.tech && <ul className="mt-4 flex flex-wrap gap-2">{e.tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-paper/70">{t}</li>)}</ul>}
                <div className="mt-auto flex items-center justify-between pt-6">
                  {e.review ? <Pending /> : <span />}
                  {e.link && <a href={e.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-accent hover:underline">Visit <ArrowUpRight size={14} /></a>}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Beyond() {
  return (
    <Section id="beyond" eyebrow="Beyond code" title={<>I Don't Just Build Products. I Create Experiences.</>}>
      <div className="grid auto-rows-[11rem] grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[14rem]">
        <Reveal className="col-span-2 row-span-2"><Photo {...photos.beyondCode} className="h-full rounded-3xl border border-line" /></Reveal>
        <Reveal delay={0.05}><Photo {...photos.gallery5} className="h-full rounded-3xl border border-line" /></Reveal>
        <Reveal delay={0.1}><Photo {...photos.gallery6} className="h-full rounded-3xl border border-line" /></Reveal>
        <Reveal delay={0.15} className="col-span-2">
          <div className="grid h-full place-items-center rounded-3xl border border-line bg-gradient-to-br from-violet/20 to-accent/20 p-6 text-center">
            <p className="display text-xl font-medium md:text-2xl">Content, coverage & creative experiments.</p>
          </div>
        </Reveal>
      </div>
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {creative.map((c) => {
          const inner = (
            <>
              <div><h3 className="display text-lg font-semibold">{c.title}</h3><p className="text-sm text-mute">{c.note}</p></div>
              {c.href && <ArrowUpRight className="text-mute transition group-hover:text-accent" />}
            </>
          );
          return (
            <li key={c.title}>
              {c.href ? (
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-2xl border border-line p-5 transition hover:border-white/30">{inner}</a>
              ) : (
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-line p-5">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden grain px-5 sm:px-8 py-28 md:py-44">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[-30rem] mx-auto h-[50rem] w-[70rem] max-w-full rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle,#ff6a2b,rgba(139,124,255,.5) 50%,transparent 70%)" }} />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow mb-6">Contact</p>
          <h2 className="display text-[clamp(2.8rem,9vw,8rem)] font-semibold">Have Something Interesting in Mind?</h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/70">
            Whether it's a technology project, collaboration, internship opportunity, community initiative, or an interesting idea, I'd love to connect.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {site.email ? (
              <a className="btn btn-primary" href={`mailto:${site.email}`}><Mail size={18} /> Contact me</a>
            ) : (
              <a className="btn btn-primary" href={url("telegram")} target="_blank" rel="noopener noreferrer"><Send size={18} /> Contact me</a>
            )}
            <a className="btn btn-ghost" href={url("linkedin")} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
            <a className="btn btn-ghost" href={url("github")} target="_blank" rel="noopener noreferrer">View GitHub</a>
          </div>
          {site.email && <p className="mt-6 text-mute">{site.email}</p>}
        </Reveal>
        <footer className="mt-28 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2">
            {socials.map((s) => {
              const Icon = socialIcons[s.key];
              return (
                <li key={s.key}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line text-paper/80 transition hover:border-accent hover:text-accent"><Icon size={18} /></a>
                </li>
              );
            })}
          </ul>
          <p className="text-sm text-mute">© {new Date().getFullYear()} Indranil Guria. Designed & built by me.</p>
        </footer>
      </div>
    </section>
  );
}
