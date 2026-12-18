import Hero from "../components/Hero";
import Photo from "../components/Photo";
import LegalAdviceCta from "../components/LegalAdviceCta";
import { serviceCards } from "../data/content";
import { SUBHEAD, img } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Servicios() {
  usePageTitle("Servicios");

  return (
    <>
      <Hero
        title="Servicios"
        subhead={SUBHEAD}
        image={img("orden-patrimonial-112.jpg")}
        position="center right"
      />

      <section className="section" aria-label="Servicios que ofrecemos">
        <div className="container">
          <ul className="service-grid">
            {serviceCards.map((card) => (
              <li key={card.title}>
                <Photo src={img(card.image)} alt={card.alt} />
                <h3>{card.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LegalAdviceCta />
    </>
  );
}
