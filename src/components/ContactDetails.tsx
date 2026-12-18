import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "../data/site";

/** Teléfono, correo y oficinas. Se reutiliza en la sección de asesoría y en Contacto. */
export default function ContactDetails({ headings = false }: { headings?: boolean }) {
  return (
    <ul className="contact-list">
      <li>
        <Phone size={24} aria-hidden="true" />
        <div>
          {headings && <h3>Teléfono</h3>}
          <a href={`tel:+52${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a>
        </div>
      </li>
      <li>
        <Mail size={24} aria-hidden="true" />
        <div>
          {headings && <h3>Correo</h3>}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </li>
      <li>
        <MapPin size={24} aria-hidden="true" />
        <div>
          {headings && <h3>Ubicación</h3>}
          {SITE.offices.map((o) => (
            <p key={o.region}>
              <strong>{o.region}</strong>
              <br />
              {o.address}
            </p>
          ))}
        </div>
      </li>
    </ul>
  );
}
