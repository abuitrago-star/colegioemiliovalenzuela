import { createFileRoute } from "@tanstack/react-router";
import heroImage from "../assets/hero.jpg";
import newsScienceImage from "../assets/news-science.jpg";
import newsLibraryImage from "../assets/news-library.jpg";
import newsSportsImage from "../assets/news-sports.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Colegio Monte Alba — Educación integral desde 1968" },
      { name: "description", content: "Bienvenidos al Colegio Monte Alba. Educación inicial, primaria y secundaria con enfoque integral en un ambiente acogedor." },
      { property: "og:title", content: "Colegio Monte Alba — Educación integral desde 1968" },
      { property: "og:description", content: "Bienvenidos al Colegio Monte Alba. Educación inicial, primaria y secundaria con enfoque integral en un ambiente acogedor." },
    ],
  }),
});

function Index() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-paper/80 border-b border-line backdrop-blur-sm">
        <nav
          className="max-w-6xl mx-auto flex items-center justify-between px-5 py-3"
          aria-label="Principal"
        >
          <a href="/" className="flex items-center gap-2.5">
            <span className="size-9 grid place-items-center bg-brick text-paper font-display text-lg rounded-md -rotate-3">
              MA
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg tracking-wide">
                MONTE ALBA
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                Colegio · 1968
              </span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-1 font-body text-sm">
            <a
              href="#familias"
              className="px-3 py-2 rounded-md text-ink-soft hover:text-ink hover:bg-brick-soft transition-colors"
            >
              Familias
            </a>
            <a
              href="#estudiantes"
              className="px-3 py-2 rounded-md text-ink-soft hover:text-ink hover:bg-brick-soft transition-colors"
            >
              Estudiantes
            </a>
            <a
              href="#docentes"
              className="px-3 py-2 rounded-md text-ink-soft hover:text-ink hover:bg-brick-soft transition-colors"
            >
              Docentes
            </a>
            <a
              href="#areas"
              className="px-3 py-2 rounded-md text-ink-soft hover:text-ink hover:bg-brick-soft transition-colors"
            >
              Áreas
            </a>
            <a
              href="#noticias"
              className="px-3 py-2 rounded-md text-ink-soft hover:text-ink hover:bg-brick-soft transition-colors"
            >
              Noticias
            </a>
          </div>
          <a
            href="#admisiones"
            className="inline-flex items-center gap-2 bg-ink text-paper font-body font-semibold text-sm px-4 py-2.5 rounded-md hover:bg-brick transition-colors"
          >
            Admisiones
          </a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-5">
        <section className="relative overflow-hidden rounded-2xl mt-5 bg-panel ring-1 ring-black/5 hero-glass">
          <div className="relative z-10 grid md:grid-cols-[1.1fr_0.9fr] gap-8 p-7 md:p-12 items-center">
            <div className="animate-rise">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick mb-4">
                Bienvenidos al atrio
              </p>
              <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight text-ink text-balance">
                Un colegio que te recibe con las puertas abiertas
              </h1>
              <p className="mt-5 max-w-[42ch] font-body text-ink-soft text-pretty">
                De la educación inicial a la secundaria, formamos personas
                curiosas y serenas. Encuentra tu salón, tu comunidad y tu camino.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#admisiones"
                  className="inline-flex items-center gap-2 bg-brick text-paper font-semibold px-5 py-3 rounded-md hover:bg-ink transition-colors"
                >
                  Inicia tu admisión
                </a>
                <a
                  href="#areas"
                  className="inline-flex items-center gap-2 bg-glass ring-1 ring-line font-semibold px-5 py-3 rounded-md hover:bg-paper transition-colors"
                >
                  Explorar áreas
                </a>
              </div>
            </div>
            <div className="animate-rise [animation-delay:120ms]">
              <img
                src={heroImage}
                alt="Patio interior del Colegio Monte Alba con estudiantes caminando hacia la entrada de madera bajo luz suave de la mañana"
                width={1024}
                height={1024}
                className="w-full aspect-square object-cover rounded-xl"
              />
            </div>
          </div>
        </section>

        <section
          id="estudiantes"
          className="grid grid-cols-3 gap-3 mt-4"
          aria-label="Estadísticas"
        >
          <div className="animate-rise-delay-1 bg-paper ring-1 ring-line rounded-xl p-5">
            <p className="font-display text-4xl text-brick">2.400</p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mt-1">
              Estudiantes
            </p>
          </div>
          <div className="animate-rise-delay-1 [animation-delay:80ms] bg-paper ring-1 ring-line rounded-xl p-5">
            <p className="font-display text-4xl text-brick">180</p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mt-1">
              Docentes
            </p>
          </div>
          <div className="animate-rise-delay-1 [animation-delay:160ms] bg-paper ring-1 ring-line rounded-xl p-5">
            <p className="font-display text-4xl text-brick">38</p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mt-1">
              Años
            </p>
          </div>
        </section>

        <section id="familias" className="mt-16">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick">
                (a) Formación
              </p>
              <h2 className="font-display text-4xl tracking-tight mt-2">
                Áreas académicas
              </h2>
            </div>
            <a
              href="#areas"
              className="font-body text-sm font-semibold text-ink-soft hover:text-brick"
            >
              Ver todas
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <article className="group bg-paper ring-1 ring-line rounded-xl p-6 hover:ring-brick/40 transition-all hover:-translate-y-0.5">
              <span className="inline-grid size-11 place-items-center bg-brick-soft text-brick font-display text-xl rounded-lg">
                C
              </span>
              <h3 className="font-body font-bold text-lg mt-4">Ciencias</h3>
              <p className="font-body text-sm text-ink-soft mt-2 text-pretty">
                Laboratorios abiertos y aprendizaje por pregunta, desde la
                observación hasta el método.
              </p>
            </article>
            <article className="group bg-paper ring-1 ring-line rounded-xl p-6 hover:ring-brick/40 transition-all hover:-translate-y-0.5">
              <span className="inline-grid size-11 place-items-center bg-brick-soft text-brick font-display text-xl rounded-lg">
                L
              </span>
              <h3 className="font-body font-bold text-lg mt-4">Lenguas</h3>
              <p className="font-body text-sm text-ink-soft mt-2 text-pretty">
                Trilingüismo real con clubes de lectura, teatro y conversación en
                tres idiomas.
              </p>
            </article>
            <article className="group bg-paper ring-1 ring-line rounded-xl p-6 hover:ring-brick/40 transition-all hover:-translate-y-0.5">
              <span className="inline-grid size-11 place-items-center bg-brick-soft text-brick font-display text-xl rounded-lg">
                A
              </span>
              <h3 className="font-body font-bold text-lg mt-4">Artes</h3>
              <p className="font-body text-sm text-ink-soft mt-2 text-pretty">
                Atelier de música, pintura y cerámica con exposición abierta
                cada semestre.
              </p>
            </article>
          </div>
        </section>

        <section id="docentes" className="sr-only">
          <h2>Docentes</h2>
          <p>
            Espacio reservado para la sección de docentes: recursos pedagógicos,
            convocatorias y comunidad académica.
          </p>
        </section>

        <section id="noticias" className="mt-16">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick">
                (b) Atrio
              </p>
              <h2 className="font-display text-4xl tracking-tight mt-2">
                Noticias y actualizaciones
              </h2>
            </div>
            <a
              href="#noticias"
              className="font-body text-sm font-semibold text-ink-soft hover:text-brick"
            >
              Boletín completo
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <article className="group bg-paper ring-1 ring-line rounded-xl overflow-hidden hover:ring-brick/40 transition-all">
              <img
                src={newsScienceImage}
                alt="Estudiantes en la feria de ciencias presentando proyectos en un salón iluminado"
                width={1024}
                height={640}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft p-4 pb-0">
                12 May · Eventos
              </p>
              <h3 className="font-body font-bold text-lg p-4 pt-2 group-hover:text-brick transition-colors">
                Feria de ciencias 2024 abre sus puertas
              </h3>
            </article>
            <article className="group bg-paper ring-1 ring-line rounded-xl overflow-hidden hover:ring-brick/40 transition-all">
              <img
                src={newsLibraryImage}
                alt="Estudiantes leyendo juntos en la biblioteca de madera del colegio"
                width={1024}
                height={640}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft p-4 pb-0">
                03 May · Comunidad
              </p>
              <h3 className="font-body font-bold text-lg p-4 pt-2 group-hover:text-brick transition-colors">
                Nueva biblioteca central inaugurada
              </h3>
            </article>
            <article className="group bg-paper ring-1 ring-line rounded-xl overflow-hidden hover:ring-brick/40 transition-all">
              <img
                src={newsSportsImage}
                alt="Partido de fútbol juvenil en campo verde bajo el sol"
                width={1024}
                height={640}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft p-4 pb-0">
                28 Abr · Deporte
              </p>
              <h3 className="font-body font-bold text-lg p-4 pt-2 group-hover:text-brick transition-colors">
                Equipo de fútbol, campeón regional
              </h3>
            </article>
          </div>
        </section>

        <section
          id="admisiones"
          className="mt-16 relative overflow-hidden rounded-2xl bg-ink text-paper ring-1 ring-black/5 hero-glass"
        >
          <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-6 p-8 md:p-12 items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick mb-3">
                (c) Admisiones 2025
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-balance">
                ¿Listo para abrir la puerta?
              </h2>
              <p className="mt-4 max-w-[40ch] font-body text-paper/70 text-pretty">
                Agenda tu visita guiada por el campus y conoce a estudiantes,
                docentes y familias de la comunidad.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#admisiones"
                className="inline-flex items-center gap-2 bg-brick text-paper font-semibold px-5 py-3 rounded-md hover:bg-paper hover:text-ink transition-colors"
              >
                Agendar visita
              </a>
              <a
                href="#admisiones"
                className="inline-flex items-center gap-2 bg-glass text-paper font-semibold px-5 py-3 rounded-md ring-1 ring-paper/20 hover:bg-paper/10 transition-colors"
              >
                Solicitar folleto
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 py-12 grid md:grid-cols-4 gap-8 text-sm">
          <div className="md:col-span-1">
            <span className="font-display text-xl">MONTE ALBA</span>
            <p className="font-body text-ink-soft mt-3 max-w-[24ch] text-pretty">
              Colegio de educación integral, de la inicial a la secundaria.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mb-3">
              Contacto
            </p>
            <ul className="space-y-2 font-body text-ink">
              <li>Av. Los Alamos 1240</li>
              <li>Los Robles, CDMX</li>
              <li>admisiones@montealba.edu</li>
              <li>+52 55 1042 8890</li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mb-3">
              Enlaces
            </p>
            <ul className="space-y-2 font-body text-ink">
              <li>
                <a href="#areas" className="hover:text-brick transition-colors">
                  Áreas académicas
                </a>
              </li>
              <li>
                <a
                  href="#admisiones"
                  className="hover:text-brick transition-colors"
                >
                  Admisiones
                </a>
              </li>
              <li>
                <a href="#noticias" className="hover:text-brick transition-colors">
                  Noticias
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brick transition-colors">
                  Vida estudiantil
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mb-3">
              Institucional
            </p>
            <ul className="space-y-2 font-body text-ink">
              <li>
                <a href="#" className="hover:text-brick transition-colors">
                  Misión y valores
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brick transition-colors">
                  Reglamento
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brick transition-colors">
                  Portal de familias
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <p className="max-w-6xl mx-auto px-5 py-4 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
            © 2024 Colegio Monte Alba · Hecho con calma
          </p>
        </div>
      </footer>
    </>
  );
}
