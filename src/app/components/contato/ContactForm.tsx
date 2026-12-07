"use client";

import { type FormEvent, useState } from "react";
import { FiSend } from "react-icons/fi";
import { contact } from "@/data/profile";

export default function ContactForm() {
  const [draftOpened, setDraftOpened] = useState(false);

  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name")).trim();
    const email = String(fields.get("email")).trim();
    const message = String(fields.get("message")).trim();
    const subject = encodeURIComponent("Contato pelo portfólio — " + name);
    const body = encodeURIComponent(["Nome: " + name, "E-mail: " + email, "", message.replace(/\r?\n/g, "\r\n")].join("\r\n"));

    setDraftOpened(true);
    window.location.href = "mailto:" + contact.email + "?subject=" + subject + "&body=" + body;
  }

  return (
    <form className="contact-form" action={"mailto:" + contact.email} method="post" encType="text/plain" onSubmit={openEmailDraft} data-scroll-reveal="right">
      <div className="contact-fields">
        <label>
          <span className="eyebrow">Nome</span>
          <input name="name" type="text" autoComplete="name" placeholder="Seu nome" maxLength={100} required />
        </label>
        <label>
          <span className="eyebrow">E-mail</span>
          <input name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com" maxLength={254} required />
        </label>
      </div>
      <label>
        <span className="eyebrow">Mensagem</span>
        <textarea name="message" rows={4} placeholder="Conte um pouco sobre a vaga ou o projeto." maxLength={1500} required />
      </label>
      <div className="form-actions">
        <button className="button button-primary" type="submit">Abrir no e-mail <FiSend aria-hidden="true" /></button>
        <p className="body-muted" role="status">
          {draftOpened ? "Finalize o envio no seu aplicativo de e-mail." : "O formulário prepara um rascunho no seu aplicativo de e-mail."}
        </p>
      </div>
    </form>
  );
}
