import Hero from "../components/Hero";
import ContactForm from "../components/ContactForm";
import ContactDetails from "../components/ContactDetails";
import OfficeMaps from "../components/OfficeMaps";
import SectionHeading from "../components/SectionHeading";
import { SUBHEAD, img } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Contacto() {
  usePageTitle("Contacto");

  return (
    <>
      <Hero title="Contacto" subhead={SUBHEAD} image={img("law-firm-27.jpg")} position="top right" />

      <section className="section" aria-labelledby="contact-title">
        <div className="container">
          <div className="contact-intro">
            <SectionHeading id="contact-title">Asesoría legal las 24 horas</SectionHeading>
            <div className="prose">
              <p>
                En <strong>Orden Patrimonial</strong> estamos <strong>comprometidos con nuestros clientes</strong>,
                por lo que le brindamos atención <strong>24/7</strong>.
              </p>
              <p>
                Consúltenos por WhatsApp, llamada o correo electrónico; nuestros especialistas están listos
                para asesorarle y representarle jurídicamente.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="section section-alt" aria-label="Datos de contacto">
        <div className="container">
          <ContactDetails headings />
        </div>
      </section>

      <section className="section" aria-label="Mapas de ubicación">
        <div className="container">
          <OfficeMaps wide />
        </div>
      </section>
    </>
  );
}
