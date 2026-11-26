import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import newsScienceImage from "../assets/news-science.jpg";
import newsLibraryImage from "../assets/news-library.jpg";
import newsSportsImage from "../assets/news-sports.jpg";
import campus1 from "../assets/campus-1.jpg.asset.json";
import campus2 from "../assets/campus-2.jpg.asset.json";
import fachada1 from "../assets/fachada-1.jpg.asset.json";
import fachada2 from "../assets/fachada-2.jpg.asset.json";
import fachada3 from "../assets/fachada-3.jpg.asset.json";
import fachada4 from "../assets/fachada-4.jpg.asset.json";
import logoEmilio from "../assets/logo-emilio.png.asset.json";
import instagramIcon from "../assets/social/instagram.png.asset.json";
import youtubeIcon from "../assets/social/youtube.png.asset.json";
import facebookIcon from "../assets/social/facebook.png.asset.json";
import linkedinIcon from "../assets/social/linkedin.png.asset.json";
import tiktokIcon from "../assets/social/tiktok.png.asset.json";
import phidiasIcon from "../assets/social/phidias.png.asset.json";
import phidiasLogo from "../assets/logo-phidias.png.asset.json";
import pseLogo from "../assets/logo-pse-blanco.png.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Colegio Emilio Valenzuela — Un ambiente diferente" },
      { name: "description", content: "Fundación Colegio Emilio Valenzuela: un ambiente diferente, una formación humana. Conoce nuestras áreas, admisiones y vida escolar." },
      { property: "og:title", content: "Colegio Emilio Valenzuela — Un ambiente diferente" },
      { property: "og:description", content: "Fundación Colegio Emilio Valenzuela: un ambiente diferente, una formación humana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const slides = [
  {
    src: campus1.url,
    alt: "Coliseo de ladrillo del Colegio Emilio Valenzuela junto a la cancha de fútbol",
  },
  {
    src: campus2.url,
    alt: "Zona de juegos y jardines del preescolar del Colegio Emilio Valenzuela",
  },
  {
    src: fachada1.url,
    alt: "Patio y jardín del Colegio Emilio Valenzuela con bancas, mesas techadas y árboles",
  },
  {
    src: fachada2.url,
    alt: "Patio de recreo infantil con juegos frente a la fachada de ladrillo del colegio",
  },
  {
    src: fachada3.url,
    alt: "Entrada de la biblioteca del Colegio Emilio Valenzuela con arco de ladrillo y jardín",
  },
  {
    src: fachada4.url,
    alt: "Patio con césped y juegos infantiles frente al edificio de ladrillo de dos plantas",
  },
];

const menuItems = [
  { label: "Quiénes somos", href: "#quienes-somos" },
  { label: "Plataformas", href: "#plataformas" },
  { label: "Formación", href: "#areas" },
  { label: "Admisiones", href: "#admisiones" },
  { label: "Profesores", href: "#profesores" },
];

const aboutSubmenuItems = [
  { label: "El colegio", href: "#quienes-somos" },
  { label: "Servicios", href: "#areas" },
  { label: "PEI 2027", href: "#" },
  { label: "Política de protección de datos", href: "#" },
];

const socialLinks = [
  { label: "Facebook", href: "#", icon: facebookIcon.url, target: "_blank" },
  { label: "Instagram", href: "https://www.instagram.com/fcev_oficial?igshid=YmMyMTA2M2Y%3D", icon: instagramIcon.url, target: "_blank" },
  { label: "TikTok", href: "#", icon: tiktokIcon.url, target: "_blank" },
  { label: "YouTube", href: "#", icon: youtubeIcon.url, target: "_blank" },
  { label: "LinkedIn", href: "#", icon: linkedinIcon.url, target: "_blank" },
  { label: "Phidias", href: "#plataformas", icon: phidiasIcon.url },
];

