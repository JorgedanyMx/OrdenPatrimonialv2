import Hero from "../components/Hero";
import Photo from "../components/Photo";
import AreasCarousel from "../components/AreasCarousel";
import SectionHeading from "../components/SectionHeading";
import LegalAdviceCta from "../components/LegalAdviceCta";
import { serviceIcons } from "../components/Icons";
import { aboutParagraphs, methodology, practiceAreas } from "../data/content";
import { img } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Inicio() {
  usePageTitle("Inicio");

  return (
    <>
      <Hero
        title="Orden Patrimonial"
        subhead="SERVICIO, EXPERIENCIA Y RESULTADOS"
        image={img("law-firm-18.jpg")}
        position="center right"
      />

      <section className="section" aria-labelledby="about-title">
        <div className="container">
          <SectionHeading id="about-title" align="center">
            Abogados comprometidos en su protección familiar y empresarial
          </SectionHeading>

          <div className="about-grid">
            <div className="about-photos">
              <Photo src={img("orden-patrimonial-14.jpg")} alt="Abogado atendiendo a un cliente" />
              <Photo src={img("orden-patrimonial-9.jpg")} alt="Abogado revisando documentos" />
            </div>
            <div className="about-text prose">
              {aboutParagraphs.map((p) => (
                <p key={p} dangerouslySetInnerHTML={{ __html: p }} />
              ))}
              <h3 className="areas-lead">Nos especializamos en las siguientes materias:</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Materias en las que nos especializamos">
        <AreasCarousel areas={practiceAreas} />
      </section>

      <section
        className="section photo-band"
        aria-labelledby="services-title"
        style={{ backgroundImage: `var(--band-overlay), url("${img("orden-patrimonial-12.jpg")}")` }}
      >
        <div className="container">
          <SectionHeading id="services-title" align="center">Nuestros servicios</SectionHeading>
          <ul className="method-grid">
            {methodology.map(({ title, icon }) => {
              const Icon = serviceIcons[icon];
              return (
                <li key={title}>
                  <Icon size={34} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{title}</h3>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <LegalAdviceCta />
    </>
  );
}
