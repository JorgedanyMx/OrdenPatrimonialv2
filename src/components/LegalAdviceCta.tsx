import ContactDetails from "./ContactDetails";
import OfficeMaps from "./OfficeMaps";
import { img } from "../data/site";

/** Sección "Asesoría legal las 24 horas" (aparece en Inicio y Servicios). */
export default function LegalAdviceCta() {
  return (
    <section
      className="section cta-section"
      aria-labelledby="cta-title"
      style={{ backgroundImage: `var(--cta-overlay), url("${img("orden-patrimonial-6.jpg")}")` }}
    >
      <div className="container cta-grid">
        <div className="cta-copy">
          <h2 id="cta-title">Asesoría legal las 24 horas</h2>
          <span className="divider" aria-hidden="true" />
          <p>
            En <strong>Orden Patrimonial</strong> estamos <strong>comprometidos con nuestros clientes</strong>,
            por lo que le brindamos atención <strong>24/7</strong>.
          </p>
          <p>
            Consúltenos por WhatsApp, llamada o correo electrónico; nuestros especialistas están listos
            para asesorarle y representarle jurídicamente.
          </p>
          <ContactDetails />
        </div>
        <OfficeMaps />
      </div>
    </section>
  );
}