function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      6000,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative w-full h-[70vh] min-h-[460px] md:h-[85vh] overflow-hidden"
      aria-label="Banner principal"
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={`absolute inset-0 size-full object-cover animate-slow-zoom transition-opacity duration-[2200ms] ease-in-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-ink/60" />

      <div className="relative z-10 h-full max-w-6xl mx-auto px-5 flex flex-col justify-center items-start">
        <p
          key={`w-${active}`}
          className="animate-rise font-mono text-xs md:text-sm uppercase tracking-[0.3em] text-paper/80"
        >
          Bienvenidos al Emilio Valenzuela
        </p>
        <h1
          key={`h-${active}`}
          className="animate-rise-delay-1 mt-4 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-paper text-balance max-w-[18ch]"
        >
          The best place to enjoy learning
        </h1>
        <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
          <a
            href="#admisiones"
            className="inline-flex items-center gap-2 bg-brick text-paper font-semibold px-5 py-3 rounded-md hover:bg-paper hover:text-ink transition-colors"
          >
            Admisiones
          </a>
          <a
            href="#quienes-somos"
            className="inline-flex items-center gap-2 bg-glass ring-1 ring-paper/30 text-paper font-semibold px-5 py-3 rounded-md hover:bg-paper/10 transition-colors"
          >
            Quiénes somos
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            onClick={() => setActive(i)}
            aria-label={`Ir a la imagen ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === active ? "w-8 bg-paper" : "w-3 bg-paper/50 hover:bg-paper/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-paper/80 border-b border-line backdrop-blur-sm">
        <nav
          className="max-w-7xl mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:grid-cols-[auto_minmax(0,1fr)_auto]"
          aria-label="Principal"
        >
          <a href="/" aria-label="Inicio — Colegio Emilio Valenzuela" className="min-w-0">
            <img
              src={logoEmilio.url}
              alt="Fundación Colegio Emilio Valenzuela"
              className="h-16 w-auto max-w-full object-contain sm:h-[4.5rem]"
            />
          </a>
          <div className="hidden min-w-0 items-center justify-center gap-0.5 lg:flex xl:gap-1">
            {menuItems.map((item) =>
              item.label === "Quiénes somos" ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setAboutMenuOpen(true)}
                  onMouseLeave={() => setAboutMenuOpen(false)}
                  onFocusCapture={() => setAboutMenuOpen(true)}
                  onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setAboutMenuOpen(false);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setAboutMenuOpen(false);
                      event.currentTarget.querySelector("button")?.focus();
                    }
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={aboutMenuOpen}
                    aria-controls="about-submenu"
                    onClick={() => setAboutMenuOpen((open) => !open)}
                    className={`flex items-center gap-1 rounded-md px-2 py-2 font-body text-xs font-medium transition-all hover:bg-brick hover:font-bold hover:text-paper xl:px-3 xl:text-sm ${
                      aboutMenuOpen ? "bg-brick font-bold text-paper" : "text-ink-soft"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-3.5 transition-transform duration-300 ${aboutMenuOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    id="about-submenu"
                    role="menu"
                    aria-hidden={!aboutMenuOpen}
                    className={`absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2 transition-all duration-300 ease-out ${
                      aboutMenuOpen
                        ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                        : "pointer-events-none translate-y-2 scale-[0.98] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-xl bg-paper p-2 shadow-xl ring-1 ring-line">
                      {aboutSubmenuItems.map((subitem) => (
                        <a
                          key={subitem.label}
                          role="menuitem"
                          tabIndex={aboutMenuOpen ? 0 : -1}
                          href={subitem.href}
                          onClick={() => setAboutMenuOpen(false)}
                          className="block rounded-lg px-4 py-3 font-body text-sm font-medium text-ink transition-all hover:bg-brick hover:font-semibold hover:text-paper"
                        >
                          {subitem.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-md px-2 py-2 font-body text-xs font-medium text-ink-soft transition-all hover:bg-brick hover:font-bold hover:text-paper xl:px-3 xl:text-sm"
                >
                  {item.label}
                </a>
              ),
            )}
          </div>

          <div className="hidden shrink-0 items-center lg:flex" aria-label="Plataforma Phidias">
            <a
              href="#plataformas"
              aria-label="Phidias"
              title="Phidias"
              className="grid h-11 place-items-center rounded-md px-3 transition-colors hover:bg-brick-soft"
            >
              <span
                aria-hidden="true"
                className="block h-7 w-20 bg-brick"
                style={{
                  maskImage: `url(${phidiasLogo.url})`,
                  WebkitMaskImage: `url(${phidiasLogo.url})`,
                  maskPosition: "center",
                  WebkitMaskPosition: "center",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                }}
              />
            </a>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 text-brick hover:bg-brick hover:text-paper lg:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>

          {mobileMenuOpen && (
            <div id="mobile-menu" className="col-span-2 border-t border-line pt-3 lg:hidden">
              <div className="grid gap-1">
                {menuItems.map((item) =>
                  item.label === "Quiénes somos" ? (
                    <div key={item.label}>
                      <button
                        type="button"
                        aria-expanded={mobileAboutOpen}
                        aria-controls="mobile-about-submenu"
                        onClick={() => setMobileAboutOpen((open) => !open)}
                        className={`flex w-full items-center justify-between rounded-md px-4 py-3 text-left font-body text-sm font-medium transition-colors hover:bg-brick hover:font-bold hover:text-paper ${
                          mobileAboutOpen ? "bg-brick font-bold text-paper" : "text-ink"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={`size-4 transition-transform duration-300 ${mobileAboutOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      <div
                        id="mobile-about-submenu"
                        aria-hidden={!mobileAboutOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          mobileAboutOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="ml-4 grid gap-1 border-l border-line py-1 pl-3">
                            {aboutSubmenuItems.map((subitem) => (
                              <a
                                key={subitem.label}
                                href={subitem.href}
                                tabIndex={mobileAboutOpen ? 0 : -1}
                                onClick={() => {
                                  setMobileAboutOpen(false);
                                  setMobileMenuOpen(false);
                                }}
                                className="rounded-md px-3 py-2.5 font-body text-sm font-medium text-ink-soft transition-colors hover:bg-brick hover:font-semibold hover:text-paper"
                              >
                                {subitem.label}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-md px-4 py-3 font-body text-sm font-medium text-ink transition-colors hover:font-bold hover:bg-brick hover:text-paper"
                    >
                      {item.label}
                    </a>
                  ),
                )}
              </div>
              <div className="mt-3 flex items-center justify-center border-t border-line py-3" aria-label="Plataforma Phidias">
                <a
                  href="#plataformas"
                  aria-label="Phidias"
                  title="Phidias"
                  onClick={() => setMobileMenuOpen(false)}
                  className="grid h-11 place-items-center rounded-md px-4 transition-colors hover:bg-brick-soft"
                >
                  <span
                    aria-hidden="true"
                    className="block h-8 w-24 bg-brick"
                    style={{
                      maskImage: `url(${phidiasLogo.url})`,
                      WebkitMaskImage: `url(${phidiasLogo.url})`,
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskSize: "contain",
                      WebkitMaskSize: "contain",
                    }}
                  />
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      <HeroSlider />

      <main className="max-w-6xl mx-auto px-5">
        <section
          id="estudiantes"
          className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3"
          aria-label="Estadísticas"
        >
          <div className="animate-rise-delay-1 bg-paper ring-1 ring-line rounded-xl p-5">
            <p className="font-display text-4xl text-brick">Calendario A</p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mt-1">
              ENERO - DICIEMBRE
            </p>
          </div>
          <div className="animate-rise-delay-1 [animation-delay:80ms] bg-paper ring-1 ring-line rounded-xl p-5">
            <p className="font-display text-4xl text-brick">Mixto Coeducación</p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mt-1">
              CURSOS DIFERENCIADOS POR GÉNERO
            </p>
          </div>
          <div className="animate-rise-delay-1 [animation-delay:160ms] bg-paper ring-1 ring-line rounded-xl p-5">
            <p className="font-display text-4xl text-brick">Multilingüe</p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mt-1">
              INGLÈS - FRANCÈS - ALEMÁN - PORTUGUÈS - ITALIANO
            </p>
          </div>
        </section>

        <section id="quienes-somos" className="mt-16 grid md:grid-cols-2 gap-8 items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick">
              (a) Quiénes somos
            </p>
            <h2 className="font-display text-4xl tracking-tight mt-2">
              Un ambiente diferente, una formación humana
            </h2>
          </div>
          <p className="font-body text-ink-soft text-pretty">
            Somos la Fundación Colegio Emilio Valenzuela: una comunidad donde
            cada estudiante encuentra un lugar seguro para crecer, preguntar y
            descubrir su propio camino, del preescolar a la secundaria.
          </p>
        </section>

        <section id="plataformas" className="mt-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick">
            (b) Plataformas
          </p>
          <h2 className="font-display text-4xl tracking-tight mt-2 mb-6">
            Accesos para familias y estudiantes
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {["Portal académico", "Aula virtual", "Pagos en línea"].map((p) => (
              <a
                key={p}
                href="#plataformas"
                className="bg-paper ring-1 ring-line rounded-xl p-6 hover:ring-brick/40 transition-all hover:-translate-y-0.5 block"
              >
                <h3 className="font-body font-bold text-lg">{p}</h3>
                <p className="font-body text-sm text-ink-soft mt-2">
                  Ingresa con tu usuario institucional.
                </p>
              </a>
            ))}
          </div>
        </section>

        <section id="areas" className="mt-16">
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


        <section id="profesores" className="mt-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick">
            (c) Profesores
          </p>
          <h2 className="font-display text-4xl tracking-tight mt-2 mb-6">
            Un equipo que acompaña
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { n: "Dirección académica", d: "Coordina el plan de estudios y el seguimiento de cada curso." },
              { n: "Docentes titulares", d: "Acompañan el día a día del aula y la formación humana." },
              { n: "Orientación escolar", d: "Apoyo emocional y vocacional para estudiantes y familias." },
            ].map((t) => (
              <article key={t.n} className="bg-paper ring-1 ring-line rounded-xl p-6">
                <h3 className="font-body font-bold text-lg">{t.n}</h3>
                <p className="font-body text-sm text-ink-soft mt-2 text-pretty">{t.d}</p>
              </article>
            ))}
          </div>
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

      <footer className="mt-16 bg-brick text-paper">
        <div className="max-w-6xl mx-auto px-5 py-12">
          <div className="grid gap-10 md:grid-cols-3 text-sm">
            <div className="text-center md:text-left">
              <p className="font-display text-lg uppercase tracking-wide mb-4">
                Admisiones
              </p>
              <ul className="space-y-2 font-body">
                <li>
                  <span className="block text-xs uppercase tracking-widest text-paper/70">
                    Teléfono
                  </span>
                  <a href="tel:+573124804441" className="font-semibold hover:underline">
                    312 480 44 41
                  </a>
                </li>
                <li>
                  <span className="block text-xs uppercase tracking-widest text-paper/70">
                    Correo
                  </span>
                  <a
                    href="mailto:admisiones@emiliovalenzuela.edu.co"
                    className="font-semibold hover:underline break-all"
                  >
                    admisiones@emiliovalenzuela.edu.co
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-center md:text-left">
              <p className="font-display text-lg uppercase tracking-wide mb-4">
                Contacto
              </p>
              <ul className="space-y-2 font-body">
                <li>
                  <a href="tel:+576017042298" className="font-semibold hover:underline">
                    (601) 7042298
                  </a>
                </li>
                <li>
                  <span className="text-paper/80">Tesorería (solo WhatsApp)</span>{" "}
                  <a href="https://wa.me/573208399660" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
                    320 839 9660
                  </a>
                </li>
                <li>
                  <span className="block text-xs uppercase tracking-widest text-paper/70">
                    Dirección
                  </span>
                  Carrera 68 Nº 180 - 45
                </li>
                <li>
                  <span className="block text-xs uppercase tracking-widest text-paper/70">
                    Correo
                  </span>
                  <a
                    href="mailto:contactenos@emiliovalenzuela.edu.co"
                    className="font-semibold hover:underline break-all"
                  >
                    contactenos@emiliovalenzuela.edu.co
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center md:items-end gap-6">
              <div className="text-center md:text-right">
                <p className="font-display text-lg uppercase tracking-wide mb-4">
                  Síguenos
                </p>
                <div className="flex items-center justify-center md:justify-end gap-3">
                  {socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      {...(s.target ? { target: s.target, rel: "noopener noreferrer" } : {})}
                      aria-label={s.label}
                      className="grid size-10 place-items-center rounded-full ring-1 ring-paper/40 transition-colors hover:bg-paper/10"
                    >
                      <img
                        src={s.icon}
                        alt={s.label}
                        className="size-5 object-contain brightness-0 invert"
                      />
                    </a>
                  ))}
                </div>
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs uppercase tracking-widest text-paper/70 mb-3">
                  Medios de pago
                </p>
                <img
                  src={pseLogo.url}
                  alt="PSE - Pagos Seguros en Línea"
                  className="h-10 w-auto mx-auto md:ml-auto md:mr-0"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-paper/25">
          <p className="max-w-6xl mx-auto px-5 py-4 text-center font-body text-xs uppercase tracking-widest text-paper/80">
            © 2026 Fundación Colegio Emilio Valenzuela · Todos los derechos reservados
          </p>
        </div>
      </footer>

      <a
        href="#admisiones"
        aria-label="Contactar por WhatsApp"
        title="WhatsApp"
        className="fixed bottom-10 right-5 z-40 grid size-14 place-items-center rounded-full bg-brick text-paper shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick focus-visible:ring-offset-2"
      >
        <MessageCircle aria-hidden="true" className="size-7" strokeWidth={2.2} />
      </a>
    </>
  );
}
