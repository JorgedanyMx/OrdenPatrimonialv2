import type { CSSProperties } from "react";
import { SITE } from "../data/site";

interface Props {
  title: string;
  subhead: string;
  image: string;
  position?: string;
}

export default function Hero({ title, subhead, image, position = "center" }: Props) {
  const style: CSSProperties = {
    backgroundImage: `var(--hero-overlay), url("${image}")`,
    backgroundPosition: `center, ${position}`,
  };

  return (
    <section className="hero" style={style}>
      <div className="container hero-inner">
        <h1>{title}</h1>
        <p className="hero-subhead">{subhead}</p>
        <a className="btn" href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
          Consultar
        </a>
      </div>
    </section>
  );
}
