import { SITE } from "../data/site";

export default function OfficeMaps({ wide = false }: { wide?: boolean }) {
  return (
    <div className={`maps${wide ? " maps--wide" : ""}`}>
      {SITE.offices.map((o) => (
        <div className="map-frame" key={o.region}>
          <iframe
            src={o.mapSrc}
            title={o.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}
