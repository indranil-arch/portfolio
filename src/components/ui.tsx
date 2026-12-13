import type { ReactNode } from "react";
import { motion } from "motion/react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id, eyebrow, title, children, className = "",
}: { id: string; eyebrow?: string; title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative px-5 sm:px-8 py-24 md:py-36 ${className}`}>
      <div className="mx-auto max-w-7xl">
        {(eyebrow || title) && (
          <Reveal className="mb-14 md:mb-20 max-w-5xl">
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
            {title && <h2 className="display text-[clamp(2.4rem,7vw,6rem)] font-semibold">{title}</h2>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function Pending({ label = "Details pending" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/25 px-2.5 py-0.5 text-[0.65rem] uppercase tracking-widest text-mute">
      {label}
    </span>
  );
}
