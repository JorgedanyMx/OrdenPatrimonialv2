import { useState, type ReactNode } from "react";
import Hero from "../components/Hero";
import FaqList from "../components/FaqList";
import SectionHeading from "../components/SectionHeading";
import LegalAdviceCta from "../components/LegalAdviceCta";
import { faqs } from "../data/faq";
import { img } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";

interface FaqItem {
  id: string;
  question: string;
  answer: ReactNode;
}

interface FaqSection {
  id: string;
  title: string;
  items: FaqItem[];
}

const WHATSAPP_NUMBER = "525512012128";
const WHATSAPP_DISPLAY_TEXT = "Chatea en WhatsApp con el +52 55 1201 2128";

function buildWhatsAppUrl(sectionTitle: string, question: string): string {
  const message = `Hola, me gustaría recibir asesoría sobre "${sectionTitle}". Pregunta: ${question}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.22 8.22 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.5 3.6c-.19 0-.5.07-.76.35-.26.28-.99.97-.99 2.36 0 1.39 1.01 2.74 1.15 2.93.14.19 1.99 3.04 4.82 4.26.67.29 1.2.46 1.61.59.68.22 1.3.19 1.79.11.55-.08 1.68-.69 1.92-1.35.24-.66.24-1.23.17-1.35-.07-.12-.26-.19-.55-.33-.29-.14-1.68-.83-1.94-.92-.26-.1-.45-.14-.64.14-.19.28-.74.92-.91 1.11-.17.19-.33.21-.62.07-.29-.14-1.21-.45-2.31-1.43-.85-.76-1.43-1.7-1.6-1.99-.17-.28-.02-.44.13-.58.13-.13.29-.33.43-.5.14-.17.19-.28.29-.47.1-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.49h-.55Z" />
    </svg>
  );
}

interface ContactoWhatsAppProps {
  sectionTitle: string;
  question: string;
}

function ContactoWhatsApp({ sectionTitle, question }: ContactoWhatsAppProps) {
  return (
    <div className="pf-faq-contact-row">
      <span>Contáctanos aquí</span>
      <a
        href={buildWhatsAppUrl(sectionTitle, question)}
        target="_blank"
        rel="noopener noreferrer"
        className="pf-faq-wa-btn"
        aria-label={WHATSAPP_DISPLAY_TEXT}
        title={WHATSAPP_DISPLAY_TEXT}
      >
        <WhatsAppIcon />
        <span>{WHATSAPP_DISPLAY_TEXT}</span>
      </a>
    </div>
  );
}

const faqSections: FaqSection[] = [
  {
    id: "regularizacion-inmuebles",
    title: "Regularización de inmuebles y escrituración",
    items: [
      {
        id: "inmuebles-1",
        question:
          "¿Un contrato privado de compraventa me acredita como dueño o necesito escrituras?",
        answer: (
          <>
            No sustituye a una escritura pública. El contrato privado obliga
            entre las partes, pero no transmite la propiedad frente a terceros
            ni se inscribe en el Registro Público (RPPyC en CDMX o IFREM en
            Estado de México), por lo que deja el inmueble expuesto a embargos o
            dobles ventas e impide tramitar créditos hipotecarios. Si el
            vendedor coopera, se formaliza ante notario; si falleció o no se le
            localiza, normalmente se promueve un juicio de otorgamiento y firma
            de escritura (o usucapión cuando no existe título alguno).
          </>
        ),
      },
      {
        id: "inmuebles-2",
        question:
          "¿Qué programas existen en CDMX y Estado de México para escriturar con descuento?",
        answer: (
          <>
            En la <strong>CDMX</strong>, la <strong>Jornada Notarial</strong>{" "}
            (vigente hasta el 31 de diciembre de 2026) aplica exclusivamente a
            inmuebles de uso habitacional previa obtención de la Constancia de
            Reducción ante la DGRT, con descuentos de 10% a 60% en escrituración
            según valor catastral y de hasta 80% en honorarios notariales para
            sucesiones; conviene verificar directamente en la DGRT la
            disponibilidad y fecha de cierre de emisión de constancias. En el{" "}
            <strong>Estado de México</strong>, el <strong>IMEVIS</strong>{" "}
            gestiona ocho tipos de procedimientos de regularización; gracias al
            decreto estatal de junio de 2024 que subsidia el pago ante el IFREM,
            el trámite tiene un costo promedio reportado de $1,040 MXN, lo que
            representa un ahorro aproximado de $25,000 MXN.
          </>
        ),
      },
      {
        id: "inmuebles-3",
        question:
          "¿Qué hago si mi escritura tiene errores en medidas, colindancias o nombre, o si la casa está heredada sin regularizar?",
        answer: (
          <>
            Cuando el titular falleció, debe tramitarse primero la sucesión
            (notarial o judicial) para adjudicar el inmueble a nombre de los
            herederos. Si ya existe escritura pero no coincide con la realidad
            física o el nombre está desactualizado, procede una rectificación de
            escritura ante notario o, en casos complejos, un juicio de
            rectificación registral.
          </>
        ),
      },
    ],
  },
  {
    id: "regularizacion-parcelas",
    title: "Regularización de parcelas, terrenos o lotes",
    items: [
      {
        id: "parcelas-1",
        question:
          "¿Es legal comprar un terreno ejidal y qué diferencia tiene frente a una propiedad privada?",
        answer: (
          <>
            La tierra ejidal pertenece al núcleo agrario en su conjunto y el
            ejidatario solo tiene derechos de uso y aprovechamiento sobre su
            parcela, regidos por la Ley Agraria. Solo puede cederse entre
            ejidatarios bajo las reglas del ejido; para venderlo a un tercero
            como propiedad privada con escritura e inscribirlo (o financiarlo
            con crédito hipotecario), primero debe desincorporarse y pasar al
            régimen de <strong>dominio pleno</strong>.
          </>
        ),
      },
      {
        id: "parcelas-2",
        question:
          "¿Cómo regularizo un lote sin papeles y qué requisitos suelen pedir?",
        answer: (
          <>
            Para asentamientos humanos irregulares intervienen el{" "}
            <strong>INSUS</strong> a nivel federal (mediante el Programa para
            Regularizar Asentamientos Humanos, PRAH 2026) y, en el ámbito
            estatal mexiquense, el <strong>IMEVIS</strong>. Por lo general se
            requiere ser mayor de edad, identificación oficial, acta de
            nacimiento, CURP y acreditar posesión pública, pacífica, continua y
            a título de dueño —el INSUS pide una antigüedad mínima de 6 meses
            comprobable con recibos de predial, agua, luz, gas, teléfono o
            certificado de residencia— siempre que el predio esté en una zona
            con disponibilidad jurídica y no se ubique en suelo de conservación
            restringido, barrancas o zonas inundables.
          </>
        ),
      },
    ],
  },
  {
    id: "contratos-inmuebles",
    title: "Contratos de adquisición o venta de inmuebles",
    items: [
      {
        id: "contratos-1",
        question:
          "¿Cuándo exige la ley escritura pública y qué impuestos paga cada parte al comprar o vender?",
        answer: (
          <>
            En operaciones cuyo valor de avalúo supera 365 veces el salario
            mínimo general ($114,989.60 MXN en 2026, tomando como referencia el
            Código Civil Federal), la compraventa debe otorgarse en escritura
            pública ante notario. El <strong>vendedor</strong> paga el{" "}
            <strong>ISR por enajenación</strong> sobre la ganancia (retenido por
            el notario) y solo causa 16% de IVA si vende construcciones no
            habitacionales como locales u oficinas, pues la casa habitación usada
            entre personas físicas está exenta. El <strong>comprador</strong>{" "}
            paga derechos registrales, generalmente los honorarios notariales y
            el <strong>ISAI</strong> sobre el valor más alto entre precio de
            venta, valor catastral y avalúo: en <strong>CDMX</strong> se calcula
            con una tarifa progresiva de 11 rangos (por ejemplo, $155,322.32 MXN
            en una compra de $3,000,000 MXN con las cuotas 2026) y en el{" "}
            <strong>Estado de México</strong> con una tarifa de 12 rangos (por
            ejemplo, $26,005.91 MXN para $1,500,000 MXN) pagadera dentro de los
            17 días siguientes.
          </>
        ),
      },
      {
        id: "contratos-2",
        question:
          "¿Qué debo revisar antes de firmar un contrato privado o entregar un anticipo?",
        answer: (
          <>
            Es indispensable obtener un{" "}
            <strong>certificado de libertad de gravamen</strong> en el Registro
            Público antes de entregar dinero y nuevamente el día de la firma, ya
            que las hipotecas, embargos o anotaciones de demanda siguen al
            inmueble aunque cambie de dueño. También debe verificarse que la
            escritura antecedente esté inscrita a nombre del vendedor y que no
            existan adeudos de predial ni de agua, pues sin las constancias de
            no adeudo no avanza el trámite de escrituración.
          </>
        ),
      },
    ],
  },
  {
    id: "testamentos-herencias",
    title: "Testamentos y herencias",
    items: [
      {
        id: "testamentos-1",
        question:
          "¿Si hago un testamento pierdo la propiedad de mis bienes en vida o debo llevar una lista de todo?",
        answer: (
          <>
            No. Mientras viva, el testador mantiene la propiedad total y puede
            vender, regalar o disponer libremente de sus bienes; además puede
            modificar el testamento en cualquier momento. Tampoco es necesario
            exhibir escrituras ni listar cada bien, salvo cuando se desea dejar
            un bien específico a una persona determinada (
            <strong>legado</strong>), caso en el que sí debe describirse con
            exactitud.
          </>
        ),
      },
      {
        id: "testamentos-2",
        question:
          "¿Qué ocurre si alguien fallece sin testamento y cómo se reparte la herencia?",
        answer: (
          <>
            Debe promoverse una <strong>sucesión intestamentaria</strong> ante
            un juzgado familiar (o ante notario cuando no existan conflictos ni
            menores, atendiendo también los ajustes de entrada en vigor del
            Código Nacional de Procedimientos Civiles y Familiares en la CDMX
            durante 2026). La ley fija un orden de prelación: primero
            descendientes y cónyuge (o concubina/concubinario), después
            ascendientes y cónyuge, y luego parientes colaterales hasta el
            cuarto grado. Posteriormente se designa albacea, se hace inventario
            y avalúo, se cubren deudas y se adjudican los bienes; en el Estado
            de México, la adjudicación por herencia también puede generar ISAI
            conforme a las reglas y excepciones del Código Financiero estatal.
          </>
        ),
      },
    ],
  },
  {
    id: "divorcio-pension",
    title:
      "Representación de sus intereses en casos de divorcio o pensión alimenticia",
    items: [
      {
        id: "divorcio-1",
        question:
          "¿Necesito la firma o el consentimiento de mi cónyuge para divorciarme y cuánto tarda el juicio?",
        answer: (
          <>
            No. En el <strong>divorcio incausado</strong> basta la voluntad de
            uno de los cónyuges de no seguir casado, sin necesidad de acreditar
            una causa ni contar con el consentimiento del otro. Cuando hay
            acuerdo sobre el convenio (hijos, alimentos y bienes), el proceso en
            CDMX suele resolverse en 3 a 6 meses; si existen desacuerdos, el juez
            decreta el divorcio y deja la vía incidental abierta para resolver
            los temas accesorios, lo que puede extenderse de 8 meses a más de un
            año.
          </>
        ),
      },
      {
        id: "divorcio-2",
        question: "¿Qué abarca la pensión alimenticia y hasta qué edad se paga?",
        answer: (
          <>
            La pensión no se limita a comida: comprende alimentación, vivienda,
            vestido, educación, atención médica y recreación. En los juzgados
            familiares de la CDMX suele fijarse entre el 15% y el 30% de los
            ingresos netos del deudor según las necesidades del acreedor y la
            capacidad económica de quien la paga. Para hijos mayores de edad
            puede continuar si estudian con regularidad y aprovechamiento sin
            ingresos propios (por criterio judicial, generalmente hasta los 25
            años en licenciatura), o de por vida si existe una discapacidad
            permanente acreditada.
          </>
        ),
      },
      {
        id: "divorcio-3",
        question:
          "¿Qué consecuencias legales tiene incumplir con el pago de la pensión alimenticia?",
        answer: (
          <>
            En la CDMX, acumular más de 60 días de incumplimiento permite la
            inscripción en el registro público de personas deudoras alimentarias
            (<strong>REDAM</strong>, criterio validado por la Suprema Corte en
            noviembre de 2026). Estar inscrito conlleva restricciones para
            tramitar licencias de conducir, pasaporte, salir del país, ocupar
            cargos públicos o realizar trámites notariales de compraventa de
            inmuebles, además de requerir constancia de no deudor para contraer
            matrimonio civil; en casos graves y reiterados puede derivar en
            denuncia penal por incumplimiento de obligaciones de asistencia
            familiar (pena de 3 meses a 5 años de prisión en CDMX).
          </>
        ),
      },
    ],
  },
  {
    id: "situacion-juridica",
    title: "Solución a su situación jurídica (familiar o empresarial)",
    items: [
      {
        id: "situacion-1",
        question:
          "¿Puedo resolver un conflicto familiar o entre empresas sin iniciar un juicio largo?",
        answer: (
          <>
            Sí, mediante <strong>mediación</strong> o{" "}
            <strong>conciliación</strong> como mecanismos alternativos de
            solución de controversias. En la <strong>CDMX</strong> opera el
            Centro de Justicia Alternativa del Poder Judicial (que atiende
            materias familiar y civil-mercantil, incluidas personas morales
            mediante representante legal con instrumento notarial), mientras que
            en el <strong>Estado de México</strong> existen los Centros de
            Mediación, Conciliación y Justicia Restaurativa del Poder Judicial
            con sedes como Nezahualcóyotl, Texcoco, Tlalnepantla, Naucalpan y
            Toluca.
          </>
        ),
      },
      {
        id: "situacion-2",
        question:
          "¿Qué validez legal tiene el convenio firmado si la otra parte deja de cumplirlo?",
        answer: (
          <>
            Un convenio celebrado y sancionado en mediación o conciliación tiene
            fuerza de <strong>cosa juzgada</strong>, es decir, el mismo valor
            jurídico que una sentencia. Si alguna de las partes incumple, no
            hace falta comenzar un juicio desde cero: la parte afectada puede
            acudir directamente al juez competente para exigir su ejecución
            forzosa.
          </>
        ),
      },
    ],
  },
  {
    id: "conflictos-laborales",
    title: "Conflictos laborales",
    items: [
      {
        id: "laboral-1",
        question:
          "Si me despidieron injustificadamente, ¿qué me corresponde y cuánto tiempo tengo para reclamar?",
        answer: (
          <>
            Puedes optar por la reinstalación o por la indemnización
            constitucional de 3 meses de salario, más prestaciones
            proporcionales pendientes y, si eres trabajador de planta,{" "}
            <strong>prima de antigüedad</strong> de 12 días por año (calculada
            hasta con un tope de dos salarios mínimos); los 20 días por año solo
            se pagan en supuestos específicos, como cuando la empresa queda
            eximida de reinstalar o el trabajador rescinde por causa imputable
            al patrón. Si <strong>renuncias</strong>, solo procede el finiquito
            (aguinaldo, vacaciones y prima vacacional proporcionales) y la prima
            de antigüedad únicamente con 15 años o más de servicio. El plazo
            legal para presentar la solicitud es de <strong>dos meses</strong> a
            partir del día siguiente al despido.
          </>
        ),
      },
      {
        id: "laboral-2",
        question:
          "¿Es obligatorio acudir a conciliación antes de demandar ante un Tribunal Laboral?",
        answer: (
          <>
            Sí. Salvo excepciones previstas por la ley (como discriminación por
            embarazo o acoso sexual), el Tribunal Laboral no admite demandas si
            no se agotó primero la <strong>conciliación prejudicial</strong>{" "}
            ante el Centro Federal de Conciliación y Registro Laboral o el
            centro local correspondiente (CDMX o Estado de México). Al presentar
            la solicitud se suspende el plazo de dos meses; la audiencia se
            señala dentro de los 15 días siguientes y el trámite completo no
            debe exceder 45 días naturales. Si no hay acuerdo, se emite la
            constancia de no conciliación para poder demandar.
          </>
        ),
      },
    ],
  },
  {
    id: "regimenes-condominio",
    title: "Creación de regímenes de propiedad en condominio",
    items: [
      {
        id: "condominio-1",
        question:
          "¿Cómo se constituye legalmente un régimen de propiedad en condominio?",
        answer: (
          <>
            Se formaliza mediante{" "}
            <strong>escritura pública ante notario</strong>, especificando las
            unidades de propiedad privativa (casas, departamentos, locales o
            cajones), las áreas comunes indivisibles, el porcentaje de indiviso
            de cada unidad, el reglamento interno y sus tres órganos de
            gobierno: Asamblea General, Administrador y Comité de Vigilancia. En
            el Estado de México, la{" "}
            <em>Ley que Regula el Régimen de Propiedad en Condominio</em>{" "}
            (reformada en abril de 2024) exige el contenido mínimo del
            reglamento interior (art. 62 Bis) y la autorización del libro de
            actas por el secretario del ayuntamiento. Para administrar cuentas
            bancarias y facturas formalmente, el condominio también debe contar
            con su propio RFC y buzón tributario activo.
          </>
        ),
      },
      {
        id: "condominio-2",
        question:
          "¿Qué autoridad atiende conflictos vecinales o adeudos de mantenimiento en CDMX y Estado de México?",
        answer: (
          <>
            En la <strong>CDMX</strong>, las quejas sobre administración y
            convivencia se presentan ante la <strong>PROSOC</strong>; se
            considera moroso a quien adeude dos cuotas ordinarias o una
            extraordinaria, lo que puede restringir el voto en asambleas y dar
            lugar a cobro judicial. En el <strong>Estado de México</strong>, el{" "}
            <strong>Síndico Municipal</strong> actúa gratuitamente como árbitro
            y puede imponer multas de 10 a 20 UMA por falta de pago puntual (a
            favor de la hacienda municipal), además de que el propietario
            responde de manera solidaria junto con su inquilino en caso de
            adeudo.
          </>
        ),
      },
    ],
  },
  {
    id: "propiedad-intelectual",
    title: "Derechos de autor, propiedad intelectual e industrial",
    items: [
      {
        id: "pi-1",
        question:
          "¿Qué diferencia hay entre registrar ante el INDAUTOR y registrar una marca ante el IMPI?",
        answer: (
          <>
            El <strong>INDAUTOR</strong> protege obras creativas (libros,
            música, software, bases de datos, fotografías, diseños artísticos):
            el derecho nace desde su creación, pero registrarlo aporta prueba
            fehaciente de autoría y fecha; los derechos morales son perpetuos y
            los patrimoniales duran la vida del autor más 100 años. El{" "}
            <strong>IMPI</strong> protege signos distintivos comerciales
            (marcas, avisos y nombres comerciales); el trámite nacional en línea
            tiene una tarifa oficial de referencia de $2,695.18 MXN + IVA por
            clase y tarda de 4 a 6 meses en resolverse. En logotipos, personajes
            o títulos comerciales suele recomendarse protección dual en ambos
            institutos.
          </>
        ),
      },
      {
        id: "pi-2",
        question:
          "¿Una marca registrada dura para siempre o puede caducar si no hago trámites posteriores?",
        answer: (
          <>
            El registro dura <strong>10 años</strong> contados desde la fecha de
            concesión bajo la ley vigente (LFPPI) y es renovable. Sin embargo,
            debes presentar la{" "}
            <strong>Declaración de Uso Real y Efectivo</strong> dentro de los 3
            meses posteriores a que la marca cumpla <strong>3 años</strong> de
            otorgada; si se omite, el registro caduca automáticamente sin previo
            aviso del IMPI. La marca debe usarse exactamente como se registró
            (un rediseño de logotipo requiere nuevo registro) y solo puede
            exhibir el símbolo ® o M.R. una vez concedido el título.
          </>
        ),
      },
      {
        id: "pi-3",
        question:
          "¿Se pueden proteger por derechos de autor obras hechas con inteligencia artificial en México?",
        answer: (
          <>
            Las obras generadas de forma autónoma por inteligencia artificial,
            sin intervención creativa humana sustancial, no son susceptibles de
            protección actualmente. Cuando existe una persona que toma
            decisiones creativas relevantes en el proceso podría analizarse su
            autoría, aunque sigue siendo un criterio en evolución jurídica.
          </>
        ),
      },
    ],
  },
  {
    id: "permisos-ambientales",
    title: "Permisos y normas ambientales",
    items: [
      {
        id: "ambiental-1",
        question: "¿Qué permisos ambientales pide la CDMX para obras o negocios?",
        answer: (
          <>
            Conforme a los nuevos{" "}
            <em>Reglamento de la Ley Ambiental de la Ciudad de México</em> y{" "}
            <em>Reglamento de Impacto Ambiental y Riesgo</em> publicados en mayo
            de 2026, la autoridad competente es la <strong>SEDEMA</strong>.
            Dependiendo del proyecto, se requiere{" "}
            <strong>Autorización de Impacto Ambiental</strong> (Declaratoria de
            Cumplimiento Ambiental, informe preventivo, manifestación o estudio
            de impacto y riesgo); las fuentes fijas sujetas a reporte de
            emisiones deben presentar la{" "}
            <strong>Manifestación Ambiental Única</strong> y el Informe del
            Desempeño Ambiental. Además, toda obra o actividad en suelo urbano
            está obligada a prevenir residuos y reusar o reciclar al menos el
            60% de los residuos que genere.
          </>
        ),
      },
      {
        id: "ambiental-2",
        question:
          "¿Cuándo aplica un permiso ambiental del Estado de México o un trámite federal ante la SEMARNAT?",
        answer: (
          <>
            En el <strong>Estado de México</strong>, los proyectos no
            habitacionales con más de 3,000 m² de coeficiente de utilización o
            predios superiores a 6,000 m² deben tramitar la{" "}
            <strong>Evaluación de Impacto Estatal</strong> ante la COIME,
            integrando evaluaciones técnicas en medio ambiente, desarrollo
            urbano, agua, movilidad y protección civil. A nivel{" "}
            <strong>federal</strong>, las empresas de sectores como químico,
            petroquímico o pinturas que puedan emitir contaminantes a la
            atmósfera tramitan la{" "}
            <strong>Licencia Ambiental Única (LAU)</strong> (
            <code>SEMARNAT-05-002</code>), mientras que las obras de competencia
            federal requieren{" "}
            <strong>Manifestación de Impacto Ambiental (MIA)</strong> —cuyos
            trámites <code>SEMARNAT-04-002</code> y{" "}
            <code>SEMARNAT-04-003</code> se simplificaron mediante el acuerdo
            del DOF del 1 de abril de 2026, reduciendo sus requisitos de 12 a 5.
          </>
        ),
      },
    ],
  },
];

const pfFaqStyles = `
.pf-faq-categories {
  --pf-card: var(--bg-card, #ffffff);
  --pf-text: var(--text-main, #1d1e22);
  --pf-muted: var(--text-muted, #525660);
  --pf-border: var(--border, #ddd5c7);
  --pf-accent: var(--accent, #8c6a3e);
  --pf-accent-text: #ffffff;
  width: 100%;
  margin-top: 2.75rem;
  color: var(--pf-text);
}

[data-theme="dark"] .pf-faq-categories,
.dark .pf-faq-categories {
  --pf-card: var(--bg-card, #1f232a);
  --pf-text: var(--text-main, #f3f1ec);
  --pf-muted: var(--text-muted, #b8bcc6);
  --pf-border: var(--border, #2e343e);
  --pf-accent: var(--accent, #c8a26a);
  --pf-accent-text: #14161a;
}

.pf-faq-subhead {
  text-align: center;
  margin: 0 auto 1.5rem;
}

.pf-faq-eyebrow {
  display: inline-block;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--pf-accent);
  margin-bottom: 0.35rem;
}

.pf-faq-intro {
  margin: 0;
  color: var(--pf-muted);
  line-height: 1.6;
}

.pf-faq-filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin: 0 0 2rem;
}

.pf-faq-filter-btn {
  appearance: none;
  background-color: var(--pf-card);
  color: var(--pf-muted);
  border: 1px solid var(--pf-border);
  border-radius: 999px;
  padding: 0.45rem 0.9rem;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.pf-faq-filter-btn:hover {
  border-color: var(--pf-accent);
  color: var(--pf-text);
}

.pf-faq-filter-btn--active {
  background-color: var(--pf-accent);
  border-color: var(--pf-accent);
  color: var(--pf-accent-text);
}

.pf-faq-groups {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.pf-faq-group-title {
  font-size: clamp(1.2rem, 2.2vw, 1.45rem);
  margin: 0 0 0.9rem;
  padding-bottom: 0.45rem;
  border-bottom: 2px solid var(--pf-accent);
  color: var(--pf-text);
}

.pf-faq-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pf-faq-item {
  background-color: var(--pf-card);
  border: 1px solid var(--pf-border);
  border-radius: 10px;
  overflow: hidden;
  transition: border-color 0.2s ease;
}

.pf-faq-item--open {
  border-color: var(--pf-accent);
}

.pf-faq-trigger {
  width: 100%;
  background: transparent;
  border: 0;
  padding: 1.05rem 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  text-align: left;
  font: inherit;
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--pf-text);
  cursor: pointer;
}

.pf-faq-icon {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--pf-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  line-height: 1;
  color: var(--pf-accent);
}

.pf-faq-panel {
  padding: 0 1.25rem 1.25rem;
  border-top: 1px solid var(--pf-border);
}

.pf-faq-answer {
  margin: 0.95rem 0 0;
  color: var(--pf-muted);
  line-height: 1.7;
}

.pf-faq-answer strong {
  color: var(--pf-text);
}

.pf-faq-answer code {
  font-size: 0.9em;
  padding: 0.1em 0.35em;
  border-radius: 4px;
  background-color: rgba(140, 106, 62, 0.12);
}

.pf-faq-contact-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-top: 1.1rem;
  padding-top: 0.85rem;
  border-top: 1px dashed var(--pf-border);
  font-weight: 600;
  color: var(--pf-text);
}

.pf-faq-wa-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  max-width: 100%;
  padding: 0.5rem 0.95rem;
  border-radius: 999px;
  background-color: #15803d;
  color: #ffffff;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.25;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.pf-faq-wa-btn svg {
  flex-shrink: 0;
}

.pf-faq-wa-btn:hover {
  background-color: #116b32;
  transform: translateY(-1px);
  color: #ffffff;
}

.pf-faq-wa-btn:focus-visible {
  outline: 2px solid #15803d;
  outline-offset: 2px;
}
`;

export default function PreguntasFrecuentes() {
  usePageTitle("Preguntas frecuentes");

  const [selectedSectionId, setSelectedSectionId] = useState<string>("all");
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(
    "inmuebles-1"
  );

  const visibleSections =
    selectedSectionId === "all"
      ? faqSections
      : faqSections.filter((section) => section.id === selectedSectionId);

  const handleToggle = (id: string) => {
    setOpenQuestionId((current) => (current === id ? null : id));
  };

  return (
    <>
      <Hero
        title="Preguntas frecuentes"
        subhead="Resolvemos sus dudas antes de iniciar su asesoría"
        image={img("orden-patrimonial-5.jpg")}
        position="center"
      />

      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-wrap">
          <SectionHeading id="faq-title" align="center">
            Lo que nuestros clientes preguntan
          </SectionHeading>
          <FaqList items={faqs} />

          <div
            className="pf-faq-categories"
            aria-label="Preguntas frecuentes por especialidad"
          >
            <style>{pfFaqStyles}</style>

            <div className="pf-faq-subhead">
              <span className="pf-faq-eyebrow">
                Guía jurídica · CDMX y Estado de México
              </span>
              <p className="pf-faq-intro">
                Seleccione una especialidad o una pregunta para consultar los
                detalles y escribirnos directamente por WhatsApp.
              </p>
            </div>

            <div
              className="pf-faq-filters"
              role="tablist"
              aria-label="Filtrar preguntas por especialidad"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedSectionId === "all"}
                className={`pf-faq-filter-btn ${
                  selectedSectionId === "all"
                    ? "pf-faq-filter-btn--active"
                    : ""
                }`}
                onClick={() => setSelectedSectionId("all")}
              >
                Todas ({faqSections.reduce((sum, s) => sum + s.items.length, 0)})
              </button>
              {faqSections.map((section) => {
                const isActive = selectedSectionId === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`pf-faq-filter-btn ${
                      isActive ? "pf-faq-filter-btn--active" : ""
                    }`}
                    onClick={() => {
                      setSelectedSectionId(section.id);
                      setOpenQuestionId(section.items[0]?.id ?? null);
                    }}
                  >
                    {section.title}
                  </button>
                );
              })}
            </div>

            <div className="pf-faq-groups">
              {visibleSections.map((section) => (
                <div key={section.id} className="pf-faq-group">
                  <h3 className="pf-faq-group-title">{section.title}</h3>
                  <div className="pf-faq-list">
                    {section.items.map((item) => {
                      const isOpen = openQuestionId === item.id;
                      const panelId = `pf-faq-panel-${item.id}`;
                      const triggerId = `pf-faq-trigger-${item.id}`;
                      return (
                        <div
                          key={item.id}
                          className={`pf-faq-item ${
                            isOpen ? "pf-faq-item--open" : ""
                          }`}
                        >
                          <button
                            id={triggerId}
                            type="button"
                            className="pf-faq-trigger"
                            onClick={() => handleToggle(item.id)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                          >
                            <span>{item.question}</span>
                            <span className="pf-faq-icon" aria-hidden="true">
                              {isOpen ? "−" : "+"}
                            </span>
                          </button>
                          {isOpen && (
                            <div
                              id={panelId}
                              role="region"
                              aria-labelledby={triggerId}
                              className="pf-faq-panel"
                            >
                              <p className="pf-faq-answer">{item.answer}</p>
                              <ContactoWhatsApp
                                sectionTitle={section.title}
                                question={item.question}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="faq-note">
            Esta información es orientativa y no sustituye una asesoría jurídica personalizada.
            Cada caso es distinto: consúltenos para revisar su situación.
          </p>
        </div>
      </section>

      <LegalAdviceCta />
    </>
  );
}
