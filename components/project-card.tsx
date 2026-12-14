import Link from "next/link";
import type { productProjects } from "@/lib/portfolio";

type ProductProject = (typeof productProjects)[number];

export function ProjectCard({ project }: { project: ProductProject }) {
  return (
    <article className="project-card">
      <Link className={`project-cover ${project.cover}`} href={`/product-design/${project.slug}`} aria-label={`Read about ${project.title}`}>
        <span className="cover-index">{project.index} / CASE STUDY</span>
        <span className="cover-mark">{project.mark}</span>
        <span className="cover-submark">{project.submark}</span>
        <span className="cover-open" aria-hidden="true">↗</span>
      </Link>
      <div className="project-card-meta">
        <div><p className="project-category">{project.category}</p><h3><Link href={`/product-design/${project.slug}`}>{project.title}</Link></h3></div>
        <Link className="text-arrow" href={`/product-design/${project.slug}`} aria-label={`Read about ${project.title}`}>↗</Link>
      </div>
      <p className="project-summary">{project.summary}</p>
    </article>
  );
}
