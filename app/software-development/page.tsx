import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { softwareProject } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Web & Software Development",
  description: "Web and software development portfolio of Temitope Alaketu, including the Wealth Studio portfolio and private inquiry inbox.",
  openGraph: { title: "Web & Software Development — Temitope Alaketu", description: "Practical web and software development projects.", type: "website" },
};

export default function SoftwareDevelopmentPage() {
  return <main id="main" className="portfolio-page">
    <PageIntro index="02" eyebrow="WEB & SOFTWARE DEVELOPMENT" title={<>Practical ideas,<br /><span>made functional.</span></>} intro="I develop web and software solutions with usability and implementation in view. This section currently features a verified personal web application." />
    <section className="page-width software-project" aria-labelledby="software-project-title">
      <div className="software-browser">
        <div className="browser-top"><i /><i /><i /><span>wealth-studio-website.vercel.app</span></div>
        <div className="browser-preview"><span>WEALTH STUDIO / PORTFOLIO</span><strong>Design.<br />Build.<br />Deliver.</strong><small>PRODUCT · SOFTWARE · CONSTRUCTION</small><b>01 — PERSONAL WEB APPLICATION</b></div>
      </div>
      <div className="software-copy">
        <p className="eyebrow">PERSONAL PROJECT / WEB APPLICATION</p>
        <h2 id="software-project-title">{softwareProject.title}</h2>
        <p className="software-summary">{softwareProject.summary}</p>
        <div className="software-facts">
          <div><span>THE NEED</span><p>{softwareProject.problem}</p></div>
          <div><span>PROJECT</span><p>{softwareProject.contribution}</p></div>
          <div><span>TECHNOLOGIES</span><div className="tech-list">{softwareProject.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
        </div>
        <div className="software-links"><a className="text-arrow-link" href={softwareProject.live} target="_blank" rel="noreferrer">Visit the live website <span aria-hidden="true">↗</span></a><a className="text-arrow-link" href={softwareProject.repository} target="_blank" rel="noreferrer">View the GitHub repository <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>
    <section className="software-future page-width"><p className="eyebrow">MORE DEVELOPMENT WORK</p><p>Additional websites and software projects can be added here as their details, screenshots, and live links are ready.</p></section>
    <section className="discipline-next"><div className="page-width next-inner"><p className="eyebrow">A CONNECTED PRACTICE</p><p>Software can make an idea work. Quantity surveying helps keep project scope and delivery grounded.</p><Link href="/quantity-surveying">Next: Quantity Surveying <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
