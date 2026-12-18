import {
  useId, useRef, useState,
  type CSSProperties, type KeyboardEvent, type PointerEvent,
} from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { areaIcons } from "./Icons";
import type { PracticeArea } from "../data/content";

/** Cuántas tarjetas a cada lado se ven (las de los extremos quedan "asomadas"). */
const VISIBLE_SIDES = 2;
/** Distancia mínima (px) de arrastre para cambiar de tarjeta. */
const SWIPE_THRESHOLD = 45;

/** Posición relativa de una tarjeta respecto a la activa, con vuelta circular. */
function relativeOffset(index: number, active: number, total: number): number {
  const d = (((index - active) % total) + total) % total;
  return d >= total / 2 ? d - total : d;
}

export default function AreasCarousel({ areas }: { areas: PracticeArea[] }) {
  const total = areas.length;
  const baseId = useId();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  const startX = useRef<number | null>(null);
  const justDragged = useRef(false);

  const go = (index: number) => {
    setActive(((index % total) + total) % total);
  };
  const next = () => go(active + 1);
  const prev = () => go(active - 1);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") { event.preventDefault(); next(); }
    if (event.key === "ArrowLeft") { event.preventDefault(); prev(); }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    startX.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) >= SWIPE_THRESHOLD) {
      justDragged.current = true;
      window.setTimeout(() => { justDragged.current = false; }, 60);
      if (dx < 0) next(); else prev();
    }
  };

  const prevName = areas[(active - 1 + total) % total].title;
  const nextName = areas[(active + 1) % total].title;

  return (
    <section className="carousel" aria-roledescription="carrusel" aria-label="Materias en las que nos especializamos">
      <div
        className="carousel-viewport"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { startX.current = null; }}
      >
        <div className="carousel-track">
          {areas.map((area, i) => {
            const offset = relativeOffset(i, active, total);
            const isActive = offset === 0;
            const isFar = Math.abs(offset) > VISIBLE_SIDES;
            const isOpen = isActive && open;
            const Icon = areaIcons[area.icon];
            const panelId = `${baseId}-panel-${i}`;

            const classes = ["slide", "area-card"];
            if (isActive) classes.push("is-active");
            if (isOpen) classes.push("is-open");
            if (isFar) classes.push("is-far");

            return (
              <article
                key={area.title}
                className={classes.join(" ")}
                style={{ "--offset": offset, zIndex: isActive ? 3 : Math.abs(offset) === 1 ? 2 : 1 } as CSSProperties}
                aria-hidden={isActive ? undefined : true}
                aria-label={`${area.title}, ${i + 1} de ${total}`}
              >
                <span className="area-icon" aria-hidden="true">
                  <Icon size={36} strokeWidth={1.5} />
                </span>
                <h3>
                  <button
                    type="button"
                    className="area-toggle"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setOpen((v) => !v)}
                  >
                    <span>{area.title}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} className="area-panel">
                  <div>
                    <ul>
                      {area.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {!isActive && !isFar && (
                  <button
                    type="button"
                    className="slide-hit"
                    tabIndex={-1}
                    aria-label={`Ver ${area.title}`}
                    onClick={() => { if (!justDragged.current) go(i); }}
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>

      <div className="carousel-controls">
        <button type="button" className="carousel-nav" onClick={prev} aria-label={`Anterior: ${prevName}`}>
          <ChevronLeft size={22} aria-hidden="true" />
          <span>{prevName}</span>
        </button>
        <button type="button" className="carousel-nav" onClick={next} aria-label={`Siguiente: ${nextName}`}>
          <span>{nextName}</span>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="carousel-dots" role="group" aria-label="Elegir materia">
        {areas.map((area, i) => (
          <button
            key={area.title}
            type="button"
            className={`dot${i === active ? " is-active" : ""}`}
            aria-label={area.title}
            aria-current={i === active ? "true" : undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>

      <p className="visually-hidden" aria-live="polite">
        {areas[active].title}, {active + 1} de {total}
      </p>
    </section>
  );
}