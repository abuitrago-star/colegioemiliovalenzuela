import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Briefcase, GraduationCap, Plus, Send } from "lucide-react";
import { SiteLayout } from "@/components/school/site-layout";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import gardenAsset from "@/assets/fachada-1.jpg.asset.json";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admisiones")({
  component: AdmissionsPage,
  head: () => ({
    meta: [
      { title: "Admisiones 2027 — Colegio Emilio Valenzuela" },
      { name: "description", content: "Conoce los cuatro pasos del proceso de admisión 2027 del Colegio Emilio Valenzuela y preinscribe a tu hijo." },
      { property: "og:title", content: "Admisiones 2027 — Colegio Emilio Valenzuela" },
      { property: "og:description", content: "Proceso de admisión 2027 paso a paso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const img = (id: string, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;

const steps = [
  { title: "Charla informativa", img: img("1523240795612-9a054b0db644"), text: "Primer acercamiento para conocer el proyecto educativo, la formación integral del colegio y recorrer sus espacios." },
  { title: "Compra de formulario e inicio de proceso", img: img("1434030216411-0b793f4b4173"), text: "Inscripción formal donde la familia diligencia el formulario y entrega la información requerida." },
  { title: "Evaluación y entrevista familiar", img: img("1577896851231-70ef18881754"), text: "Espacio para conocer al aspirante y su entorno familiar, mediante actividades, posibles pruebas y un encuentro con el colegio para identificar afinidad con el proyecto educativo." },
  { title: "Resultados y proceso de matrícula", img: img("1509062522246-3755977927d7"), text: "Comunicación de la decisión y, en caso de ser admitido, formalización de la matrícula." },
];

const tourSlides = [
  { tab: "Campus", title: "Campus Principal y Zonas Verdes", desc: "Espacios amplios diseñados para el aprendizaje activo, la convivencia y el contacto con la naturaleza.", img: img("1562774053-701939374585", 1000) },
  { tab: "Laboratorios", title: "Laboratorios de Ciencia y Tecnología", desc: "Aulas dotadas con herramientas STEM, robótica y experimentación práctica para todos los niveles.", img: img("1532094349884-543bc11b234d", 1000) },
  { tab: "Canchas Deportivas", title: "Escenarios Deportivos y Recreación", desc: "Canchas reglamentarias de fútbol, baloncesto y zonas seguras para el desarrollo físico integral.", img: img("1517466787929-bc90951d0974", 1000) },
];

const faqs = [
  { q: "¿Cuándo inician las inscripciones para 2027?", a: "El proceso de admisión 2027 ya está abierto. Puedes registrarte desde esta página o agendar una visita para conocer el colegio." },
  { q: "¿Qué grados ofrece el colegio?", a: "Contamos con Preescolar (Prejardín a Transición), Básica Primaria, Básica Secundaria y Educación Media." },
  { q: "¿Cuál es el calendario académico?", a: "Somos un colegio de Calendario A: el año escolar va de enero a diciembre." },
  { q: "¿Qué idiomas se enseñan?", a: "Ofrecemos formación multilingüe en inglés, francés, alemán, portugués e italiano." },
  { q: "¿Cómo son los pasos del proceso de admisión?", a: "Charla informativa, compra de formulario e inicio de proceso, evaluación y entrevista familiar, y finalmente resultados y matrícula." },
  { q: "¿Con quién me comunico para resolver dudas?", a: "Escríbenos a admisiones@emiliovalenzuela.edu.co o llámanos al 312 480 44 41." },
];

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6" aria-labelledby="faq-title">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-brick">Centro de ayuda</span>
        <h2 id="faq-title" className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">Preguntas frecuentes</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-ink-soft">Encuentra respuestas rápidas a las dudas más comunes sobre el proceso de admisión.</p>
      </div>
      <div className="space-y-3">
        {faqs.map((f, i) => {
          const active = open === i;
          return (
            <div key={f.q} className={`overflow-hidden rounded-xl border bg-paper transition-[border-color,box-shadow] duration-300 hover:border-brick ${active ? "border-brick shadow-md" : "border-line"}`}>
              <button type="button" aria-expanded={active} aria-controls={`faq-${i}`} onClick={() => setOpen(active ? null : i)} className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold transition-colors hover:bg-brick-soft hover:text-brick sm:text-base ${active ? "bg-brick-soft text-brick" : "text-ink"}`}>
                <span>{i + 1}. {f.q}</span>
                <Plus aria-hidden="true" className={`size-5 shrink-0 text-brick transition-transform duration-300 ${active ? "rotate-45" : ""}`} />
              </button>
              <div id={`faq-${i}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden"><p className="px-5 pb-5 pt-1 text-sm leading-relaxed text-ink-soft">{f.a}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const field = "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm focus:border-brick focus:outline-hidden focus:ring-2 focus:ring-brick/20";
const label = "mb-1 block text-xs font-semibold text-ink";

function mailto(to: string, subject: string, form: HTMLFormElement) {
  const lines = Array.from(new FormData(form).entries()).map(([k, v]) => `${k}: ${String(v)}`);
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

function AdmissionsPage() {
  const [flipped, setFlipped] = useState<number | null>(null);
  const [register, setRegister] = useState<string | null>(null);
  const [info, setInfo] = useState(false);
  const [tour, setTour] = useState<number | null>(null);
  const [work, setWork] = useState(false);

  const submitRegister = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mailto("admisiones@emiliovalenzuela.edu.co", register ?? "Admisiones 2027", e.currentTarget);
    setRegister(null);
  };
  const submitWork = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mailto("contactenos@emiliovalenzuela.edu.co", "Postulación Familia Emilista", e.currentTarget);
    setWork(false);
  };

  return (
    <SiteLayout>
      <main className="w-full overflow-x-hidden bg-paper">
        <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden md:h-[75vh]" aria-label="Admisiones 2027">
          <img src={gardenAsset.url} alt="Patio y jardines del Colegio Emilio Valenzuela" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-ink/60" />
          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-start justify-center px-5 sm:px-10 lg:px-16">
            <p className="animate-rise text-sm font-medium uppercase text-paper/85">Colegio Emilio Valenzuela</p>
            <h1 className="animate-rise-delay-1 mt-4 font-display text-4xl font-bold leading-tight text-paper md:text-5xl lg:text-6xl">ADMISIONES 2027</h1>
            <Button onClick={() => setRegister("Admisiones 2027 - Registro General")} className="animate-rise-delay-2 mt-8 h-auto bg-brick px-6 py-3 font-semibold text-paper hover:bg-paper hover:text-ink">Agenda tu visita</Button>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
          <h2 className="animate-rise mx-auto mb-10 text-center text-2xl font-extrabold leading-tight tracking-tight text-brick sm:text-3xl lg:whitespace-nowrap lg:text-4xl">
            ¿Cómo podrás participar en el proceso de admisión?
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div
                key={step.title}
                role="button"
                tabIndex={0}
                aria-label={`Paso ${i + 1}: ${step.title}. Pasa el cursor o toca para girar.`}
                onClick={() => setFlipped((f) => (f === i ? null : i))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((f) => (f === i ? null : i)); }
                }}
                className={`flip-card animate-rise cursor-pointer ${flipped === i ? "is-flipped" : ""}`}
                style={{ animationDelay: `${(i + 1) * 100}ms` }}
              >
                <div className="flip-card-inner rounded-[1.25rem] shadow-lg">
                  <div className="flip-face flex flex-col justify-end bg-brick p-5 text-paper sm:p-6">
                    <img src={step.img} alt={step.title} loading="lazy" className="absolute inset-0 size-full object-cover" />
                    <div className="admissions-shade absolute inset-0" />
                    <div className="relative">
                      <span className="mb-1 block text-xs font-extrabold uppercase tracking-widest">Paso {i + 1}</span>
                      <h2 className="text-lg font-bold leading-snug xl:text-xl">{step.title}</h2>
                    </div>
                  </div>
                  <div className="flip-face flip-back flex flex-col items-center justify-center gap-2.5 bg-brick p-5 text-center text-paper">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-highlight">Paso {i + 1}</span>
                    <p className="text-xs font-medium leading-relaxed sm:text-[13px]">{step.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setRegister("Admisiones 2027 - Registro General")}
            className="shine-band group relative flex w-full flex-col items-center justify-between gap-3 overflow-hidden rounded-2xl bg-linear-to-r from-sky-500 to-blue-700 px-6 py-6 text-paper shadow-lg transition-shadow hover:shadow-xl sm:flex-row sm:px-10"
          >
            <span className="text-2xl font-extrabold sm:text-4xl">ADMISIONES 2027</span>
            <span className="rounded-lg bg-highlight px-5 py-2 font-bold text-ink transition-transform group-hover:scale-105">Regístrate aquí</span>
          </button>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {[
              { tag: "Formación Integral", title: "Descubre nuestra excelencia académica", text: "Conoce los énfasis pedagógicos, idiomas y actividades extracurriculares que potencian su talento.", img: img("1503676260728-1c00da094a0b", 900), alt: "Estudiantes en el aula", open: () => setInfo(true) },
              { tag: "Tour virtual", title: "¡Conoce el Emilio!", text: "Explora nuestras aulas, laboratorios, zonas verdes y escenarios deportivos desde cualquier lugar.", img: img("1562774053-701939374585", 900), alt: "Instalaciones del colegio", open: () => setTour(0) },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={card.open}
                className="formation-card group relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl bg-brick p-6 text-left text-paper shadow-md sm:h-72 sm:p-8"
              >
                <img src={card.img} alt={card.alt} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="admissions-shade absolute inset-0" />
                <div className="relative">
                  <span className="mb-2 inline-block rounded-md bg-paper px-3 py-1 text-xs font-bold text-brick">{card.tag}</span>
                  <h3 className="text-xl font-bold transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">{card.title}</h3>
                  <p className="mt-1 max-w-md text-xs text-paper/90 sm:text-sm">{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="relative w-full overflow-hidden bg-navigation">
          <div className="absolute inset-y-0 right-0 w-full md:w-3/5">
            <img src={img("1517466787929-bc90951d0974", 1200)} alt="Estudiantes jugando fútbol en la cancha" loading="lazy" className="size-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-linear-to-r from-navigation via-navigation/70 to-transparent" />
          </div>
          <div className="relative mx-auto flex min-h-[220px] max-w-6xl items-center px-6 py-10 sm:px-8 lg:px-12">
            <div className="max-w-lg">
              <h2 className="text-xl font-extrabold uppercase tracking-wide text-paper sm:text-2xl md:text-3xl">¡Trabaja con nosotros!</h2>
              <p className="mt-1.5 text-sm text-paper/80 sm:text-base">Ven y forma parte de la familia Emilista</p>
              <button type="button" onClick={() => setWork(true)} className="btn-shine mt-5 inline-flex items-center gap-2 rounded-lg bg-highlight px-6 py-2.5 text-xs font-bold text-ink shadow-md transition-transform hover:-translate-y-0.5 sm:text-sm">
                Enviar correo <Send aria-hidden="true" className="size-3.5" />
              </button>
            </div>
          </div>
        </section>
        <FaqSection />
      </main>

      <Dialog open={register !== null} onOpenChange={(o) => !o && setRegister(null)}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-brick-soft text-brick"><GraduationCap aria-hidden="true" /></span>
              <div className="text-left">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brick">{register}</span>
                <DialogTitle>Registro de Aspirante</DialogTitle>
              </div>
            </div>
            <DialogDescription>Al enviar se abrirá tu correo con los datos listos para Admisiones.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submitRegister} className="space-y-3.5">
            <div><label className={label} htmlFor="r-name">Nombre del acudiente</label><input id="r-name" name="Acudiente" required placeholder="Ej. Carolina Martínez" className={field} /></div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div><label className={label} htmlFor="r-mail">Correo electrónico</label><input id="r-mail" name="Correo" type="email" required placeholder="correo@ejemplo.com" className={field} /></div>
              <div><label className={label} htmlFor="r-tel">Teléfono / WhatsApp</label><input id="r-tel" name="Teléfono" type="tel" required placeholder="300 123 4567" className={field} /></div>
            </div>
            <div>
              <label className={label} htmlFor="r-grade">Grado al que aspira (2027)</label>
              <select id="r-grade" name="Grado" required className={field} defaultValue="">
                <option value="" disabled>Selecciona un nivel...</option>
                <option>Preescolar (Prejardín - Transición)</option>
                <option>Básica Primaria (1° a 5°)</option>
                <option>Básica Secundaria (6° a 9°)</option>
                <option>Educación Media (10° a 11°)</option>
              </select>
            </div>
            <button type="submit" className="mt-2 w-full rounded-xl bg-brick px-4 py-3 text-sm font-bold text-paper shadow-md transition-colors hover:bg-brick/90">Enviar preinscripción</button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={info} onOpenChange={setInfo}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <span className="w-fit rounded-full bg-brick-soft px-2.5 py-0.5 text-[11px] font-bold uppercase text-brick">Información</span>
            <DialogTitle>Proyecto Educativo Emilista</DialogTitle>
            <DialogDescription className="leading-relaxed">Formamos líderes íntegros con excelencia académica, bilingüismo progresivo, deporte formativo y desarrollo socioemocional en un entorno seguro y natural.</DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setInfo(false)} className="rounded-xl bg-panel px-4 py-2 text-xs font-semibold text-ink hover:bg-line">Cerrar</button>
            <button type="button" onClick={() => { setInfo(false); setRegister("Consulta de Admisiones"); }} className="rounded-xl bg-brick px-4 py-2 text-xs font-semibold text-paper hover:bg-brick/90">Iniciar inscripción</button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={tour !== null} onOpenChange={(o) => !o && setTour(null)}>
        <DialogContent className="max-w-2xl overflow-hidden rounded-2xl p-0">
          {tour !== null && tourSlides[tour] && (
            <>
              <div className="relative h-64 bg-ink sm:h-80">
                <img src={tourSlides[tour]!.img} alt={tourSlides[tour]!.title} className="size-full object-cover" />
                <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/80 via-transparent to-black/20 p-6 text-paper">
                  <span className="mb-1 w-fit rounded bg-brick px-2.5 py-0.5 text-[11px] font-bold uppercase">Tour Virtual 360°</span>
                  <DialogTitle className="text-xl font-bold">{tourSlides[tour]!.title}</DialogTitle>
                  <DialogDescription className="mt-1 text-xs text-paper/85 sm:text-sm">{tourSlides[tour]!.desc}</DialogDescription>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-panel p-4">
                <div className="flex flex-wrap gap-2">
                  {tourSlides.map((s, i) => (
                    <button key={s.tab} type="button" onClick={() => setTour(i)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${tour === i ? "bg-brick text-paper" : "border border-line bg-paper text-ink hover:bg-brick-soft"}`}>{s.tab}</button>
                  ))}
                </div>
                <button type="button" onClick={() => { setTour(null); setRegister("Visita Guiada Presencial"); }} className="text-xs font-bold text-brick hover:underline">Agendar visita presencial →</button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={work} onOpenChange={setWork}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-highlight/30 text-ink"><Briefcase aria-hidden="true" /></span>
              <div className="text-left">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brick">Talento Humano</span>
                <DialogTitle>Únete a la familia Emilista</DialogTitle>
              </div>
            </div>
            <DialogDescription>Al enviar se abrirá tu correo con tus datos listos.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submitWork} className="space-y-3.5">
            <div><label className={label} htmlFor="w-name">Nombre completo</label><input id="w-name" name="Nombre" required placeholder="Ej. Andrés Gómez" className={field} /></div>
            <div>
              <label className={label} htmlFor="w-area">Área de interés</label>
              <select id="w-area" name="Área" required className={field}>
                <option>Docencia / Pedagogía</option>
                <option>Educación Física y Deportes</option>
                <option>Psicoorientación</option>
                <option>Área Administrativa y Logística</option>
              </select>
            </div>
            <div><label className={label} htmlFor="w-mail">Correo electrónico</label><input id="w-mail" name="Correo" type="email" required placeholder="tu.correo@ejemplo.com" className={field} /></div>
            <button type="submit" className="w-full rounded-xl bg-highlight px-4 py-2.5 text-sm font-bold text-ink shadow-sm transition-opacity hover:opacity-90">Enviar postulación</button>
          </form>
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
