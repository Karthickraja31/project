import { motion } from "framer-motion";
import { Section } from "./Section";
import { Github, Code2, Trophy } from "lucide-react";

const profiles = [
  {
    icon: Github,
    name: "GitHub",
    handle: "@Karthickraja31",
    href: "https://github.com/Karthickraja31",
  },
  {
    icon: Code2,
    name: "LeetCode",
    handle: "Problem solving",
    href: "https://leetcode.com/",
  },
  {
    icon: Trophy,
    name: "HackerRank",
    handle: "Skills certified",
    href: "https://www.hackerrank.com/",
  },
];

export function CodingProfiles() {
  return (
    <Section
      id="coding"
      eyebrow="Coding Profiles"
      title="Where I build & practice."
    >
      <div className="grid sm:grid-cols-3 gap-4">
        {profiles.map((p, i) => (
          <motion.a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="group glass rounded-2xl p-6 flex items-center gap-4 hover:border-primary/40 hover:shadow-glow transition-all"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-primary/20 border border-primary/30 text-primary flex items-center justify-center">
              <p.icon size={20} />
            </div>
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-muted-foreground font-mono">
                {p.handle}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
