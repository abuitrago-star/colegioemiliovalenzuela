import { Award, Languages, Leaf, ShieldCheck } from "lucide-react";
import icontecAsset from "@/assets/icontec-iqnet.png.asset.json";
import alliesAsset from "@/assets/logos-aliados.png.asset.json";
import classroomAsset from "@/assets/estudiante-aula.jpg.asset.json";

const distinctions = [
  { title: "Sello Verde de Verdad", text: "Compromiso ambiental y gestión ecológica sostenible.", icon: Leaf },
  { title: "Colegio Francófono", text: "Excelencia en lengua francesa y apertura multicultural.", icon: Languages },
  { title: "Los Mejores Colegios", text: "Pertenecemos al selecto grupo de instituciones líderes.", icon: Award },
];

export function InstitutionalSections() {
  return (
    <>
      <section id="quienes-somos" className="scroll-mt-28 bg-panel/60 px-5 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-3xl font-bold leading-tight text-navigation md:text-4xl">
            Formando ciudadanos íntegros con <span className="text-brick">respaldo internacional</span>
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink-soft">
            Seguimos construyendo un futuro exitoso para cada uno de nuestros estudiantes con educación de alta calidad. La <strong className="text-navigation">Fundación Colegio Emilio Valenzuela</strong> es reconocida por la excelencia y mejora continua de sus procesos formativos.
          </p>

          <article className="group mt-10 overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-formation)]">
            <header className="flex flex-wrap items-center justify-between gap-3 border-b-4 border-brick bg-navigation px-6 py-4 text-paper">
              <h3 className="flex items-center gap-3 text-lg font-bold"><ShieldCheck className="size-5 text-highlight" aria-hidden="true" />Certificados por ICONTEC desde el 2005</h3>
              <span className="rounded-md bg-paper/15 px-3 py-1 text-xs font-bold uppercase tracking-wide">Norma ISO 9001:2015</span>
            </header>
            <div className="p-6 md:p-8">
              <div className="rounded-xl bg-background p-6 text-center ring-1 ring-line">
                <img src={icontecAsset.url} alt="Sellos de certificación ICONTEC ISO 9001 e IQNET" loading="lazy" className="mx-auto h-36 w-auto transition-transform duration-500 group-hover:scale-105 md:h-44" />
                <p className="mt-4 text-sm text-ink-soft">Sistema de Gestión de Calidad certificado conjuntamente bajo estándares nacionales e internacionales</p>
              </div>
              <p className="mt-6 leading-relaxed text-ink-soft">
                Nuestro Sistema de Gestión de Calidad involucra en cada acción la <strong className="text-navigation">mejora continua</strong>, garantizando procesos pedagógicos y administrativos auditados bajo la <strong className="text-navigation">certificación ISO-9001 versión 2015</strong>.
              </p>
            </div>
          </article>

          <h2 className="mt-14 font-display text-2xl font-bold text-navigation md:text-3xl">Distinciones y Reconocimientos Institucionales</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {distinctions.map((d) => (
              <article key={d.title} className="group flex items-start gap-4 rounded-2xl bg-card p-5 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-formation)] hover:ring-brick/40">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brick-soft text-brick ring-2 ring-brick/30 transition-colors duration-300 group-hover:bg-brick group-hover:text-paper">
                  <d.icon className="size-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-navigation">{d.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-ink-soft">{d.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="plataformas" className="scroll-mt-28 py-14 md:py-16" aria-labelledby="allies-title">
        <h2 id="allies-title" className="px-5 text-center font-display text-3xl font-bold text-navigation md:text-4xl">ALIADOS ESTRATÉGICOS</h2>
        <div className="allies-marquee relative mt-8 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-background to-transparent" />
          <div className="allies-track flex w-max">
            {[0, 1].map((copy) => (
              <img key={copy} src={alliesAsset.url} alt={copy === 0 ? "Logos de aliados estratégicos: UNOi, Loqueleo, Moodle, Phidias, Creo, Insight, Cloud Labs, DELF, Study Now, Red PaPaz, Centro Colombo Americano, Alianza Francesa, Santillana, Asocoldep, Ibraco, Dante y Pleno" : ""} aria-hidden={copy === 1} className="h-20 w-auto max-w-none shrink-0 md:h-24" />
            ))}
          </div>
        </div>
      </section>

      <section id="admisiones" className="shine-band relative scroll-mt-28 overflow-hidden bg-brick text-paper">
        <img src={classroomAsset.url} alt="Estudiante concentrado escribiendo en el aula" loading="lazy" className="absolute inset-y-0 right-0 h-full w-full object-cover md:w-3/5" />
        <div className="cta-red-fade absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 md:py-16">
          <h2 className="max-w-xl text-2xl font-bold leading-tight md:text-4xl">Conoce un colegio donde cada estudiante encuentra su mejor versión</h2>
          <a href="#quienes-somos" className="mt-6 inline-flex rounded-md bg-highlight px-8 py-3 font-semibold text-navigation transition-colors hover:bg-paper hover:text-brick">Conoce más</a>
        </div>
      </section>
    </>
  );
}
