import { motion } from "framer-motion";
import { Section } from "./Section";
import {
  Cloud, GitBranch, Boxes, Container, Settings, Activity, Code2,
} from "lucide-react";

const groups = [
  {
    icon: Cloud,
    title: "Cloud (AWS)",
    items: ["EC2", "S3", "RDS", "IAM", "Lambda", "CloudFront", "Route53", "VPC"],
  },
  {
    icon: GitBranch,
    title: "CI / CD",
    items: ["Jenkins", "GitHub Actions", "GitLab CI", "AWS CodePipeline", "AWS CodeBuild"],
  },
  {
    icon: Boxes,
    title: "Infrastructure as Code",
    items: ["Terraform", "CloudFormation"],
  },
  {
    icon: Container,
    title: "Containers & Orchestration",
    items: ["Docker", "Kubernetes", "Amazon EKS"],
  },
  {
    icon: Settings,
    title: "Configuration Management",
    items: ["Ansible", "Chef"],
  },
  {
    icon: Activity,
    title: "Monitoring & Observability",
    items: ["Prometheus", "Grafana", "CloudWatch"],
  },
  {
    icon: Code2,
    title: "Programming & Scripting",
    items: ["Python", "Bash"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I use to ship reliable systems."
      description="A pragmatic toolkit covering cloud infrastructure, automation, containers, and observability."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="group glass rounded-2xl p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-glow"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-gradient-primary/15 border border-primary/30 text-primary flex items-center justify-center">
                <g.icon size={18} />
              </div>
              <h3 className="font-semibold">{g.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted/60 text-muted-foreground border border-border/60 group-hover:text-foreground transition"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
