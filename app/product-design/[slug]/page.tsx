import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productProjects } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return productProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = productProjects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary, openGraph: { title: `${project.title} — Temitope Alaketu`, description: project.summary, type: "article" } };
}

export default async function ProductProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = productProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  return <main id="main" className="project-detail-page">
    <section className="project-detail-hero page-width">
      <Link className="back-link" href="/product-design">← All product design work</Link>
      <p className="eyebrow"><span>{project.index}</span> / {project.category.toUpperCase()}</p>
      <h1>{project.title}</h1>
      <p className="project-detail-lede">{project.summary}</p>
      <div className={`project-cover project-detail-cover ${project.cover}`} aria-label={`${project.title} project cover`}>
        <span className="cover-index">WEALTH STUDIO / SELECTED WORK</span><span className="cover-mark">{project.mark}</span><span className="cover-submark">{project.submark}</span>
      </div>
    </section>
    <section className="project-detail-content page-width">
      <div><p className="eyebrow">ABOUT THE PROJECT</p><h2>A digital product<br />design exploration.</h2></div>
      <div><p>{project.detail}</p><p className="project-detail-meta"><span>DISCIPLINE</span><b>{project.discipline}</b></p><p className="project-detail-meta"><span>PROJECT TYPE</span><b>{project.category}</b></p><a className="button button-navy" href={project.caseStudy} target="_blank" rel="noreferrer">Open Behance case study <span aria-hidden="true">↗</span></a></div>
    </section>
    <section className="case-study-note page-width"><p>The original project presentation contains the detailed screens and process. This portfolio entry reflects the project information currently available.</p></section>
  </main>;
}
