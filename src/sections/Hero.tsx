import { ArrowDownRight, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Photo } from "../components/Photo";
import { socialIcons } from "../components/icons";
import { photos, site, socials } from "../data/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden grain px-5 sm:px-8 pt-28 pb-16 md:pt-32 md:pb-24 min-h-[100svh] flex items-center">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] h-[40rem] w-[40rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle,#ff6a2b 0%,rgba(139,124,255,.5) 45%,transparent 70%)" }} />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />{site.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="display text-[clamp(2.8rem,8.5vw,7.5rem)] font-semibold"
          >
            {site.heroLine1}<br />
            <span className="bg-gradient-to-r from-accent via-[#ff9b6a] to-violet bg-clip-text text-transparent">{site.heroLine2}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="mt-8 max-w-xl text-lg leading-relaxed text-paper/70">
            {site.heroDescription}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.8 }} className="mt-10 flex flex-wrap gap-4">
            <a href="#work" className="btn btn-primary">Explore my work <ArrowDownRight size={18} /></a>
            <a href="#contact" className="btn btn-ghost">Let's connect <ArrowRight size={18} /></a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }} className="mt-10 flex flex-wrap items-center gap-5">
            <ul className="flex gap-2">
              {socials.filter((s) => ["linkedin", "github", "instagram", "x"].includes(s.key)).map((s) => {
                const Icon = socialIcons[s.key];
                return (
                  <li key={s.key}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line text-paper/80 transition hover:border-accent hover:text-accent">
                      <Icon size={18} />
                    </a>
                  </li>
                );
              })}
            </ul>
            {site.availability.show && (
              <span className="inline-flex items-center gap-2 text-sm text-paper/70">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" /><span className="relative h-2 w-2 rounded-full bg-accent" /></span>
                {site.availability.label}
              </span>
            )}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 1 }} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Photo {...photos.hero} eager position="50% 20%" className="aspect-[4/5] rounded-[2rem] border border-line" />
          <div className="absolute -bottom-4 -left-4 rounded-2xl border border-line bg-ink/80 px-4 py-3 backdrop-blur-md">
            <p className="eyebrow !text-[0.65rem]">Studying at</p>
            <p className="display text-lg font-medium">Brainware University</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
