import { useState } from "react";

interface Props {
  src: string;
  alt: string;
  className?: string;
}

/** Imagen con marco; si el archivo no existe muestra un recuadro con el texto alternativo. */
export default function Photo({ src, alt, className = "" }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`photo ${className}`}>
      {failed ? (
        <div className="photo-fallback" role="img" aria-label={alt}>
          <span>{alt}</span>
        </div>
      ) : (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      )}
    </figure>
  );
}
