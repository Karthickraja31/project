import { motion } from "framer-motion";
import { Section } from "./Section";
import { Briefcase, GraduationCap, MapPin, Rocket } from "lucide-react";

const facts = [
  { icon: MapPin, label: "Location", value: "Chennai, India" },
  { icon: GraduationCap, label: "Education", value: "B.Sc Computer Science" },
  { icon: Briefcase, label: "Currently", value: "Box Ventures Pvt Ltd" },
  { icon: Rocket, label: "Experience", value: "2.8+ years" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Engineering reliable cloud platforms."
      description="DevOps engineer with hands-on experience building production-grade systems across AWS, Kubernetes, and Terraform — focused on automation, observability, and reliability."
    >
      <div className="grid lg:grid-cols-[300px_1fr] gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl glass-strong overflow-hidden flex items-center justify-center text-7xl font-display font-bold text-gradient shadow-elegant">
            KR
          </div>
          <div className="absolute -inset-2 rounded-3xl bg-gradient-primary opacity-15 blur-2xl -z-10" />
        </motion.div>

        <div>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I'm Karthick Raja, a DevOps & Cloud Engineer based in Chennai. I work
              across the full delivery lifecycle — from designing AWS infrastructure
              with Terraform, to operating Kubernetes clusters, to automating CI/CD
              pipelines that ship code safely and quickly.
            </p>
            <p>
              At Box Ventures, I've built monitoring and alerting stacks, hardened
              production systems, and automated repetitive operations so engineering
              teams can focus on building. I care deeply about reliability,
              observability, and well-paved roads.
            </p>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            {facts.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass rounded-2xl p-4 flex items-center gap-3"
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                  <f.icon size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {f.label}
                  </p>
                  <p className="text-sm font-medium text-foreground">{f.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
