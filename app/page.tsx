import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { profile, disciplines, productProjects, softwareProject } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Temitope Alaketu — Product Designer, Developer & Quantity Surveyor",
  description: "The portfolio of Temitope Alaketu: product design, web and software development, and quantity surveying in Nigeria.",
  openGraph: { title: "Temitope Alaketu — Wealth Studio", description: "Product design, practical software, and quantity surveying.", type: "website" },
};

export default function HomePage() {
  return <main id="main">
    <section className="home-hero page-width" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="availability-dot" />INDEPENDENT PROFESSIONAL <span className="eyebrow-divider">/</span> {profile.location.toUpperCase()}</p>
        <p className="hero-pretitle">TEMITOPE ALAKETU</p>
        <h1 id="hero-title">Designing with purpose.<br /><span>Building for use.</span></h1>
        <p className="hero-disciplines">Product Designer <i /> Web &amp; Software Developer <i /> Quantity Surveyor</p>
        <p className="hero-description">I design digital experiences, develop practical software solutions, and apply quantity surveying knowledge to real-world projects.</p>
        <div className="hero-actions"><Link className="button button-navy" href="/product-design">Explore selected work <span aria-hidden="true">↗</span></Link><Link className="quiet-link" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link></div>
        <p className="hero-availability">Available for freelance work, remote opportunities and collaborations</p>
      </div>
      <div className="portrait-frame">
        <div className="portrait-mat" />
        <Image className="portrait-image" src="/images/ALAKETU%20TEMITOPE.png" alt="Temitope Alaketu, Product Designer, Software Developer and Quantity Surveyor" fill priority sizes="(max-width: 760px) 82vw, 40vw" />
        <span className="portrait-caption">TEMITOPE ALAKETU <span>·</span> NIGERIA</span>
        <span className="portrait-index" aria-hidden="true">WS—01</span>
      </div>
      <div className="hero-footnote"><span>A MULTIDISCIPLINARY PRACTICE</span><span>SCROLL TO EXPLORE <b aria-hidden="true">↓</b></span></div>
    </section>

    <section className="discipline-section section-pad" aria-labelledby="practice-title">
      <div className="page-width">
        <div className="section-heading"><div><p className="eyebrow">01 / AREAS OF PRACTICE</p><h2 id="practice-title">Three disciplines.<br /><span>One practical point of view.</span></h2></div><p className="section-intro">Different tools, connected by a shared focus: making useful ideas work in the real world.</p></div>
        <div className="discipline-list">
          {disciplines.map((discipline) => <Link className="discipline-row" href={discipline.href} key={discipline.number}>
            <span className="discipline-number">{discipline.number}</span><div className="discipline-main"><h3>{discipline.name}</h3><p>{discipline.short}</p></div><span className="discipline-cta">{discipline.label}</span><span className="discipline-arrow" aria-hidden="true">↗</span>
          </Link>)}
        </div>
      </div>
    </section>

    <section className="selected-section section-pad page-width" aria-labelledby="selected-title">
      <div className="section-heading"><div><p className="eyebrow">02 / SELECTED WORK</p><h2 id="selected-title">Ideas, put into practice.</h2></div><Link className="quiet-link" href="/product-design">Browse product design <span aria-hidden="true">↗</span></Link></div>
      <div className="home-project-grid">
        {productProjects.slice(0, 2).map((project) => <ProjectCard project={project} key={project.slug} />)}
        <article className="development-feature">
          <Link className="development-cover" href="/software-development" aria-label="Explore the Wealth Studio portfolio software project">
            <span className="browser-top"><i /><i /><i /><b>wealth-studio-website.vercel.app</b></span>
            <span className="browser-content"><small>WEALTH STUDIO / PERSONAL PORTFOLIO</small><strong>Design.<br />Build.<br />Deliver.</strong><span>PRODUCT · SOFTWARE · CONSTRUCTION</span></span>
            <span className="cover-index">WEB APPLICATION · 2026</span>
          </Link>
          <div className="project-card-meta"><div><p className="project-category">{softwareProject.category}</p><h3><Link href="/software-development">Wealth Studio Portfolio</Link></h3></div><Link className="text-arrow" href="/software-development" aria-label="Explore the development portfolio">↗</Link></div>
          <p className="project-summary">A personal portfolio with a private contact inbox.</p>
        </article>
      </div>
      <div className="selected-footer"><span>More case studies and project details on Behance.</span><a className="quiet-link" href={profile.behance} target="_blank" rel="noreferrer">Visit my Behance <span aria-hidden="true">↗</span></a></div>
    </section>

    <section className="qs-preview-section" aria-labelledby="qs-preview-title"><div className="page-width qs-preview">
      <div><p className="eyebrow">03 / QUANTITY SURVEYING</p><h2 id="qs-preview-title">Clarity in scope.<br /><span>Care in the details.</span></h2></div>
      <div className="qs-preview-copy"><p>My quantity surveying practice centres on accurate measurement, cost planning, and project management. I bring a grounded view of project scope and delivery to this work.</p><Link className="button button-outline" href="/quantity-surveying">Explore quantity surveying <span aria-hidden="true">↗</span></Link></div>
      <div className="qs-stamp" aria-hidden="true"><span>MEASURE</span><b>·</b><span>PLAN</span><b>·</b><span>DELIVER</span></div>
    </div></section>

    <section className="about-preview section-pad page-width" aria-labelledby="about-preview-title">
      <div className="about-preview-label"><p className="eyebrow">04 / ABOUT</p><span>WEALTH STUDIO<br />BY TEMITOPE ALAKETU</span></div>
      <div className="about-preview-copy"><h2 id="about-preview-title">Curiosity across disciplines.<br /><span>Care in how things work.</span></h2><p>I’m a multidisciplinary professional interested in useful solutions, thoughtful experiences, and practical delivery. My work moves between digital products, software, and construction cost management.</p><Link className="quiet-link" href="/about">A little more about me <span aria-hidden="true">↗</span></Link></div>
    </section>

    <section className="contact-cta"><div className="page-width contact-cta-inner"><div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let’s make it<br /><span>useful in the world.</span></h2></div><div><p>For product design, web development, quantity surveying, or a conversation about working together.</p><Link className="button button-light" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link></div></div></section>
  </main>;
}
