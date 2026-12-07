import { FiArrowUpRight } from "react-icons/fi";
import { contact } from "@/data/profile";
import ContactForm from "./ContactForm";

const channels = [
  { name: "GitHub", url: contact.github },
  { name: "LinkedIn", url: contact.linkedin },
  { name: "WhatsApp", url: contact.whatsapp },
];

export default function ContactSection() {
  return (
    <section id="contato" className="page-section contact-section" aria-labelledby="titulo-contato">
      <div className="shell contact-grid">
        <div className="contact-copy" data-scroll-reveal>
          <p className="eyebrow section-label">Contato</p>
          <h2 id="titulo-contato">Vamos conversar.</h2>
          <p className="body-muted">Estou aberto a oportunidades em desenvolvimento full stack e a projetos de sites, aplicações web e integrações.</p>
          <div className="contact-channels">
            <div>
              <p className="eyebrow">E-mail profissional</p>
              <a className="contact-email" href={"mailto:" + contact.email}>{contact.email}</a>
            </div>
            <ul className="contact-links">
              {channels.map(({ name, url }) => (
                <li key={name}><a className="text-link" href={url} target="_blank" rel="noreferrer">{name} <FiArrowUpRight aria-hidden="true" /></a></li>
              ))}
            </ul>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
