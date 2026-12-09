import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Award, BookOpen, CalendarDays, Clock3, FileText, GraduationCap, Mail, Scale, Shirt, type LucideIcon } from "lucide-react";
import { SiteLayout } from "@/components/school/site-layout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const heroImage = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&h=630&q=85";

export const Route = createFileRoute("/bachillerato")({
  component: HighSchoolPage,
  head: () => ({
    meta: [
      { title: "Bachillerato — Colegio Emilio Valenzuela" },
      { name: "description", content: "Bachillerato del Colegio Emilio Valenzuela: formación integral, espíritu crítico, valores católicos y acompañamiento de sexto a once." },
      { property: "og:title", content: "Bachillerato — Colegio Emilio Valenzuela" },
      { property: "og:description", content: "Conoce Primera y Segunda Sección, sus horarios, uniformes y documentos institucionales." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImage },
    ],
  }),
});

const introParagraphs = [
  "Estudiar el Bachillerato en el Emilio prepara a los estudiantes para la vida y las demandas actuales mediante una formación integral con espíritu crítico, valores católicos, alteridad y vanguardia académica y científica. Este proceso se impulsa a través de tutorías, orientación escolar, pruebas de Uno internacional, seguimiento de metas y una amplia oferta formativa que incluye artes, deporte, banda marcial e intercambios o encuentros culturales.",
  "Asimismo, el colegio acompaña de cerca a las familias con un trato honesto y espacios como Escuela de padres, Tips para papás, semáforos y entrega de resultados, sosteniendo una comunicación respetuosa, clara y oportuna por canales como Phidias, la página web, café con el rector y reuniones periódicas. Todo ello se respalda en docentes y tutores que guían desde su experiencia de vida, fe, testimonio y pasión por el conocimiento.",
];

type DocKey = "manual" | "horario_s1" | "uniformes_s1" | "horario_s2" | "uniformes_s2" | "cronograma" | "pei";

type SchoolDocument = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  email: string;
  bullets: string[];
};

const docsCatalog: Record<DocKey, SchoolDocument> = {
  horario_s1: {
    title: "Horario de Clases · Primera Sección",
    subtitle: "Grados 6° a 8° · Colegio Emilio Valenzuela",
    icon: Clock3,
    email: "bachillerato1@emiliovalenzuela.edu.co",
    bullets: ["Distribución por curso: bloques semanales de asignaturas, idiomas y laboratorios.", "Acompañamiento: dirección de grupo, tutorías y espacios de orientación escolar.", "El documento oficial puede solicitarse directamente a la secretaría de sección."],
  },
  uniformes_s1: {
    title: "Horario de Uniformes · Primera Sección",
    subtitle: "Grados 6° a 8° · Colegio Emilio Valenzuela",
    icon: Shirt,
    email: "bachillerato1@emiliovalenzuela.edu.co",
    bullets: ["Uniforme de diario: días asignados según la programación de cada curso.", "Uniforme de Educación Física: días correspondientes a clases deportivas y actividades físicas.", "El documento oficial puede solicitarse directamente a la secretaría de sección."],
  },
  horario_s2: {
    title: "Horario de Clases · Segunda Sección",
    subtitle: "Grados 9° a 11° · Colegio Emilio Valenzuela",
    icon: Clock3,
    email: "bachillerato2@emiliovalenzuela.edu.co",
    bullets: ["Distribución por curso: bloques semanales por áreas, profundización y orientación vocacional.", "Seguimiento académico: asesorías y preparación para pruebas institucionales y externas.", "El documento oficial puede solicitarse directamente a la secretaría de sección."],
  },
  uniformes_s2: {
    title: "Horario de Uniformes · Segunda Sección",
    subtitle: "Grados 9° a 11° · Colegio Emilio Valenzuela",
    icon: Shirt,
    email: "bachillerato2@emiliovalenzuela.edu.co",
    bullets: ["Uniforme de diario: días asignados para cada grado de Segunda Sección.", "Uniforme de Educación Física: días de clase práctica y actividades deportivas.", "El documento oficial puede solicitarse directamente a la secretaría de sección."],
  },
  manual: {
    title: "Manual de Convivencia Escolar",
    subtitle: "Pacto de Convivencia · Colegio Emilio Valenzuela",
    icon: Scale,
    email: "secretaria.academica@emiliovalenzuela.edu.co",
    bullets: ["Derechos y deberes: participación, respeto mutuo y corresponsabilidad de estudiantes y familias.", "Ruta de Atención Integral: protocolos de promoción, prevención, atención y seguimiento escolar.", "Estímulos y reconocimientos: distinciones al mérito académico, deportivo, cultural y en valores valenzuelistas."],
  },
  cronograma: {
    title: "Cronograma de Bachillerato",
    subtitle: "Calendario Académico y Actividades · Colegio Emilio Valenzuela",
    icon: CalendarDays,
    email: "secretaria.academica@emiliovalenzuela.edu.co",
    bullets: ["Periodos académicos: fechas de inicio, cortes evaluativos, nivelaciones y entregas de boletines.", "Vida escolar y encuentros: escuelas de padres, ferias académicas, muestras artísticas y jornadas deportivas.", "Salidas pedagógicas: visitas formativas y actividades complementarias programadas por sección."],
  },
  pei: {
    title: "Proyecto Educativo Institucional · PEI 2027",
    subtitle: "Horizonte Institucional · Colegio Emilio Valenzuela",
    icon: BookOpen,
    email: "secretaria.academica@emiliovalenzuela.edu.co",
    bullets: ["Identidad y principios: formación católica, humanista y comprometida con el entorno social.", "Modelo pedagógico: desarrollo de competencias, pensamiento crítico y bilingüismo en Bachillerato.", "Gestión y proyección: mejoramiento continuo y acompañamiento hacia la educación superior."],
  },
};

