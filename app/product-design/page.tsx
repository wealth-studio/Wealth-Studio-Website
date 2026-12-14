import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProjectCard } from "@/components/project-card";
import { productProjects, profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Product Design",
  description: "Selected product design and UI/UX work by Temitope Alaketu, including OPTOB Ride, DEBIZ Food, and AJOCHAIN.",
  openGraph: { title: "Product Design — Temitope Alaketu", description: "Selected digital product and UI/UX design projects.", type: "website" },
};

export default function ProductDesignPage() {
  return <main id="main" className="portfolio-page">
    <PageIntro index="01" eyebrow="PRODUCT DESIGN" title={<>Digital products,<br /><span>thought through.</span></>} intro="I work across digital product design and UI/UX, shaping clear experiences around real needs. These selected case studies are hosted on Behance." />
    <section className="page-width portfolio-projects" aria-label="Selected product design projects">
      {productProjects.map((project) => <ProjectCard project={project} key={project.slug} />)}
    </section>
    <section className="portfolio-note page-width"><p>Explore more design work</p><a className="quiet-link" href={profile.behance} target="_blank" rel="noreferrer">View Wealth Studio on Behance <span aria-hidden="true">↗</span></a></section>
    <section className="discipline-next"><div className="page-width next-inner"><p className="eyebrow">A CONNECTED PRACTICE</p><p>Product thinking carries into the way I build software and approach project delivery.</p><a href="/software-development">Next: Web &amp; Software Development <span aria-hidden="true">↗</span></a></div></section>
  </main>;
}
