/**
 * Contenido traducido desde los exports de Divi (Inicio, Servicios, Contacto),
 * con ortografía y conceptos jurídicos corregidos.
 */

export type AreaIcon =
  | "civil" | "familiar" | "agraria" | "inmobiliaria" | "mercantil"
  | "laboral" | "corporativa" | "ambiental" | "administrativo" | "penal";

export interface PracticeArea {
  title: string;
  icon: AreaIcon;
  items: string[];
}

export const aboutParagraphs: string[] = [
  "<strong>Orden Patrimonial</strong> es una firma de vanguardia que ejerce la justicia tradicional y pone la normatividad digital a su alcance.",
  "Nuestro objetivo principal es asesorar y representar a nuestros clientes, salvaguardando siempre sus intereses personales o empresariales.",
  "Contamos con un especialista acorde con su necesidad jurídica; tenemos los medios y la experiencia para brindarle la seguridad legal que usted necesita.",
  "Sabemos lo abrumador y difícil que puede resultar hoy en día tomar la decisión de iniciar un juicio. Por ello, antes de iniciar una acción legal, le planteamos medios alternativos de mediación y conciliación que podrían ahorrarle tiempo y dinero.",
  "Todos nuestros asociados están capacitados para escucharle y proponerle estrategias jurídicas que le lleven al resultado que usted necesita.",
];

export const practiceAreas: PracticeArea[] = [
  {
    title: "Civil",
    icon: "civil",
    items: [
      "Elaboración y revisión de contratos",
      "Rescisión y cumplimiento de contratos",
      "Adquisición de bienes",
      "Responsabilidad civil contractual",
      "Regularización de inmuebles",
      "Trámites e inscripción en el Registro Público de la Propiedad",
      "Información testimonial",
      "Jurisdicción voluntaria",
    ],
  },
  {
    title: "Familiar",
    icon: "familiar",
    items: [
      "Divorcios en línea, nacionales y extranjeros",
      "Liquidación de la sociedad conyugal",
      "Pensión alimenticia",
      "Guarda y custodia",
      "Patria potestad",
      "Restitución internacional de menores sustraídos al extranjero",
      "Violencia de género",
      "Corrección de actas",
      "Identidad de persona",
      "Sucesiones",
    ],
  },
  {
    title: "Agraria",
    icon: "agraria",
    items: [
      "Ejidos y comunidades agrarias",
      "Asambleas ejidales",
      "Regularización de tierras",
      "Asentamientos humanos",
      "Adopción de dominio pleno",
      "Verificación de uso de suelo",
      "Gestiones ante el Registro Agrario Nacional",
    ],
  },
  {
    title: "Inmobiliaria",
    icon: "inmobiliaria",
    items: [
      "Regularización de inmuebles",
      "Inversión en desarrollos de vivienda",
      "Análisis de escrituras",
      "Investigación registral",
      "Gestión notarial",
      "Avalúos inmobiliarios",
      "Cumplimiento de contratos de arrendamiento",
      "Cobro de rentas",
      "Desocupación de inmuebles",
    ],
  },
  {
    title: "Mercantil",
    icon: "mercantil",
    items: [
      "Sociedades mercantiles",
      "Cuentas por cobrar",
      "Cheques, letras de cambio y remesas",
      "Pagarés y títulos de crédito",
      "Empresas constructoras, públicas y privadas",
      "Concursos mercantiles",
      "Empresas de transporte",
      "Adquisiciones",
    ],
  },
  {
    title: "Laboral",
    icon: "laboral",
    items: [
      "Contratos de trabajo",
      "Trabajo a distancia (home office)",
      "Despidos injustificados",
      "Convenios",
      "Subcontratación (outsourcing)",
      "Regulación del empleo",
    ],
  },
  {
    title: "Corporativa",
    icon: "corporativa",
    items: [
      "Constitución y administración de sociedades",
      "Control corporativo",
      "Auditorías legales",
      "Planeación corporativa",
      "Fusiones y adquisiciones",
      "Actas de asamblea",
      "Personas físicas con actividad empresarial",
      "Asistencia legal para empresas",
      "Sociedades civiles",
      "Asambleas",
      "Clausuras",
      "Trámites notariales (poderes)",
    ],
  },
  {
    title: "Ambiental",
    icon: "ambiental",
    items: [
      "Programas de manejo sustentable para empresas",
      "Delitos ambientales",
      "Responsabilidad civil ambiental",
      "Permisos y trámites",
    ],
  },
  {
    title: "Administrativo",
    icon: "administrativo",
    items: [
      "Licencias de funcionamiento",
      "Responsabilidad administrativa de los servidores públicos",
      "Análisis y defensa de contratos administrativos",
      "Juicios de amparo ante autoridades administrativas",
      "Juicios de nulidad ante autoridades federales",
      "Reclamaciones administrativas",
      "Recursos contenciosos administrativos",
      "Registro de marcas y patentes ante el Instituto Mexicano de la Propiedad Industrial (IMPI)",
    ],
  },
  {
    title: "Penal",
    icon: "penal",
    items: [
      "Preparación y presentación de denuncias ante la Fiscalía",
      "Representación y seguimiento",
      "Derecho penal de la empresa",
      "Delitos contra el patrimonio",
      "Defensa",
      "Amparos directos e indirectos",
    ],
  },
];

