import { ArrowUpRight, Github } from "lucide-react";
import { Pending, Reveal, Section } from "../components/ui";
import { projects, type ProjectStatus } from "../data/site";

const statusStyle: Record<ProjectStatus, string> = {
  Live: "bg-emerald-400/15 text-emerald-300",
  Completed: "bg-blue/15 text-blue",
  "In Progress": "bg-accent/15 text-accent",
  Prototype: "bg-violet/15 text-violet",
  Concept: "bg-white/10 text-paper/70",
  "To be confirmed": "border border-dashed border-white/25 text-mute",
};

export function Projects() {
  return (
    <Section id="work" eyebrow="Selected work" title={<>Things I've built,<br />and things I'm building.</>}>
      <ol className="border-t border-line">
        {projects.map((p, i) => (
          <li key={p.title} className="border-b border-line">
            <Reveal>
              <article className="group grid gap-6 py-10 md:grid-cols-[4rem_1fr_auto] md:items-start md:gap-10 md:py-14">
                <span className="display text-sm text-mute">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-[clamp(1.8rem,4.5vw,3.8rem)] font-semibold transition-colors group-hover:text-accent">{p.title}</h3>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className={`rounded-full px-3 py-1 text-[0.7rem] font-medium uppercase tracking-widest ${statusStyle[p.status]}`}>{p.status}</span>
                    {p.review && <Pending label="Details pending review" />}
                  </div>
                  {p.problem || p.summary || p.contribution ? (
                    <dl className="mt-6 grid max-w-3xl gap-4 text-paper/70 sm:grid-cols-3">
                      {([["Problem", p.problem], ["What it does", p.summary], ["My contribution", p.contribution]] as const).map(([k, v]) =>
                        v ? <div key={k}><dt className="eyebrow mb-1 !text-[0.65rem]">{k}</dt><dd className="text-sm leading-relaxed">{v}</dd></div> : null)}
                    </dl>
                  ) : null}
                  {p.stack && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-paper/70">{s}</li>)}
                    </ul>
                  )}
                  {p.screenshot && <img src={p.screenshot} alt={`${p.title} screenshot`} loading="lazy" className="mt-6 max-w-2xl rounded-2xl border border-line" />}
                </div>
                <div className="flex gap-3 md:flex-col md:items-end">
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-4 !py-2.5"><Github size={16} /> Code</a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-4 !py-2.5">Live demo <ArrowUpRight size={16} /></a>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-2xl text-sm text-mute">
        My public repositories are on{" "}
        <a className="underline decoration-accent underline-offset-4 hover:text-paper" href="https://github.com/indranil-arch" target="_blank" rel="noopener noreferrer">GitHub</a>.
      </p>
    </Section>
  );
}
