import { motion } from "framer-motion";
import { Section } from "./Section";
import { ArrowUpRight, BookOpen } from "lucide-react";

const articles = [
  {
    category: "Kubernetes",
    title: "Production-grade Kubernetes deployments on EKS",
    excerpt:
      "Patterns for rolling updates, readiness probes, HPA, and zero-downtime releases.",
  },
  {
    category: "AWS",
    title: "Automating AWS infrastructure with Terraform modules",
    excerpt:
      "How to structure reusable Terraform modules across dev, staging, and prod.",
  },
  {
    category: "CI/CD",
    title: "CI/CD best practices for fast, safe releases",
    excerpt:
      "Build caching, ephemeral environments, automated rollbacks, and approvals.",
  },
  {
    category: "DevOps",
    title: "Troubleshooting DevOps incidents like an SRE",
    excerpt:
      "A practical playbook for triage, observability, and post-incident review.",
  },
];

export function Articles() {
  return (
    <Section
      id="articles"
      eyebrow="Featured Articles"
      title="Writing & notes."
      description="Selected writing on Kubernetes, AWS automation, CI/CD, and DevOps troubleshooting."
    >
      <div className="grid md:grid-cols-2 gap-4">
        {articles.map((a, i) => (
          <motion.a
            key={a.title}
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            className="group glass rounded-2xl p-6 flex gap-4 hover:border-primary/30 hover:shadow-glow transition-all duration-300"
          >
            <div className="h-11 w-11 shrink-0 rounded-xl bg-gradient-primary/15 border border-primary/30 text-primary flex items-center justify-center">
              <BookOpen size={18} />
            </div>
            <div className="flex-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-primary mb-1">
                {a.category}
              </p>
              <h3 className="font-semibold group-hover:text-primary transition">
                {a.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                {a.excerpt}
              </p>
            </div>
            <ArrowUpRight
              size={18}
              className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition"
            />
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