export type ServiceIcon =
  | "consultoria" | "mediacion" | "etica" | "representacion" | "conciliacion"
  | "humanismo" | "negociacion" | "litigio" | "acompanamiento";

export const methodology: { title: string; icon: ServiceIcon }[] = [
  { title: "Consultoría", icon: "consultoria" },
  { title: "Mediación", icon: "mediacion" },
  { title: "Ética profesional", icon: "etica" },
  { title: "Representación", icon: "representacion" },
  { title: "Conciliación", icon: "conciliacion" },
  { title: "Humanismo", icon: "humanismo" },
  { title: "Negociación", icon: "negociacion" },
  { title: "Litigio", icon: "litigio" },
  { title: "Acompañamiento", icon: "acompanamiento" },
];

export interface ServiceCardData {
  title: string;
  image: string;
  alt: string;
}

export const serviceCards: ServiceCardData[] = [
  { title: "Regularización de inmuebles y escrituración", image: "orden-patrimonial-4.jpg", alt: "Firma de documentos de escrituración" },
  { title: "Regularización de parcelas, terrenos o lotes", image: "orden-patrimonial-9.jpg", alt: "Abogado revisando documentos sobre regularización de terrenos" },
  { title: "Contratos de adquisición o venta de inmuebles", image: "orden-patrimonial-3.jpg", alt: "Revisión de un contrato de compraventa" },
  { title: "Testamentos y herencias", image: "orden-patrimonial-1.jpg", alt: "Asesoría legal para testamentos y herencias" },
  { title: "Representación de sus intereses en casos de divorcio o pensión alimenticia", image: "law-firm-07.jpg", alt: "Firma de un documento legal" },
  { title: "Solución a su situación jurídica (familiar o empresarial)", image: "orden-patrimonial-8.jpg", alt: "Abogado con balanza de la justicia" },
  { title: "Conflictos laborales", image: "law-firm-06.jpg", alt: "Apretón de manos entre abogado y cliente" },
  { title: "Creación de regímenes de propiedad en condominio", image: "orden-patrimonial-2.jpg", alt: "Abogado firmando documentos" },
  { title: "Derechos de autor, propiedad intelectual e industrial", image: "orden-patrimonial-5.jpg", alt: "Estatua de la justicia y documentos" },
  { title: "Permisos y normas ambientales", image: "normas-ambientales-orden-patrimonial.jpg", alt: "Manos firmando un documento sobre un escritorio" },
];