const sections = [
  {
    title: "PRIMERA SECCIÓN",
    grades: "GRADOS 6° A 8°",
    image: heroImage,
    alt: "Estudiantes de Primera Sección de Bachillerato",
    icon: GraduationCap,
    documents: [
      { key: "horario_s1" as const, label: "Horario de Clases", icon: Clock3 },
      { key: "uniformes_s1" as const, label: "Horario de Uniformes", icon: Shirt },
    ],
  },
  {
    title: "SEGUNDA SECCIÓN",
    grades: "GRADOS 9° A 11°",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    alt: "Estudiantes de Segunda Sección de Bachillerato",
    icon: Award,
    documents: [
      { key: "horario_s2" as const, label: "Horario de Clases", icon: Clock3 },
      { key: "uniformes_s2" as const, label: "Horario de Uniformes", icon: Shirt },
    ],
  },
];

const generalDocuments: { key: DocKey; title: string; icon: LucideIcon; style: string }[] = [
  { key: "manual", title: "Manual de Convivencia", icon: Scale, style: "border-brick bg-brick text-paper hover:bg-brick/90" },
  { key: "cronograma", title: "Cronograma", icon: CalendarDays, style: "border-ink bg-paper text-ink hover:bg-highlight" },
  { key: "pei", title: "PEI 2027", icon: BookOpen, style: "border-ink bg-navigation text-paper hover:bg-ink" },
];

