import { useEffect, useState } from "react";

const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#habilidades", label: "Stack" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Trayectoria" },
  { href: "#contacto", label: "Contacto" },
] as const;

const SKILLS = [
  "TypeScript",
  "React 19",
  "Vite",
  "Tailwind CSS",
  "HTML / CSS",
  "Git & GitHub",
  "REST APIs",
  "UI / UX",
] as const;

const PROJECTS = [
  {
    tag: "Web",
    year: "2025",
    title: "Nombre del proyecto",
    desc: "Descripción breve: problema, tu rol y resultado medible o aprendizaje clave.",
    demo: "#",
    code: "#",
  },
  {
    tag: "App",
    year: "2024",
    title: "Otro proyecto destacado",
    desc: "Sustituye por un caso real: stack, desafío técnico y enlace a demo o repo.",
    demo: "#",
    code: "#",
  },
  {
    tag: "Open source",
    year: "2024",
    title: "Librería o herramienta",
    desc: "Ideal para mostrar código, tests, documentación y colaboración.",
    demo: "#",
    code: "#",
  },
] as const;

const TIMELINE = [
  {
    range: "20XX — actualidad",
    title: "Puesto · Empresa",
    desc: "Logros concretos, impacto y tecnologías.",
  },
  {
    range: "20XX — 20XX",
    title: "Rol anterior · Empresa",
    desc: "Contexto, equipo y stack.",
  },
  {
    range: "20XX",
    title: "Formación / bootcamp",
    desc: "Institución y especialización.",
  },
] as const;

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-zinc-950/75 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between gap-4 px-5">
        <a
          href="#inicio"
          className="font-serif text-2xl tracking-tight text-zinc-100 transition hover:text-amber-200/90"
        >
          portafolio<span className="text-amber-400/90">.</span>
        </a>
        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/80 md:hidden"
          aria-expanded={open}
          aria-controls="nav-main"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-5 rounded-full bg-zinc-200 transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-5 rounded-full bg-zinc-200 transition ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-5 rounded-full bg-zinc-200 transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
        <nav
          id="nav-main"
          className={`fixed inset-x-0 top-[4.5rem] z-40 border-b border-white/[0.06] bg-zinc-950/98 px-5 py-4 md:static md:inset-auto md:z-auto md:block md:border-0 md:bg-transparent md:p-0 ${
            open ? "block" : "hidden md:block"
          }`}
        >
          <ul className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-zinc-400 transition hover:text-zinc-100"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="mx-auto max-w-6xl px-5 text-center text-sm text-zinc-500">
        © {year} · React + TypeScript + Vite + Tailwind ·{" "}
        <a href="#inicio" className="text-zinc-400 transition hover:text-amber-400/90">
          Volver arriba
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        {/* Hero */}
        <section
          id="inicio"
          className="relative overflow-hidden px-5 pb-24 pt-16 md:pb-32 md:pt-24"
        >
          <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-400/90">
                Hola, soy
              </p>
              <h1 className="font-serif text-5xl font-light italic leading-[1.05] text-zinc-50 md:text-6xl lg:text-7xl">
                Tu nombre
              </h1>
              <p className="mt-5 max-w-xl text-lg text-zinc-400 md:text-xl">
                Desarrollador frontend · interfaces claras · código mantenible
              </p>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-zinc-500">
                Este sitio está construido con{" "}
                <span className="text-zinc-300">React 19</span>,{" "}
                <span className="text-zinc-300">TypeScript</span> y{" "}
                <span className="text-zinc-300">Tailwind CSS v4</span>. Sustituye los textos
                por tu historia y enlaces reales.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#proyectos"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-7 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-400 hover:to-amber-500"
                >
                  Ver proyectos
                </a>
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-zinc-200 backdrop-blur transition hover:border-amber-500/40 hover:text-amber-200/90"
                >
                  Contacto
                </a>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-amber-400/40 via-violet-500/20 to-transparent opacity-80 blur-sm" />
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 p-8 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400/90">
                      Disponible
                    </span>
                  </div>
                  <p className="mt-4 font-serif text-2xl font-light text-zinc-100">
                    Abierto a nuevas oportunidades
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                    Remoto · híbrido · según proyecto
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-3 text-center">
                    <div className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-4">
                      <p className="font-serif text-3xl text-amber-400/90">TS</p>
                      <p className="mt-1 text-[11px] uppercase tracking-wider text-zinc-500">
                        tipado
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-4">
                      <p className="font-serif text-3xl text-violet-300/90">UI</p>
                      <p className="mt-1 text-[11px] uppercase tracking-wider text-zinc-500">
                        diseño
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sobre mí */}
        <section id="sobre-mi" className="border-y border-white/[0.06] bg-zinc-950/40 py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-center font-serif text-3xl font-light text-zinc-100 md:text-4xl">
              Sobre mí
            </h2>
            <p className="mt-6 text-center text-zinc-400 md:text-lg">
              Soy <strong className="font-medium text-zinc-200">profesional en [área]</strong> con
              foco en [tipo de productos o clientes]. Valoro el código legible, el diseño
              sistemático y entregar valor de forma iterativa.
            </p>
            <ul className="mt-10 space-y-3 text-zinc-500">
              <li className="flex gap-3 border-l-2 border-amber-500/40 pl-4">
                Formación o certificación que quieras destacar
              </li>
              <li className="flex gap-3 border-l-2 border-violet-500/30 pl-4">
                Idiomas: español · inglés (nivel)
              </li>
              <li className="flex gap-3 border-l-2 border-white/10 pl-4">
                Ubicación u horario preferido
              </li>
            </ul>
          </div>
        </section>

        {/* Stack */}
        <section id="habilidades" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-center font-serif text-3xl font-light md:text-4xl">Stack actual</h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-zinc-500">
              Herramientas y lenguajes alineados con el ecosistema frontend de hoy.
            </p>
            <ul className="mt-14 flex flex-wrap justify-center gap-3">
              {SKILLS.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-amber-500/20 bg-gradient-to-b from-amber-500/10 to-transparent px-5 py-2.5 text-sm font-medium text-zinc-200 shadow-inner shadow-amber-500/5 transition hover:border-amber-400/40 hover:from-amber-500/15"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Proyectos */}
        <section id="proyectos" className="border-y border-white/[0.06] bg-zinc-950/30 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-center font-serif text-3xl font-light md:text-4xl">Proyectos</h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-zinc-500">
              Una selección que puedes ampliar con capturas o enlaces a case studies.
            </p>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {PROJECTS.map((p) => (
                <article
                  key={p.title}
                  className="group flex flex-col rounded-2xl border border-white/[0.07] bg-gradient-to-b from-zinc-900/80 to-zinc-950/80 p-6 shadow-xl transition hover:-translate-y-1 hover:border-amber-500/25 hover:shadow-amber-500/5"
                >
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="rounded-md bg-zinc-800/80 px-2 py-0.5 font-semibold text-amber-400/90">
                      {p.tag}
                    </span>
                    <time dateTime={p.year}>{p.year}</time>
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-zinc-100">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-500">{p.desc}</p>
                  <div className="mt-6 flex gap-4 text-sm font-semibold">
                    <a href={p.demo} className="text-amber-400/90 transition hover:text-amber-300">
                      Demo →
                    </a>
                    <a href={p.code} className="text-zinc-400 transition hover:text-zinc-200">
                      Código →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experiencia */}
        <section id="experiencia" className="py-20 md:py-28">
          <div className="mx-auto max-w-2xl px-5">
            <h2 className="text-center font-serif text-3xl font-light md:text-4xl">
              Trayectoria
            </h2>
            <ol className="relative mt-14 border-l border-white/10 pl-8">
              {TIMELINE.map((item) => (
                <li key={`${item.range}-${item.title}`} className="relative mb-10 last:mb-0">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 ring-4 ring-zinc-950" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-500/90">
                    {item.range}
                  </span>
                  <h3 className="mt-1 font-medium text-zinc-100">{item.title}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{item.desc}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-center text-sm text-zinc-500">
              CV en PDF:{" "}
              <a href="#" className="font-semibold text-amber-400/90 hover:text-amber-300">
                Descargar
              </a>
            </p>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="border-t border-white/[0.06] bg-gradient-to-b from-zinc-950 to-zinc-950 py-20 md:py-28">
          <div className="mx-auto max-w-lg px-5 text-center">
            <h2 className="font-serif text-3xl font-light md:text-4xl">Contacto</h2>
            <p className="mt-4 text-zinc-500">
              Colaboraciones, freelance u oportunidades laborales.
            </p>
            <ul className="mt-10 space-y-4 text-left">
              <li className="rounded-2xl border border-white/[0.07] bg-zinc-900/40 px-5 py-4 backdrop-blur">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                  Email
                </span>
                <a
                  href="mailto:tu@email.com"
                  className="mt-1 block text-zinc-100 transition hover:text-amber-400/90"
                >
                  tu@email.com
                </a>
              </li>
              <li className="rounded-2xl border border-white/[0.07] bg-zinc-900/40 px-5 py-4 backdrop-blur">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                  LinkedIn
                </span>
                <a
                  href="https://linkedin.com/in/tu-perfil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-zinc-100 transition hover:text-amber-400/90"
                >
                  linkedin.com/in/tu-perfil
                </a>
              </li>
              <li className="rounded-2xl border border-white/[0.07] bg-zinc-900/40 px-5 py-4 backdrop-blur">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                  GitHub
                </span>
                <a
                  href="https://github.com/dayronavila76-sys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-zinc-100 transition hover:text-amber-400/90"
                >
                  github.com/dayronavila76-sys
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
