import { motion } from "framer-motion";
import { Section } from "./Section";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "CI/CD Pipeline Automation",
    description:
      "End-to-end pipeline using Jenkins and GitHub Actions to build, test, and deploy microservices with automated rollbacks and approval gates.",
    tech: ["Jenkins", "GitHub Actions", "Docker", "AWS"],
    github: "https://github.com/Karthickraja31",
  },
  {
    title: "Kubernetes Deployment Automation",
    description:
      "Automated deployment workflows for EKS using Helm, GitOps, and blue/green strategies for zero-downtime releases.",
    tech: ["Kubernetes", "EKS", "Helm", "ArgoCD"],
    github: "https://github.com/Karthickraja31",
  },
  {
    title: "AWS Infrastructure with Terraform",
    description:
      "Modular Terraform stack provisioning VPCs, EKS, RDS, IAM, and observability — fully reproducible across environments.",
    tech: ["Terraform", "AWS", "VPC", "RDS"],
    github: "https://github.com/Karthickraja31",
  },
  {
    title: "Monitoring & Logging Implementation",
    description:
      "Production observability stack with Prometheus, Grafana dashboards, alerting rules, and centralized log aggregation.",
    tech: ["Prometheus", "Grafana", "CloudWatch", "Loki"],
    github: "https://github.com/Karthickraja31",
  },
  {
    title: "Docker Containerization",
    description:
      "Containerized legacy services with multi-stage builds, hardened images, and registry workflows integrated into CI.",
    tech: ["Docker", "ECR", "Buildx", "Bash"],
    github: "https://github.com/Karthickraja31",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work."
      description="A few production-grade DevOps projects spanning automation, infrastructure, and observability."
    >
      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: (i % 2) * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative glass rounded-2xl p-6 flex flex-col transition-all duration-300 hover:border-primary/40 hover:shadow-glow"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-lg font-semibold tracking-tight group-hover:text-primary transition">
                {p.title}
              </h3>
              <div className="flex gap-2 text-muted-foreground">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground transition"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
              {p.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-mono px-2 py-1 rounded-md bg-primary/10 text-primary border border-primary/20"
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:gap-2.5 transition-all"
            >
              View on GitHub <ExternalLink size={12} />
            </a>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
