import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-10 mt-10">
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} Karthick Raja · Built with React, Framer Motion & Three.js
        </p>
        <div className="flex gap-3">
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/karthickraja31" target="_blank" rel="noreferrer" className="hover:text-primary transition"><Linkedin size={16} /></a>
          <a aria-label="GitHub" href="https://github.com/Karthickraja31" target="_blank" rel="noreferrer" className="hover:text-primary transition"><Github size={16} /></a>
          <a aria-label="Twitter" href="https://twitter.com/" target="_blank" rel="noreferrer" className="hover:text-primary transition"><Twitter size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
