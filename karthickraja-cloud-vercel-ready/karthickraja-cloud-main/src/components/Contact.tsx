import { motion } from "framer-motion";
import { Section } from "./Section";
import { Github, Linkedin, Mail, MapPin, Phone, Send, Twitter } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

const EMAIL = "karthickrajau31@gmail.com";
const PHONE = "+91 80720 22684";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const data = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      message: String(form.get("message") || ""),
    };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      setStatus("err");
      return;
    }
    setStatus("sending");
    const subject = encodeURIComponent(`Portfolio inquiry from ${parsed.data.name}`);
    const body = encodeURIComponent(
      `${parsed.data.message}\n\n— ${parsed.data.name} (${parsed.data.email})`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setTimeout(() => setStatus("ok"), 400);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something reliable."
      description="Open to DevOps, Cloud, Platform, and SRE roles. Reach out — I usually reply within a day."
    >
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-strong rounded-2xl p-7 space-y-5"
        >
          <h3 className="font-semibold text-lg">Get in touch</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/30 text-primary flex items-center justify-center">
                <Mail size={16} />
              </span>
              <a href={`mailto:${EMAIL}`} className="hover:text-primary transition">
                {EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/30 text-primary flex items-center justify-center">
                <Phone size={16} />
              </span>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:text-primary transition">
                {PHONE}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/30 text-primary flex items-center justify-center">
                <MapPin size={16} />
              </span>
              Chennai, India
            </li>
          </ul>

          <div className="pt-4 border-t border-border/60">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
              Connect
            </p>
            <div className="flex gap-2">
              {[
                { icon: Linkedin, href: "https://www.linkedin.com/in/karthickraja31", label: "LinkedIn" },
                { icon: Github, href: "https://github.com/Karthickraja31", label: "GitHub" },
                { icon: Twitter, href: "https://twitter.com/", label: "Twitter" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="h-10 w-10 rounded-xl glass flex items-center justify-center hover:border-primary/40 hover:text-primary transition"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-strong rounded-2xl p-7 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" name="name" placeholder="Jane Recruiter" />
            <Field label="Email" name="email" type="email" placeholder="jane@company.com" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
              Message
            </label>
            <textarea
              name="message"
              rows={5}
              required
              maxLength={1000}
              placeholder="Tell me about the role or project…"
              className="w-full rounded-xl bg-input/40 border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-ring transition resize-none"
            />
          </div>

          {status === "err" && error && (
            <p className="text-xs text-destructive">{error}</p>
          )}
          {status === "ok" && (
            <p className="text-xs text-primary">Opening your email client…</p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-90 transition disabled:opacity-60"
          >
            <Send size={16} />
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({
  label, name, type = "text", placeholder,
}: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required
        maxLength={255}
        placeholder={placeholder}
        className="w-full rounded-xl bg-input/40 border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-ring transition"
      />
    </div>
  );
}
