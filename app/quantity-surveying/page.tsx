import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Quantity Surveying",
  description: "Quantity surveying practice of Temitope Alaketu in Nigeria, focused on accurate measurement, cost planning, and project management.",
  openGraph: { title: "Quantity Surveying — Temitope Alaketu", description: "Measurement, cost planning, and project management for the built environment.", type: "website" },
};

const services = [
  { number: "01", title: "Measurement & quantification", text: "Accurate measurement to help establish and communicate project scope." },
  { number: "02", title: "Cost planning", text: "Practical cost planning to support informed project decisions." },
  { number: "03", title: "Project management", text: "Organised support that keeps project requirements and delivery in view." },
];

export default function QuantitySurveyingPage() {
  return <main id="main" className="portfolio-page">
    <PageIntro index="03" eyebrow="QUANTITY SURVEYING" title={<>Grounded in scope.<br /><span>Measured with care.</span></>} intro="I bring quantity surveying knowledge to construction projects through accurate measurement, cost planning, and project management." />
    <section className="qs-practice page-width">
      <div className="qs-statement"><p className="eyebrow">A PRACTICAL APPROACH</p><h2>Good project decisions<br />start with clear information.</h2><p>My work connects the detail of measurement and cost planning with a wider view of project management and delivery.</p></div>
      <div className="qs-services" aria-label="Quantity surveying areas of practice">{services.map((service) => <article className="qs-service" key={service.number}><span>{service.number}</span><div><h3>{service.title}</h3><p>{service.text}</p></div><b aria-hidden="true">↗</b></article>)}</div>
    </section>
    <section className="qs-projects">
      <div className="page-width qs-projects-inner"><div><p className="eyebrow">PROJECT EXPERIENCE</p><h2>Project case studies<br /><span>will be added here.</span></h2></div><div><p>Specific construction project details, responsibilities, and images have not yet been supplied. This section is ready for verified case studies when they are available.</p><a className="text-arrow-link" href={`mailto:${profile.email}?subject=Quantity%20surveying%20enquiry`}>Discuss a project <span aria-hidden="true">↗</span></a></div></div>
    </section>
    <section className="qs-skills page-width"><p className="eyebrow">AREAS OF PRACTICE</p><div className="qs-skill-list"><span>Measurement</span><span>Quantification</span><span>Cost planning</span><span>Project management</span><span>Construction project support</span></div></section>
  </main>;
}