function HighSchoolPage() {
  const [fullTextOpen, setFullTextOpen] = useState(false);
  const [activeDoc, setActiveDoc] = useState<DocKey | null>(null);
  const document = activeDoc ? docsCatalog[activeDoc] : null;
  const DocumentIcon = document?.icon ?? FileText;
  const documentRequest = document
    ? `mailto:${document.email}?subject=${encodeURIComponent(`Solicitud: ${document.title}`)}&body=${encodeURIComponent(`Cordial saludo,\n\nMe gustaría recibir el documento oficial «${document.title}».\n\nGracias.`)}`
    : "mailto:secretaria.academica@emiliovalenzuela.edu.co";

  return (
    <SiteLayout>
      <main className="w-full overflow-x-hidden bg-panel px-5 py-12 text-ink sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-6xl space-y-20 lg:space-y-28">
          <section aria-labelledby="bachillerato-title" className="animate-rise grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-14">
            <div className="space-y-5 md:col-span-6 lg:space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2" aria-hidden="true"><span className="size-2.5 rounded-full bg-brick" /><span className="size-2.5 rounded-full bg-highlight" /><span className="size-2.5 rounded-full bg-navigation" /></div>
                <p className="text-[11px] font-semibold uppercase text-ink-soft sm:text-xs">~ BACHILLERATO EMILIO VALENZUELA ~</p>
              </div>
              <h1 id="bachillerato-title" className="text-3xl font-extrabold leading-[1.15] text-ink sm:text-4xl sm:leading-[1.18] lg:text-[50px]">El bachillerato del <span className="mt-0.5 block text-brick">Emilio Valenzuela</span></h1>
              <div tabIndex={0} role="region" aria-label="Presentación de Bachillerato" className="conocenos-scroll max-h-[230px] space-y-4 overflow-y-auto pr-2.5 text-justify text-sm leading-[1.8] text-ink-soft sm:text-[15px]">
                {introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <Button variant="link" onClick={() => setFullTextOpen(true)} className="h-auto p-0 text-xs font-semibold text-brick underline decoration-brick underline-offset-4 sm:text-sm">Ver completo</Button>
            </div>
            <div className="flex justify-center md:col-span-6 md:justify-end">
              <div className="relative mx-auto w-full max-w-[460px] md:mx-0">
                <div aria-hidden="true" className="absolute -right-4 -top-4 size-28 rounded-[28px] bg-highlight" />
                <div aria-hidden="true" className="absolute -bottom-5 -left-5 size-24 rounded-full bg-brick/90" />
                <div className="relative z-10 aspect-[4/4.3] overflow-hidden rounded-[32px] bg-navigation shadow-xl">
                  <img src={heroImage} alt="Estudiantes de Bachillerato del Colegio Emilio Valenzuela" className="size-full object-cover object-center transition-transform duration-700 hover:scale-105" />
                </div>
              </div>
            </div>
          </section>

          <section aria-label="Horarios y uniformes por sección" className="animate-rise rounded-[24px] bg-brick p-4 shadow-lg sm:p-5 lg:p-6">
            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:gap-5">
              {sections.map((section) => {
                const SectionIcon = section.icon;
                return (
                  <article key={section.title} className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[22px] border-2 border-highlight bg-paper p-4 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-5">
                    <span aria-hidden="true" className="absolute left-5 top-0 z-20 h-1.5 w-11 rounded-b-full bg-highlight" />
                    <img src={section.image} alt="" loading="lazy" className="pointer-events-none absolute inset-0 size-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-paper/75 via-paper/55 to-paper/40" />
                    <div className="relative z-10">
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-highlight text-ink shadow-sm"><SectionIcon aria-hidden="true" className="size-4" /></span>
                        <span className="rounded-full border border-highlight bg-highlight/25 px-2.5 py-0.5 text-[9.5px] font-bold uppercase text-ink">{section.grades}</span>
                      </div>
                      <h2 className="text-base font-extrabold leading-snug text-ink sm:text-lg">{section.title}</h2>
                      <div className="my-2 flex items-center gap-2"><span className="h-px flex-1 bg-line" /><span className="size-1.5 rounded-full bg-brick" /></div>
                      <p className="mb-3 text-[11px] font-medium leading-snug text-ink-soft">Horarios vigentes de clases y uniformes</p>
                    </div>
                    <div className="relative z-10 flex flex-wrap items-center gap-2">
                      {section.documents.map((doc, index) => {
                        const Icon = doc.icon;
                        return <Button key={doc.key} type="button" onClick={() => setActiveDoc(doc.key)} className={`h-auto rounded-full px-3 py-1.5 text-[10.5px] font-semibold ${index === 0 ? "bg-brick text-paper hover:bg-ink" : "border border-ink bg-paper text-ink hover:bg-highlight"}`}><Icon aria-hidden="true" className="size-3.5" />{doc.label}</Button>;
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <div className="flex animate-rise flex-wrap items-center justify-center gap-3.5 pt-1 sm:gap-4">
            {generalDocuments.map((doc) => {
              const Icon = doc.icon;
              return (
                <Button key={doc.key} type="button" onClick={() => setActiveDoc(doc.key)} className={`group h-auto justify-between gap-3.5 rounded-full border py-2.5 pl-2.5 pr-5 shadow-md transition hover:-translate-y-0.5 ${doc.style}`}>
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full ${doc.key === "manual" ? "bg-paper text-brick" : "bg-highlight text-ink"}`}><Icon aria-hidden="true" className="size-5" /></span>
                  <span className="text-left leading-tight"><span className="block text-xs font-bold sm:text-sm">{doc.title}</span><span className="block text-[10px] font-normal opacity-85">Consultar y solicitar PDF</span></span>
                  <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Button>
              );
            })}
          </div>
        </div>
      </main>

      <Dialog open={fullTextOpen} onOpenChange={setFullTextOpen}>
        <DialogContent className="max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-[28px] bg-paper p-6 text-ink sm:p-8">
          <DialogHeader className="border-b border-line pb-4">
            <p className="text-[11px] font-semibold uppercase text-brick">~ BACHILLERATO EMILIO VALENZUELA ~</p>
            <DialogTitle className="text-xl font-extrabold leading-tight sm:text-2xl">El bachillerato del <span className="text-brick">Emilio Valenzuela</span></DialogTitle>
            <DialogDescription>Formación integral, acompañamiento y vanguardia académica.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2 text-justify text-sm leading-[1.85] text-ink-soft sm:text-[15px]">{introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <div className="flex justify-end border-t border-line pt-4"><Button onClick={() => setFullTextOpen(false)} className="rounded-full bg-brick text-xs text-paper hover:bg-ink">Cerrar ventana</Button></div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDoc !== null} onOpenChange={(open) => { if (!open) setActiveDoc(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-lg rounded-[28px] bg-paper p-6 text-ink sm:p-7">
          {document && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brick text-paper"><DocumentIcon aria-hidden="true" /></span>
                  <div className="text-left"><DialogTitle className="text-lg leading-tight">{document.title}</DialogTitle><DialogDescription className="mt-0.5 text-xs">{document.subtitle}</DialogDescription></div>
                </div>
              </DialogHeader>
              <div className="space-y-2.5 rounded-2xl bg-panel p-4 text-xs leading-relaxed text-ink-soft">
                <p className="font-semibold text-ink">Información institucional:</p>
                <ul className="list-disc space-y-1.5 pl-4">{document.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
              <p className="text-[11px] leading-relaxed text-ink-soft">El PDF oficial no está publicado en este archivo de diseño. Puedes solicitarlo directamente a la dependencia responsable.</p>
              <div className="flex flex-wrap items-center justify-end gap-2.5">
                <Button type="button" variant="outline" onClick={() => setActiveDoc(null)} className="rounded-full border-line text-xs text-ink hover:bg-panel">Cerrar</Button>
                <Button asChild className="rounded-full bg-brick text-xs text-paper hover:bg-ink"><a href={documentRequest}><Mail aria-hidden="true" className="size-3.5" />Solicitar documento</a></Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
