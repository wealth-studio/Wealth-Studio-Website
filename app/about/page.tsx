import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageIntro } from "@/components/page-intro";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Temitope Alaketu: a product designer, web and software developer, and quantity surveyor based in Nigeria.",
  openGraph: { title: "About Temitope Alaketu", description: "A multidisciplinary professional working across design, technology, and construction.", type: "profile" },
};

export default function AboutPage() {
  return <main id="main" className="portfolio-page about-page">
    <PageIntro index="04" eyebrow="ABOUT TEMITOPE" title={<>One perspective.<br /><span>Three disciplines.</span></>} intro="I’m Temitope Alaketu, a multidisciplinary professional combining product design, software development, and quantity surveying to solve practical problems." />
    <section className="about-profile page-width">
      <figure className="about-portrait"><Image src="/images/ALAKETU%20TEMITOPE.png" alt="Portrait of Temitope Alaketu" fill sizes="(max-width: 760px) 90vw, 38vw" /><figcaption>TEMITOPE ALAKETU / NIGERIA</figcaption></figure>
      <div className="about-profile-copy"><p className="eyebrow">A PRACTICAL, CURIOUS PRACTICE</p><h2>From a digital interface<br />to a construction project.</h2><p>I enjoy transforming ideas into practical solutions. That can mean designing a clear user experience, developing a functional web application, or supporting a construction project with measurement, cost planning, and project management.</p><p>These areas share a focus on understanding the problem, making thoughtful decisions, and paying attention to how a solution works in practice.</p><p>I value functionality, usability, creativity, problem-solving, and continuous learning.</p><div className="about-links"><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.behance} target="_blank" rel="noreferrer">Behance ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></div>
    </section>
    <section className="about-disciplines"><div className="page-width about-disciplines-inner"><p className="eyebrow">HOW I WORK</p><div className="approach-grid"><article><span>01 / DESIGN</span><h3>Make the experience clear.</h3><p>Focus on usability and thoughtful product decisions.</p></article><article><span>02 / DEVELOPMENT</span><h3>Make the solution work.</h3><p>Carry product thinking through to practical software.</p></article><article><span>03 / QUANTITY SURVEYING</span><h3>Keep scope in view.</h3><p>Apply measurement and cost planning to project decisions.</p></article></div></div></section>
    <section className="about-availability page-width"><div><p className="eyebrow">CURRENTLY OPEN TO</p><h2>Good work with<br />good people.</h2></div><div><p>{profile.availability}</p><Link className="button button-navy" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
