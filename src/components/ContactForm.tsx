import { useState, type FormEvent } from "react";
import { SITE } from "../data/site";

/**
 * Formulario de contacto.
 * Sin servidor propio, al enviar abre el correo del usuario con el mensaje listo.
 * Para envío directo, reemplace handleSubmit por una llamada a Formspree, EmailJS o su API.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Consulta desde el sitio web - ${name}`);
    const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\n${message}`);
    window.location.href = `mailto:${SITE.contactFormTo}?subject=${subject}&body=${body}`;

    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>Consulta por correo electrónico</h2>
      <span className="divider" aria-hidden="true" />

      <label htmlFor="cf-name">Nombre</label>
      <input id="cf-name" name="name" type="text" autoComplete="name" required />

      <label htmlFor="cf-email">Correo</label>
      <input id="cf-email" name="email" type="email" autoComplete="email" required />

      <label htmlFor="cf-message">Mensaje</label>
      <textarea id="cf-message" name="message" rows={6} required />

      <button className="btn" type="submit">Enviar consulta</button>

      <p className="form-status" role="status" aria-live="polite">
        {sent && "Gracias. Se abrió su aplicación de correo con el mensaje listo para enviar."}
      </p>
    </form>
  );
}
