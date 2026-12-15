import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Temitope Alaketu about product design, software development, and quantity surveying opportunities.",
  openGraph: { title: "Contact — Temitope Alaketu", description: "Discuss a project or collaboration with Temitope Alaketu.", type: "website" },
};

export default function ContactPage() {
  return <main id="main" className="portfolio-page contact-page">
    <PageIntro index="05" eyebrow="CONTACT" title={<>Let’s talk about<br /><span>what you’re working on.</span></>} intro="Have a product to shape, software to build, or a construction project to plan? Send a note and I’ll get back to you." />
    <section className="contact-page-layout page-width">
      <aside className="contact-details"><p className="eyebrow">DIRECT CONTACT</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<span aria-hidden="true">↗</span></a><a href={`tel:${profile.phone}`}>+234 810 104 3810</a><a href="tel:+23409152765622">+234 091 527 65622</a><a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a><span className="contact-location">Based in {profile.location}</span><div className="contact-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.behance} target="_blank" rel="noreferrer">Behance ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></aside>
      <div className="contact-form-panel"><p className="eyebrow">SEND AN ENQUIRY</p><ContactForm /></div>
    </section>
    <p className="contact-response-note page-width">The form is validated and protected against spam. Submissions are stored privately and sent to Wealth Studio.</p>
  </main>;
}
