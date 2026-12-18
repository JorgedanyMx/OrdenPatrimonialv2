/**
 * Preguntas frecuentes.
 * Redactadas con base en la información publicada en el sitio.
 * Edite, agregue o elimine elementos libremente: la página se actualiza sola.
 */
export interface FaqEntry {
  question: string;
  answer: string;
}

export const faqs: FaqEntry[] = [
  {
    question: "¿En qué materias del derecho pueden asesorarme?",
    answer:
      "Nos especializamos en materia civil, familiar, agraria, inmobiliaria, mercantil, laboral, corporativa, ambiental, administrativa y penal. En la página de inicio puede consultar los asuntos que atendemos en cada una.",
  },
  {
    question: "¿Atienden las 24 horas?",
    answer:
      "Sí. Brindamos atención 24/7 por WhatsApp, llamada telefónica o correo electrónico. Nuestros especialistas están listos para asesorarle y representarle jurídicamente.",
  },
  {
    question: "¿Cómo puedo solicitar una consulta?",
    answer:
      "Puede escribirnos por WhatsApp, llamarnos al 55 1201 2128, enviarnos un correo a servicios@ordenpatrimonial.com o llenar el formulario de la página de Contacto.",
  },
  {
    question: "¿Siempre es necesario iniciar un juicio?",
    answer:
      "No. Sabemos lo abrumador que puede resultar tomar esa decisión, por lo que antes de iniciar una acción legal le planteamos medios alternativos, como la mediación y la conciliación, que podrían ahorrarle tiempo y dinero.",
  },
  {
    question: "¿Pueden ayudarme a regularizar un inmueble, parcela, terreno o lote?",
    answer:
      "Sí, es una de nuestras especialidades. Atendemos la regularización de inmuebles y su escrituración, así como la regularización de parcelas, terrenos o lotes y los contratos de adquisición o venta de inmuebles.",
  },
  {
    question: "¿Atienden asuntos de familia, como divorcios, pensión alimenticia o herencias?",
    answer:
      "Sí. En materia familiar atendemos divorcios, pensión alimenticia, guarda y custodia, patria potestad, sucesiones, testamentos y herencias, entre otros asuntos.",
  },
  {
    question: "¿También asesoran a empresas?",
    answer:
      "Sí. Nuestro compromiso es la protección familiar y empresarial. Atendemos temas corporativos, mercantiles, laborales, administrativos y ambientales, como la constitución y administración de sociedades o los permisos y normas ambientales.",
  },
  {
    question: "¿Quién atenderá mi caso?",
    answer:
      "Contamos con un especialista de acuerdo con su necesidad jurídica. Todos nuestros asociados están capacitados para escucharle y proponerle estrategias que lo lleven al resultado que usted necesita.",
  },
  {
    question: "¿Dónde se encuentran sus oficinas?",
    answer:
      "Tenemos oficina en la Ciudad de México (Andador Conciliación y Arbitraje #5, U.H. CTM Atzacoalco, Alcaldía Gustavo A. Madero) y en el Estado de México (José María Pino Suárez #38-bis, Nezahualcóyotl, Texcoco). Puede ver los mapas en la página de Contacto.",
  },
];
