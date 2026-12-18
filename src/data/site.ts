/** Datos generales del sitio. Cambie aquí teléfonos, correos o rutas de imágenes. */ 

const IMG = `${import.meta.env.BASE_URL}assets/img/`;
export const img = (file: string): string => `${IMG}${file}`;

export const SITE = {
  name: "Orden Patrimonial",
  phoneRaw: "5512012128",
  phoneDisplay: "55 1201 2128",
  email: "servicios@ordenpatrimonial.com",
  /** Destinatario del formulario de contacto (tomado del export de Divi). */
  contactFormTo: "ulisesguerrero@ordenpatrimonial.com",
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=525512012128&text=" +
    encodeURIComponent("¡Hola! Vengo de su sitio web. ¿Pueden ayudarme con una consulta?"),
  offices: [
    {
      region: "CDMX",
      address:
        "Andador Conciliación y Arbitraje #5, U.H. CTM Atzacoalco, Alcaldía Gustavo A. Madero, C.P. 07090.",
      mapTitle: "Mapa de la oficina en CDMX",
      mapSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4472.372589881223!2d-99.09852066660352!3d19.50714925117926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1fa1f45855437%3A0x5b390bb8e9dd2c4a!2sConciliaci%C3%B3n%20y%20Arbitraje%205%2C%20Atzacoalco%20CTM%2C%20Gustavo%20A.%20Madero%2C%2007090%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1ses-419!2smx!4v1611276218636!5m2!1ses-419!2smx",
    },
    {
      region: "Estado de México",
      address: "José María Pino Suárez #38-bis, Nezahualcóyotl, Texcoco, C.P. 56263.",
      mapTitle: "Mapa de la oficina en el Estado de México",
      mapSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3761.100733852095!2d-98.90427808606265!3d19.494301443758477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1e660786472d3%3A0xfb1b768407255953!2sJos%C3%A9%20Mar%C3%ADa%20Pino%20Su%C3%A1rez%2038%2C%20Nezahualcoyotl%2C%2056234%20Texcoco%2C%20M%C3%A9x.!5e0!3m2!1ses-419!2smx!4v1611277245501!5m2!1ses-419!2smx",
    },
  ],
} as const;

export const SUBHEAD = "Abogados especializados en la regularización de inmuebles";
