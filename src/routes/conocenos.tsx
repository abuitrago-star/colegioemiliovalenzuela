import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, Play, ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/school/site-layout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { CvApplicationDialog } from "@/components/school/cv-application-dialog";
import { institutionalVideoUrl } from "@/components/school/navigation-settings";
import garden from "@/assets/fachada-1.jpg.asset.json";
import library from "@/assets/fachada-3.jpg.asset.json";
import classroom from "@/assets/estudiante-aula.jpg.asset.json";
import pattern from "@/assets/patronfce2027.png.asset.json";

export const Route = createFileRoute("/conocenos")({
  component: ConocenosPage,
  head: () => ({ meta: [
    { title: "Conócenos · El Emilio — Colegio Emilio Valenzuela" },
    { name: "description", content: "Conoce la historia, misión, visión y filosofía del Colegio Emilio Valenzuela: formación humanista, católica y bilingüe en Bogotá." },
    { property: "og:title", content: "El Emilio · Conócenos — Colegio Emilio Valenzuela" },
    { property: "og:description", content: "Nuestra historia, misión, visión y filosofía: más de 60 años formando desde el SER." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
});

const content = {
  "intro": "Somos un colegio católico fundado hace más de 60 años por un grupo de sacerdotes de la arquidiócesis de Bogotá cuyo proyecto educativo está enfocado desde la formación humanista, que promueve principios y valores cristianos de forma permanente.",
  "history": "La FCEV es una institución confesional católica, dinámica, un lugar de encuentro de aquellos que quieren testimoniar los principios y valores cristianos, valorando y viviendo su cultura, buscando un equilibrio entre la realidad y la fe católica, para afrontar críticamente y con certeza las dificultades de su vida, su entorno social, familiar y escolar, liberándose de los condicionamientos que puedan impedirle vivir plenamente como persona. Nuestro PEI se orienta viendo a Cristo como el fundamento, pues es quien revela y promueve el sentido nuevo de la existencia y la transforma capacitando al ser humano para vivir de manera distinta, es decir, para ver, discernir, actuar y evaluar según el Evangelio.",
  "mission": "Construir ambientes y experiencias que promuevan la excelencia académica, el bienestar y el desarrollo integral de cada estudiante desde su SER; viviendo el saber, el saber hacer, y las competencias digitales como medio para prosperar y contribuir al bien común.",
  "vision": "Ser un referente en educación integral, gestor de un desarrollo sostenible, multilingüe, donde cada estudiante se sienta acompañado en su proceso, con altos estándares académicos y de calidad.",
  "philosophy": [
    "La FCEV es una institución confesional católica, dinámica, un lugar de encuentro de aquellos que quieren testimoniar los principios y valores cristianos, valorando y viviendo su cultura, buscando un equilibrio entre la realidad y la fe católica, para afrontar críticamente y con certeza las dificultades de su vida, su entorno social, familiar y escolar, liberándose de los condicionamientos que puedan impedirle vivir plenamente como persona. Nuestro PEI se orienta viendo a Cristo como el fundamento, pues es quien revela y promueve el sentido nuevo de la existencia y la transforma capacitando al ser humano para vivir de manera distinta, es decir, para ver, discernir, actuar y evaluar según el Evangelio. El Emilio quiere ser constructor de un modelo de vida que vaya en contravía de la propuesta individualista actual, en el que existan hombres y mujeres comprometidos en SER, vivir y fortalecer su espíritu y la nobleza de corazón, justos, respetuosos, responsables, bondadosos, cívicos, confiables, felices, resilientes y misericordiosos con una gran sensibilidad humana, comprometidos con el medio ambiente y un manejo responsable de las TIC, trabajadores incansables por la paz y la conciliación, que se alegren y regocijen de ser Emilistas, sin dejar de SER; influyentes en su entorno, con voluntad de servicio, construyendo así una mejor calidad de vida y relaciones personales incluyentes.",
    "En el Emilio el saber no es sólo un conocimiento que adquirir, sino un medio para una formación integral, para que los miembros de nuestra comunidad descubran la verdad, se acerquen a Dios en las diversas situaciones de su vida personal, superen las adversidades y descubran a la luz de su fe, una vocación específica en un contexto de solidaridad con los demás, reconociendo los derechos humanos como fundamentales."
  ]
};
const primaryButton = "h-auto px-8 py-3 text-base font-semibold bg-brick text-paper transition-all hover:-translate-y-0.5 hover:bg-brick/90";

function IdentityCard({ title, text, image }: { title: string; text: string; image: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <Button variant="ghost" aria-label={`Tarjeta ${title}`} aria-pressed={flipped} onClick={() => setFlipped((v) => !v)} className={`conocenos-flip group relative h-[270px] w-full whitespace-normal rounded-lg p-0 text-paper hover:bg-transparent sm:h-[245px] ${flipped ? "is-flipped" : ""}`}>
      <span className="conocenos-flip-inner block size-full">
        <span className="conocenos-face absolute inset-0 flex items-center justify-center overflow-hidden rounded-lg bg-navigation">
          <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <span className="absolute inset-0 bg-ink/45" />
          <span className="relative text-3xl font-bold uppercase">{title}</span>
        </span>
        <span className="conocenos-face conocenos-back absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-brick px-6 py-5">
          <span className="mb-3 text-xl font-bold uppercase text-highlight">Nuestra {title.toLowerCase()}</span>
          <span className="text-sm font-normal leading-relaxed text-paper">{text}</span>
        </span>
      </span>
    </Button>
  );
}

function PatternStrip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`relative isolate overflow-hidden bg-paper px-6 py-8 ${className}`}><img src={pattern.url} alt="" aria-hidden="true" loading="lazy" className="pointer-events-none absolute inset-0 -z-10 size-full object-cover opacity-[0.06]" /><div className="mx-auto max-w-[940px]">{children}</div></section>;
}

function ConocenosPage() {
  const [modal, setModal] = useState<"video" | "philosophy" | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  return <SiteLayout>
    <main className="conocenos-page bg-paper text-ink-soft">
      <section className="relative flex min-h-[350px] items-center justify-center overflow-hidden px-6 py-16 text-center sm:min-h-[380px]">
        <img src={garden.url} alt="Patio y jardines del Colegio Emilio Valenzuela" className="absolute inset-0 size-full object-cover" />
        <div className="conocenos-hero-shade absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-paper">
          <h1 className="animate-rise mb-4 text-4xl font-extrabold sm:text-5xl md:text-[54px]">EL EMILIO</h1>
          <p className="animate-rise-delay-1 mx-auto max-w-3xl text-sm font-medium leading-relaxed sm:text-base">{content.intro}</p>
        </div>
      </section>

      <section className="px-6 pb-10 pt-12" aria-labelledby="history-title">
        <div className="mx-auto max-w-[940px]">
          <h2 id="history-title" className="mb-5 text-center text-2xl font-bold uppercase text-brick sm:text-[28px]">Nuestra historia</h2>
          <p className="mx-auto mb-11 max-w-[850px] text-center text-sm leading-[1.75] sm:text-[15px]">{content.history}</p>
          <div className="grid gap-7 md:grid-cols-2">
            <IdentityCard title="Misión" text={content.mission} image={classroom.url} />
            <IdentityCard title="Visión" text={content.vision} image={library.url} />
          </div>
        </div>
      </section>

      <PatternStrip><div className="flex justify-center"><Button className={primaryButton} onClick={() => setModal("video")}><Play aria-hidden="true" />Video institucional</Button></div></PatternStrip>

      <section className="conocenos-values relative isolate min-h-[168px] overflow-hidden bg-navigation text-paper">
        <img src={classroom.url} alt="Estudiante del colegio en el aula" loading="lazy" className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover md:w-3/5" />
        <div className="extracurricular-shade absolute inset-0 -z-10" />
        <div className="relative mx-auto max-w-[940px] px-6 py-8">
          <h2 className="text-xl font-bold uppercase sm:text-2xl">Trabaja con nosotros</h2>
          <p className="mb-4 mt-1 text-sm text-paper/90 sm:text-base">Ven y forma parte de la familia Emilista</p>
          <Button className="h-auto bg-highlight px-7 py-2.5 font-semibold text-navigation hover:-translate-y-0.5 hover:bg-paper" onClick={() => setCvOpen(true)}><FileText aria-hidden="true" />Enviar CV</Button>
        </div>
      </section>

      <section className="px-6 py-14 sm:py-16" aria-labelledby="philosophy-title">
        <div className="mx-auto grid max-w-[940px] items-start gap-9 md:grid-cols-2 md:gap-10">
          <div>
            <h2 id="philosophy-title" className="mb-4 text-2xl font-bold uppercase text-brick sm:text-[28px]">Filosofía</h2>
            <div tabIndex={0} role="region" aria-label="Texto de filosofía institucional" className="conocenos-scroll h-[325px] space-y-4 overflow-y-auto pr-3 text-justify text-sm leading-[1.72]">{content.philosophy.map((text) => <p key={text}>{text}</p>)}</div>
            <Button variant="link" className="mt-4 h-auto p-0 font-bold text-brick underline underline-offset-4" onClick={() => setModal("philosophy")}>Ver completo</Button>
          </div>
          <div className="group aspect-[4/3.6] overflow-hidden rounded-lg shadow-md transition-transform duration-500 hover:-translate-y-1">
            <img src={library.url} alt="Biblioteca del Colegio Emilio Valenzuela" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
        </div>
      </section>
      <PatternStrip className="pb-20 sm:pb-24"><div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
        <Button asChild className={`${primaryButton} w-full py-4 text-lg`}><a href="https://sites.google.com/emiliovalenzuela.edu.co/documentos-controlados-fcev/inicio?pli=1&authuser=1" target="_blank" rel="noopener noreferrer">Políticas<ExternalLink aria-hidden="true" /></a></Button>
        <Button asChild className={`${primaryButton} w-full py-4 text-lg`}><Link to="/contacto" hash="dependencias">Servicios</Link></Button>
      </div></PatternStrip>
    </main>

    <Dialog open={modal !== null} onOpenChange={(open) => { if (!open) setModal(null); }}>
      <DialogContent className="max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-lg bg-paper p-6 sm:p-7">
        <DialogTitle className="pr-6 text-xl font-bold text-navigation">{modal === "video" ? "Video institucional · Colegio Emilio Valenzuela" : "Filosofía institucional"}</DialogTitle>
        <DialogDescription>Proyecto educativo humanista, cristiano y bilingüe</DialogDescription>
        {modal === "philosophy" && <div className="space-y-4 text-justify text-sm leading-[1.8] text-ink-soft">{content.philosophy.map((text) => <p key={text}>{text}</p>)}</div>}
        {modal === "video" && <div>
          <a href={institutionalVideoUrl} target="_blank" rel="noopener noreferrer" className="group relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-lg bg-navigation p-6 text-center text-paper">
            <img src={garden.url} alt="Patio del Colegio Emilio Valenzuela" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute inset-0 bg-ink/70" />
            <span className="relative mb-4 grid size-16 place-items-center rounded-full bg-brick text-paper shadow-lg transition-transform group-hover:scale-110"><Play aria-hidden="true" className="size-7 fill-current" /></span>
            <h3 className="relative text-xl font-bold">Más de 60 años formando desde el SER</h3>
            <p className="relative mt-3 text-sm">Fundación Colegio Emilio Valenzuela · Bogotá</p>
          </a>
          <p className="mt-4 text-sm text-ink-soft">Mira nuestro video institucional en el canal oficial de YouTube.</p>
          <Button asChild className={`${primaryButton} mt-4 text-sm`}><a href={institutionalVideoUrl} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" />Ver video institucional</a></Button>
        </div>}
        <div className="flex justify-end border-t border-line pt-4"><DialogClose asChild><Button variant="outline">Cerrar</Button></DialogClose></div>
      </DialogContent>
    </Dialog>
    <CvApplicationDialog open={cvOpen} onOpenChange={setCvOpen} />
  </SiteLayout>;
}
