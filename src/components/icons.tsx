import { Github, Instagram, Linkedin, Send, Youtube, type LucideProps } from "lucide-react";
import type { SocialKey } from "../data/site";

const X = (p: LucideProps) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 24} height={p.size ?? 24} fill="currentColor" aria-hidden="true" className={p.className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const Medium = (p: LucideProps) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 24} height={p.size ?? 24} fill="currentColor" aria-hidden="true" className={p.className}>
    <ellipse cx="6.8" cy="12" rx="5.3" ry="5.6" />
    <ellipse cx="16.2" cy="12" rx="2.6" ry="5.2" />
    <ellipse cx="21.2" cy="12" rx="0.9" ry="4.6" />
  </svg>
);

export const socialIcons: Record<SocialKey, (p: LucideProps) => React.ReactElement> = {
  linkedin: (p) => <Linkedin {...p} />,
  github: (p) => <Github {...p} />,
  instagram: (p) => <Instagram {...p} />,
  x: X,
  medium: Medium,
  youtube: (p) => <Youtube {...p} />,
  telegram: (p) => <Send {...p} />,
};
