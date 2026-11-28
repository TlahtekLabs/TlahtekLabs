import { useState } from 'react'

import {
  Code2,
  ChartNoAxesCombined,
  ArrowRight,
} from 'lucide-react'

import Navbar from './components/layout/Navbar'
import ContactModal from './components/ui/ContactModal'

function App() {
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <>
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main>
        {/* ==========================================
            SECCIÓN PRINCIPAL - HERO
        ========================================== */}
        
<section
  id="inicio"
  className="
    hero-pattern
    flex min-h-[calc(100dvh-5rem)]
    flex-col items-center justify-center
    px-6 py-24
    text-center text-on-dark
  "
>
  <span
    className="
      mb-8 rounded-full
      border border-accent/40
      bg-accent-soft
      px-5 py-2
      text-xs font-semibold
      uppercase tracking-widest
      text-accent
    "
  >
    Desarrollo de software y análisis de datos
  </span>

  <h1
    className="
      mb-6
      text-5xl font-bold
      uppercase tracking-tight
      md:text-7xl
      lg:text-8xl
    "
  >
    Tlahtek <span className="text-accent">Labs</span>
  </h1>

  <h2
    className="
      mb-6 max-w-4xl
      text-2xl font-bold
      leading-tight
      md:text-4xl
    "
  >
    Conecta tu operación, libera tu tiempo
  </h2>

  <p
    className="
      mb-10 max-w-2xl
      text-base leading-relaxed
      text-on-dark-muted
      md:text-lg
    "
  >
    Desarrollamos soluciones tecnológicas que optimizan
    tus procesos, conectan tu información y transforman
    tus datos en decisiones estratégicas.
  </p>

  <div className="flex flex-wrap items-center justify-center gap-4">

    <a
      href="#servicios"
      className="
        flex items-center justify-center gap-3
        rounded-lg bg-accent
        px-7 py-4
        text-sm font-bold text-primary
        transition-all duration-300
        hover:-translate-y-1
        hover:brightness-110
        hover:shadow-[0_8px_25px_var(--brand-shadow-primary)]
      "
    >
      Conoce nuestros servicios
      <ArrowRight size={20} />
    </a>

    <button
      type="button"
      onClick={() => setContactOpen(true)}
      className="
        flex items-center justify-center gap-3
        rounded-lg
        border border-accent/60
        bg-transparent
        px-7 py-4
        text-sm font-bold text-on-dark
        transition-all duration-300
        hover:-translate-y-1
        hover:bg-accent-soft
        hover:text-accent
      "
    >
      Contáctanos
      <ArrowRight size={20} />
    </button>

  </div>
</section>


        {/* ==========================================
            SECCIÓN DE SERVICIOS
        ========================================== */}
        <section
          id="servicios"
          className="
            scroll-mt-20
            bg-surface px-6 py-24
            text-heading
          "
        >
          <div className="mx-auto max-w-6xl">

            {/* Encabezado */}
            <div className="mb-14 text-center">
              <span
                className="
                  mb-4 inline-block
                  text-sm font-semibold
                  uppercase tracking-widest
                  text-primary
                "
              >
                Nuestros servicios
              </span>

              <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
                ¿Qué hacemos?
              </h2>

              <p className="mx-auto max-w-2xl text-lg leading-relaxed text-body">
                Combinamos tecnología, innovación y análisis
                para desarrollar soluciones que generan valor.
              </p>
            </div>

            {/* Tarjetas */}
            <div className="grid gap-8 md:grid-cols-2">

              {/* Desarrollo de software */}
              <article
                className="
                  group rounded-2xl
                  border border-border
                  bg-card p-8
                  shadow-[0_4px_15px_var(--brand-shadow)]
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:shadow-[0_12px_30px_var(--brand-shadow)]
                "
              >
                <div
                  className="
                    mb-6 flex h-16 w-16
                    items-center justify-center
                    rounded-2xl bg-primary-soft
                    transition-colors
                    group-hover:bg-card-hover
                  "
                >
                  <Code2
                    className="text-primary"
                    size={36}
                  />
                </div>

                <h3 className="mb-4 text-2xl font-semibold text-heading">
                  Desarrollo de software
                </h3>

                <p className="leading-relaxed text-body">
                  Diseñamos y desarrollamos soluciones digitales
                  adaptadas a las necesidades de cada empresa,
                  optimizando procesos y mejorando resultados.
                </p>
              </article>

              {/* Análisis de datos */}
              <article
                className="
                  group rounded-2xl
                  border border-border
                  bg-card p-8
                  shadow-[0_4px_15px_var(--brand-shadow)]
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:shadow-[0_12px_30px_var(--brand-shadow)]
                "
              >
                <div
                  className="
                    mb-6 flex h-16 w-16
                    items-center justify-center
                    rounded-2xl bg-primary-soft
                    transition-colors
                    group-hover:bg-card-hover
                  "
                >
                  <ChartNoAxesCombined
                    className="text-primary"
                    size={36}
                  />
                </div>

                <h3 className="mb-4 text-2xl font-semibold text-heading">
                  Análisis de datos
                </h3>

                <p className="leading-relaxed text-body">
                  Transformamos información en conocimiento
                  mediante herramientas de análisis y visualización
                  que facilitan la toma de decisiones.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </>
  )
}

export default App
