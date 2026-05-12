import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Articles } from "@/components/Articles";
import { CodingProfiles } from "@/components/CodingProfiles";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karthick Raja — DevOps & Cloud Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Karthick Raja — DevOps Engineer, Cloud Engineer, and SRE specializing in AWS, Kubernetes, Terraform, and CI/CD automation.",
      },
      { property: "og:title", content: "Karthick Raja — DevOps & Cloud Engineer" },
      {
        property: "og:description",
        content:
          "Scalable cloud infrastructure, automated deployments, and reliable production systems. AWS · Kubernetes · Terraform · CI/CD.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Articles />
      <CodingProfiles />
      <Contact />
      <Footer />
    </main>
  );
}
