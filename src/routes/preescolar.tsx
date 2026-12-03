import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarClock, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, HeartHandshake, Play, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/school/site-layout";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { experiencesData, pillarsData, schedulesByLevel } from "@/components/school/preschool-data";

export const Route = createFileRoute("/preescolar")({
  component: PreschoolPage,
  head: () => ({
    meta: [
      { title: "Preescolar — Colegio Emilio Valenzuela" },
      { name: "description", content: "Preescolar del Colegio Emilio Valenzuela: formación católica y en valores, bilingüismo y ambientes lúdicos rodeados de naturaleza." },
      { property: "og:title", content: "Preescolar — Colegio Emilio Valenzuela" },
      { property: "og:description", content: "Pre-Jardín, Jardín y Transición en ambientes cálidos, lúdicos y naturales." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const levels = [
  { id: "prejardin", label: "Pre-Jardín (3 años)" },
  { id: "jardin", label: "Jardín (4 años)" },
  { id: "transicion", label: "Transición (5 años)" },
] as const;

const infoColumns = [
  { tag: "PILAR EDUCATIVO", title: "Conoce nuestro Proyecto Educativo", text: "Descubre cómo integramos la formación católica en valores, el bilingüismo natural y el aprendizaje experiencial en cada dimensión del ser." },
  { tag: "GUÍA PARA FAMILIAS", title: "Preguntas Frecuentes de Padres", text: "Resuelve tus inquietudes sobre edades de ingreso, adaptación escolar, rutas, alimentación, natación y acompañamiento de tutores." },
  { tag: "PASO A PASO", title: "Cronograma de Admisiones", text: "Conoce las fechas de jornadas de puertas abiertas (Open House), entrevistas familiares y formalización de matrícula para el próximo año." },
];

const eyebrow = "text-xs font-bold uppercase tracking-[0.2em] text-brick";
const field = "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm focus:border-brick focus:outline-hidden focus:ring-2 focus:ring-brick/20";

type Experience = (typeof experiencesData)[number];

function PreschoolPage() {
  const [filter, setFilter] = useState<string | null>(null);
  const [detail, setDetail] = useState<Experience | null>(null);
  const [schedule, setSchedule] = useState<string | null>(null);
  const [pillar, setPillar] = useState(0);
  const [tab, setTab] = useState<"musica" | "natacion">("musica");
  const [video, setVideo] = useState(false);
  const [visit, setVisit] = useState(false);
  const [info, setInfo] = useState<number | null>(null);

  const shown = filter ? experiencesData.filter((e) => e.id === filter) : experiencesData;
  const level = levels.find((l) => l.id === schedule) ?? levels[0];
  const rows = schedulesByLevel[level.id];
  const pillarPage = pillarsData[pillar] ?? [];
  const openInfo = info === null ? null : infoColumns[info];

  const submitVisit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = Array.from(new FormData(e.currentTarget).entries()).map(([k, v]) => `${k}: ${String(v)}`);
    window.location.href = `mailto:admisiones@emiliovalenzuela.edu.co?subject=${encodeURIComponent("Visita Preescolar")}&body=${encodeURIComponent(lines.join("\n"))}`;
    setVisit(false);
  };

  const InfoColumns = () => (
    <div className="mt-10 grid gap-6 border-t-2 border-dashed border-line pt-10 md:grid-cols-3">
      {infoColumns.map((c, i) => (
        <div key={c.title} className="rounded-2xl bg-paper p-6 shadow-sm ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgb(196_30_58/0.18)]">
          <span className={eyebrow}>{c.tag}</span>
          <h4 className="mt-2 font-display text-lg font-bold text-ink">{c.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.text}</p>
          <button type="button" onClick={() => setInfo(i)} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brick hover:underline">
            Leer más <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <SiteLayout>
      <main className="w-full overflow-x-hidden bg-paper">
        <section className="relative overflow-hidden bg-panel pb-20 pt-12 lg:pb-28 lg:pt-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
            <div className="animate-rise space-y-6 lg:col-span-6">
              <div className="space-y-2">
                <div className="flex gap-2"><span className="size-2.5 rounded-full bg-brick" /><span className="size-2.5 rounded-full bg-highlight" /><span className="size-2.5 rounded-full bg-ink" /></div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/75">~ PREESCOLAR EMILIO VALENZUELA ~</p>
              </div>
              <h1 className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">El preescolar del <span className="text-brick">Emilio Valenzuela</span></h1>
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-line bg-paper px-4 py-2.5 shadow-sm">
                <span aria-hidden="true">🎨</span>
                <p className="font-display text-sm font-semibold text-ink sm:text-base">“With laughter and colors, every day is a new adventure in our preschool”</p>
              </div>
              <p className="leading-relaxed text-ink-soft sm:text-[17px]">En la sección de Preescolar del Emilio Valenzuela la felicidad de los niños y niñas es nuestro principal propósito, a través de, la formación católica y en valores propiciamos ambientes escolares cálidos, lúdicos, experienciales, rodeados de naturaleza que permiten a nuestros estudiantes desarrollar su autonomía, explorar el entorno, imaginar y crear de acuerdo a sus gustos desde las diferentes dimensiones del ser.</p>
              <button type="button" onClick={() => setSchedule("prejardin")} className="group inline-flex items-center gap-4 rounded-full bg-brick p-2.5 pr-6 text-paper shadow-lg transition-all hover:-translate-y-1 hover:bg-highlight hover:text-ink">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper text-brick transition-transform group-hover:rotate-12"><CalendarClock aria-hidden="true" className="size-6" /></span>
                <span className="text-left"><span className="block font-display font-bold leading-tight sm:text-lg">Explorar Horario de Clases</span><span className="block text-xs opacity-90">Ver jornadas de Pre-Jardín, Jardín y Transición</span></span>
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-wider text-ink">
                <a href="#ser-saber" className="underline decoration-brick decoration-2 underline-offset-4 hover:text-brick">Formación en valores</a>
                <a href="#un-dia" className="underline decoration-brick decoration-2 underline-offset-4 hover:text-brick">Bilingüismo</a>
                <a href="#juego-viernes" className="underline decoration-brick decoration-2 underline-offset-4 hover:text-brick">Ambientes naturales</a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:col-span-6">
              <div className="absolute -right-4 -top-4 size-28 rounded-3xl bg-highlight/70" />
              <div className="absolute -bottom-6 -left-6 size-24 rounded-full bg-brick/80" />
              <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80" alt="Niños felices aprendiendo en Preescolar Emilio Valenzuela" className="relative aspect-square w-full rounded-[2.5rem] object-cover shadow-xl" />
              <div className="absolute -left-4 top-10 rounded-2xl bg-paper px-4 py-3 shadow-lg"><p className="text-sm font-bold text-ink">🎵 Semillero Musical</p><p className="text-xs text-ink-soft">Arte y expresión</p></div>
              <div className="absolute -right-3 bottom-10 rounded-2xl bg-paper px-4 py-3 shadow-lg"><p className="text-sm font-bold text-ink">🌱 Espacios Naturales</p><p className="text-xs text-ink-soft">Exploración libre</p></div>
            </div>
          </div>
        </section>

        <section id="un-dia" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-20 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <p className={eyebrow}>~ CURRÍCULO ESTRUCTURADO Y FLEXIBLE ~</p>
              <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">Un día para los niños en el preescolar</h2>
              <p className="leading-relaxed text-ink-soft">Contamos con un currículo estructurado y flexible que nos permite planear nuestras clases a partir de diferentes momentos de interacción.</p>
              <p className="leading-relaxed text-ink-soft">A través de la lúdica y los espacios experienciales los niños y niñas desarrollan habilidades socio-comunicativas, cognitivas, motrices y emocionales reflejado a través de la interacción en las diferentes áreas, involucrando el trabajo de proyectos integradores, salidas pedagógicas y días experienciales.</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {experiencesData.map((e) => (
                <button key={e.id} type="button" aria-pressed={filter === e.id} onClick={() => setFilter((f) => (f === e.id ? null : e.id))} className={`flex flex-col items-center gap-2 rounded-2xl p-4 text-center transition-all hover:-translate-y-1 ${filter === e.id ? "bg-brick text-paper shadow-lg" : "bg-panel text-ink hover:bg-brick-soft"}`}>
                  <span className="text-3xl" aria-hidden="true">{e.emoji}</span>
                  <span className="text-[11px] font-bold tracking-wide">{e.shortName}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-2xl font-bold text-ink">Experiencias que despiertan talentos</h3>
            <button type="button" onClick={() => setFilter(null)} className="rounded-full border-2 border-brick px-4 py-1.5 text-sm font-semibold text-brick hover:bg-brick hover:text-paper">Ver todas las áreas ({experiencesData.length})</button>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((e) => (
              <article key={e.id} className="group flex flex-col overflow-hidden rounded-2xl bg-paper shadow-sm ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgb(196_30_58/0.18)]">
                <div className="relative h-48 overflow-hidden"><img src={e.image} alt={e.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" /><span className="absolute left-3 top-3 rounded-full bg-brick px-3 py-1 text-[10px] font-bold text-paper">{e.badge}</span></div>
                <div className="flex grow flex-col p-5">
                  <h4 className="font-display text-lg font-bold text-ink">{e.emoji} {e.title}</h4>
                  <p className="text-xs font-semibold text-brick">{e.subtitle}</p>
                  <p className="mt-2 line-clamp-3 grow text-sm leading-relaxed text-ink-soft">{e.summary}</p>
                  <button type="button" onClick={() => setDetail(e)} className="mt-4 inline-flex items-center gap-1 self-start text-sm font-bold text-brick hover:underline">Leer más <ChevronRight aria-hidden="true" className="size-4" /></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="ser-saber" className="scroll-mt-32 bg-panel py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div className="relative mx-auto w-full max-w-md">
              <img src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80" alt="Acompañamiento socioemocional en Preescolar" loading="lazy" className="aspect-[8/7] w-full rounded-[3rem] object-cover shadow-xl outline-2 outline-offset-8 outline-dashed outline-brick/40" />
              <span className="absolute -bottom-4 right-6 rounded-full bg-highlight px-4 py-2 text-sm font-bold text-ink shadow-md">Acompañamiento Integral</span>
            </div>
            <div className="space-y-4">
              <p className={eyebrow}>~ FORMACIÓN HUMANA ~</p>
              <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">Desde su SER, vivir el saber y el saber hacer</h2>
              <p className="leading-relaxed text-ink-soft">La formación humana es uno de nuestros pilares, por tal razón el desarrollo socioemocional es parte fundamental del proceso.</p>
              <p className="leading-relaxed text-ink-soft">Los tutores y el equipo de orientación escolar acompañan a los estudiantes y padres de familia brindando diferentes estrategias desde la prevención, fortaleciendo vínculos seguros, la empatía y la alegría de crecer juntos.</p>
              <blockquote className="relative rounded-2xl bg-paper p-6 pl-12 italic text-ink shadow-sm"><span aria-hidden="true" className="absolute left-4 top-2 font-display text-5xl text-highlight">“</span>Educar el corazón desde la primera infancia permite que cada niño descubra su valor único, aprenda a convivir en armonía y construya bases sólidas para toda la vida.</blockquote>
              <div className="flex items-center gap-3 pt-2">
                <button type="button" aria-label="Anterior" onClick={() => setPillar((p) => (p + pillarsData.length - 1) % pillarsData.length)} className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-brick shadow hover:bg-brick hover:text-paper"><ChevronLeft aria-hidden="true" className="size-5" /></button>
                <div key={pillar} className="animate-rise grid min-w-0 grow gap-3 sm:grid-cols-2">
                  {pillarPage.map((p) => (
                    <div key={p.title} className="rounded-2xl bg-paper p-4 shadow-sm">
                      <p className="text-sm font-bold text-ink">{p.emoji} {p.title}</p>
                      <p className="text-[10px] font-bold tracking-wider text-brick">{p.role}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">{p.quote}</p>
                    </div>
                  ))}
                </div>
                <button type="button" aria-label="Siguiente" onClick={() => setPillar((p) => (p + 1) % pillarsData.length)} className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-brick shadow hover:bg-brick hover:text-paper"><ChevronRight aria-hidden="true" className="size-5" /></button>
              </div>
              <div className="flex justify-center gap-2">{pillarsData.map((_, i) => <button key={i} type="button" aria-label={`Página ${i + 1}`} onClick={() => setPillar(i)} className={`h-2 rounded-full transition-all ${pillar === i ? "w-6 bg-brick" : "w-2 bg-line"}`} />)}</div>
            </div>
          </div>
        </section>

        <section id="juego-viernes" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-20 sm:px-8">
          <div className="text-center">
            <p className={eyebrow}>~ LÚDICA COMO MEDIADORA ~</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Aprendizaje A Través Del Juego</h2>
            <p className="mx-auto mt-3 max-w-2xl text-ink-soft">Espacios donde la música, el movimiento acuático y los retos temáticos potencian cada habilidad de nuestros niños.</p>
          </div>
          <div className="mt-12 grid overflow-hidden rounded-3xl bg-paper shadow-md ring-1 ring-line md:grid-cols-2">
            <div className="p-8">
              <p className={eyebrow}>SEMILLERO MUSICAL & NATACIÓN</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">Desarrollo Motor, Artístico y Acuático</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {(["musica", "natacion"] as const).map((t) => <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === t ? "bg-brick text-paper" : "bg-panel text-ink hover:bg-brick-soft"}`}>{t === "musica" ? "🎵 Semillero Musical" : "🏊 Clases de Natación"}</button>)}
              </div>
              <div key={tab} className="animate-rise mt-5 space-y-4 text-sm leading-relaxed text-ink-soft">
                {tab === "musica" ? <p>Además de nuestras clases de música, el <strong>“semillero musical”</strong> es un espacio en el cual los niños y niñas tienen la oportunidad de explorar y potenciar sus habilidades de escucha y coordinación motora a través del reconocimiento de diferentes instrumentos demostrando sus talentos en los eventos institucionales.</p> : <p>Dentro del horario escolar nuestros niños y niñas tienen la posibilidad de asistir a <strong>clases de natación</strong> fortaleciendo así sus habilidades motrices y afianzando las destrezas y seguridad en los ambientes acuáticos.</p>}
                <ul className="space-y-1.5">{(tab === "musica" ? ["Escucha activa", "Coordinación motora", "Eventos institucionales"] : ["Dentro del horario escolar", "Seguridad acuática", "Destrezas motrices"]).map((h) => <li key={h} className="flex items-center gap-2 font-semibold text-ink"><CheckCircle2 aria-hidden="true" className="size-4 text-brick" />{h}</li>)}</ul>
              </div>
            </div>
            <div className="relative min-h-72">
              <img src={tab === "musica" ? "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=900&q=80" : "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=900&q=80"} alt="Semillero musical y natación en Preescolar" loading="lazy" className="absolute inset-0 size-full object-cover" />
              <span className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-bold text-ink">✨ Integrado en la jornada escolar</span>
            </div>
          </div>
          <div className="mt-8 grid overflow-hidden rounded-3xl bg-paper shadow-md ring-1 ring-line md:grid-cols-2">
            <button type="button" onClick={() => setVideo(true)} className="group relative min-h-72 overflow-hidden bg-ink text-left">
              <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80" alt="St Patrick's Day | It's Friday - Emilio Valenzuela" loading="lazy" className="absolute inset-0 size-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 grid place-items-center"><span className="flex flex-col items-center gap-2 text-paper"><span className="grid size-16 place-items-center rounded-full bg-brick shadow-xl transition-transform group-hover:scale-110"><Play aria-hidden="true" className="size-7 fill-paper" /></span><span className="text-sm font-bold">Ver experiencia en video</span></span></span>
              <span className="absolute left-4 top-4 text-sm font-bold text-paper">St Patrick's Day | It's Friday</span>
            </button>
            <div className="p-8">
              <p className={eyebrow}>¡VIERNES TEMÁTICOS! · ENGLISH & FUN</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">It’s Friday: Retos y Estaciones</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft"><strong>It’s Friday</strong>, para nuestros niños los viernes son diferentes y muy coloridos, vivimos días de retos motrices, competencias intercursos, estaciones temáticas de acuerdo a lo trabajado durante el mes.</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">A partir de la lúdica como mediadora en el aprendizaje, propiciamos actividades que favorecen la <strong>autonomía, la motricidad, la creatividad, la resolución de problemas, el razonamiento, la comprensión lectora y el uso del inglés en la cotidianidad</strong>.</p>
              <div className="mt-5 grid grid-cols-4 gap-2 text-center">{[["100%", "Lúdico"], ["7+", "Habilidades"], ["Inglés", "Cotidiano"], ["Retos", "Intercursos"]].map(([a, b]) => <div key={b} className="rounded-xl bg-panel p-2"><p className="font-display font-bold text-brick">{a}</p><p className="text-[10px] text-ink-soft">{b}</p></div>)}</div>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-brick px-6 py-5 text-paper">
            <HeartHandshake aria-hidden="true" className="size-8 shrink-0" />
            <div><p className="text-xs font-bold tracking-widest text-paper/80">AMBIENTES CÁLIDOS Y SEGUROS</p><h4 className="font-display text-lg font-bold">La felicidad de los niños y niñas es nuestro principal propósito</h4></div>
          </div>
        </section>

        <section id="familia-emilista" className="bg-panel py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="text-center">
              <p className={eyebrow}>~ ADMISIONES Y COMUNIDAD ~</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Ven y forma parte de la Familia Emilista</h2>
              <p className="mt-3 text-ink-soft">Desde su SER, vivir el saber y el saber hacer</p>
            </div>
            <div className="mt-10 grid overflow-hidden rounded-3xl bg-paper shadow-md md:grid-cols-2">
              <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80" alt="Comunidad educativa Preescolar Colegio Emilio Valenzuela" loading="lazy" className="h-full min-h-64 w-full object-cover" />
              <div className="p-8">
                <p className="text-xs font-bold text-brick">Inscripciones Abiertas • Pre-Jardín, Jardín y Transición</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">Una aventura llena de valores, naturaleza y aprendizaje feliz</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">La formación humana es uno de nuestros pilares, por tal razón el desarrollo socioemocional es parte fundamental del proceso. Los tutores y el equipo de orientación escolar acompañan a los estudiantes y padres de familia brindando diferentes estrategias desde la prevención.</p>
                <button type="button" onClick={() => setVisit(true)} className="btn-shine mt-6 inline-flex items-center gap-2 rounded-full bg-brick px-6 py-3 text-sm font-bold text-paper shadow-md transition-all hover:-translate-y-0.5 hover:bg-highlight hover:text-ink">Solicitar información / Agendar visita <Sparkles aria-hidden="true" className="size-4" /></button>
              </div>
            </div>
            <InfoColumns />
          </div>
        </section>
      </main>

      <Dialog open={schedule !== null} onOpenChange={(o) => !o && setSchedule(null)}>
        <DialogContent className="max-w-2xl rounded-2xl">
          <DialogHeader>
            <span className={eyebrow}>Jornada Escolar</span>
            <DialogTitle>Horario de Clases Preescolar</DialogTitle>
            <DialogDescription>Selecciona el nivel para consultar los momentos de interacción y experiencias diarias.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-wrap gap-2">{levels.map((l) => <button key={l.id} type="button" onClick={() => setSchedule(l.id)} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${level.id === l.id ? "bg-brick text-paper" : "bg-panel text-ink hover:bg-brick-soft"}`}>{l.label}</button>)}</div>
          <ul className="max-h-[50vh] space-y-2 overflow-y-auto">{rows.map((r) => <li key={r.time} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-panel p-3 text-sm"><div className="min-w-0"><p className="text-xs font-bold text-brick">{r.time}</p><p className="text-ink">{r.activity}</p></div><span className="shrink-0 rounded-full bg-paper px-2.5 py-1 text-[10px] font-bold text-ink">{r.tag}</span></li>)}</ul>
          <p className="text-xs text-ink-soft">* Los viernes vivimos <strong>It’s Friday</strong> con estaciones temáticas y retos intercursos.</p>
          <button type="button" onClick={() => { setSchedule(null); setVisit(true); }} className="self-end text-sm font-bold text-brick hover:underline">Agendar visita guiada →</button>
        </DialogContent>
      </Dialog>

      <Dialog open={detail !== null} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-w-lg overflow-hidden rounded-2xl p-0">
          {detail && (<>
            <img src={detail.image} alt={detail.title} className="h-52 w-full object-cover" />
            <div className="space-y-3 p-6">
              <DialogHeader><span className={eyebrow}>{detail.badge}</span><DialogTitle>{detail.emoji} {detail.title}</DialogTitle><DialogDescription>{detail.subtitle}</DialogDescription></DialogHeader>
              <p className="text-sm leading-relaxed text-ink-soft">{detail.fullText}</p>
              <ul className="space-y-1">{detail.highlights.map((h) => <li key={h} className="flex items-center gap-2 text-sm font-semibold text-ink"><CheckCircle2 aria-hidden="true" className="size-4 text-brick" />{h}</li>)}</ul>
            </div>
          </>)}
        </DialogContent>
      </Dialog>

      <Dialog open={video} onOpenChange={setVideo}>
        <DialogContent className="max-w-2xl overflow-hidden rounded-2xl p-0">
          <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1100&q=80" alt="It's Friday Preescolar" className="h-64 w-full object-cover sm:h-80" />
          <div className="space-y-3 p-6">
            <DialogHeader><span className={eyebrow}>🍀 En busca del tesoro • Retos en Inglés</span><DialogTitle>St Patrick's Day | It's Friday — Emilio Valenzuela</DialogTitle><DialogDescription>¡Viernes llenos de color, movimiento y aprendizaje!</DialogDescription></DialogHeader>
            <p className="text-sm leading-relaxed text-ink-soft">Durante nuestras jornadas de <strong>It’s Friday</strong>, los niños recorren estaciones temáticas, trabajan en equipo en competencias intercursos y practican comandos y vocabulario en inglés de forma natural.</p>
            <a href="https://www.youtube.com/results?search_query=Emilio+Valenzuela+St+patricks+day+Its+Friday" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brick px-5 py-2.5 text-sm font-bold text-paper hover:bg-brick/90"><ExternalLink aria-hidden="true" className="size-4" />Abrir canal oficial en YouTube</a>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={visit} onOpenChange={setVisit}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader><span className={eyebrow}>Familia Emilista</span><DialogTitle>Agenda tu visita a Preescolar</DialogTitle><DialogDescription>Al enviar se abrirá tu correo con los datos listos para Admisiones.</DialogDescription></DialogHeader>
          <form onSubmit={submitVisit} className="space-y-3">
            <input name="Acudiente" required aria-label="Nombre del acudiente" placeholder="Nombre del acudiente *" className={field} />
            <input name="Correo" type="email" required aria-label="Correo electrónico" placeholder="Correo electrónico *" className={field} />
            <input name="Teléfono" type="tel" required aria-label="Teléfono / WhatsApp" placeholder="Teléfono / WhatsApp *" className={field} />
            <select name="Grado" aria-label="Grado de interés" className={field}>{levels.map((l) => <option key={l.id}>{l.label}</option>)}</select>
            <textarea name="Mensaje" rows={2} aria-label="¿Qué te gustaría conocer?" placeholder="Me gustaría agendar un recorrido por las instalaciones de preescolar..." className={field} />
            <button type="submit" className="w-full rounded-xl bg-brick px-4 py-3 text-sm font-bold text-paper hover:bg-brick/90">Enviar solicitud de visita</button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={openInfo !== null && openInfo !== undefined} onOpenChange={(o) => !o && setInfo(null)}>
        <DialogContent className="max-w-md rounded-2xl">
          {openInfo && (<DialogHeader><span className={eyebrow}>{openInfo.tag}</span><DialogTitle>{openInfo.title}</DialogTitle><DialogDescription className="leading-relaxed">{openInfo.text}</DialogDescription></DialogHeader>)}
          <button type="button" onClick={() => { setInfo(null); setVisit(true); }} className="rounded-xl bg-brick px-4 py-2.5 text-sm font-bold text-paper hover:bg-brick/90">Solicitar información</button>
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
