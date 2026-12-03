import { useState } from 'react'
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Workflow,
  DatabaseZap,
  LayoutDashboard,
  Bot,
  Search,
  PenTool,
  Rocket,
  Headphones,
  ChevronDown,
  Mail,
  Send,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'

import Navbar from './components/layout/Navbar'
import ContactModal from './components/ui/ContactModal'
import BrandLogo from './components/ui/BrandLogo'
import WhatsAppIcon from './components/ui/WhatsAppIcon'
import LogoWatermark from './components/ui/LogoWatermark'

const solutions = [
  {
    icon: Bot,
    problem: '¿Procesos manuales y dependencias de hojas de cálculo?',
    title: 'Automatización de Procesos',
    description:
      'Integramos sus herramientas actuales y automatizamos flujos operativos para reducir errores de captura y optimizar la productividad del equipo.',
    deliverables: [
      'Integración entre sistemas y APIs',
      'Generación automática de reportes y alertas',
      'Eliminación de doble captura de información',
    ],
  },
  {
    icon: LayoutDashboard,
    problem: '¿Toma de decisiones sin visibilidad consolidada de indicadores?',
    title: 'Dashboards y Analítica de Datos',
    description:
      'Centralizamos sus fuentes de información en tableros ejecutivos en tiempo real para ofrecer visibilidad precisa del desempeño de su organización.',
    deliverables: [
      'KPIs comerciales, operativos y financieros',
      'Conexión directa a bases de datos',
      'Visualización clara orientada a resultados',
    ],
  },
  {
    icon: Workflow,
    problem: '¿Sistemas genéricos que limitan el crecimiento operativo?',
    title: 'Software y Plataformas a la Medida',
    description:
      'Desarrollamos sistemas web internos, portales corporativos y herramientas diseñadas específicamente para los flujos de trabajo de su empresa.',
    deliverables: [
      'Arquitectura web escalable y segura',
      'Control granular de roles y permisos',
      'Interfaz intuitiva para adopción inmediata',
    ],
  },
  {
    icon: DatabaseZap,
    problem: '¿Información comercial y seguimiento de clientes dispersos?',
    title: 'Sistemas de Gestión y CRM',
    description:
      'Estructuramos el seguimiento de prospectos, cotizaciones y atención postventa en una plataforma centralizada con trazabilidad completa.',
    deliverables: [
      'Embudo comercial centralizado',
      'Historial unificado de clientes y actividades',
      'Alertas de seguimiento y métricas de cierre',
    ],
  },
]

const processSteps = [
  {
    step: '01',
    icon: Search,
    title: 'Diagnóstico',
    subtitle: 'Análisis de operación',
    description:
      'Evaluamos sus flujos actuales, identificamos áreas de mejora y establecemos objetivos medibles antes de iniciar el desarrollo.',
    output: 'Entregable: Alcance técnico y propuesta de solución',
  },
  {
    step: '02',
    icon: PenTool,
    title: 'Diseño',
    subtitle: 'Arquitectura y prototipo',
    description:
      'Definimos la estructura del sistema y las interfaces visuales para validar el funcionamiento de la solución desde etapas tempranas.',
    output: 'Entregable: Prototipo funcional y cronograma',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Implementación',
    subtitle: 'Desarrollo iterativo',
    description:
      'Construimos por módulos funcionales con demostraciones semanales que garantizan transparencia y control sobre cada avance.',
    output: 'Entregable: Plataforma probada en producción',
  },
  {
    step: '04',
    icon: Headphones,
    title: 'Seguimiento',
    subtitle: 'Soporte y evolución',
    description:
      'Capacitamos a su personal, monitoreamos la estabilidad del sistema y acompañamos su escalamiento conforme crece la operación.',
    output: 'Entregable: Documentación y soporte continuo',
  },
]

const techStack = [
  {
    name: 'React',
    role: 'Interfaces web de alto rendimiento',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    name: 'Python',
    role: 'Automatización y ciencia de datos',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  },
  {
    name: 'Java & Spring',
    role: 'Arquitectura empresarial robusta',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg',
  },
  {
    name: 'Laravel & PHP',
    role: 'Plataformas web y sistemas ERP',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg',
  },
  {
    name: 'Node.js',
    role: 'APIs e integraciones en tiempo real',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'PostgreSQL & MySQL',
    role: 'Gestión de bases de datos relacionales',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'Power BI & SQL',
    role: 'Inteligencia de negocios y analítica',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg',
  },
  {
    name: 'Docker',
    role: 'Despliegue seguro y escalable',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
  },
]

const faqs = [
  {
    question: '¿Cuál es el tiempo estimado de desarrollo e implementación?',
    answer:
      'El plazo depende de la complejidad del proyecto: una automatización específica o tablero ejecutivo requiere entre 1 y 3 semanas, mientras que una plataforma web a la medida toma de 4 a 10 semanas con entregas funcionales semanales.',
  },
  {
    question: '¿Se requieren conocimientos técnicos internos para gestionar el proyecto?',
    answer:
      'No es necesario. Nuestro equipo traduce los requerimientos operativos de su empresa en soluciones tecnológicas, presentando avances visuales y reportes ejecutivos claros en cada etapa.',
  },
  {
    question: '¿Cómo funciona la propiedad del software, los datos y el alojamiento?',
    answer:
      'Ofrecemos dos esquemas según los objetivos y presupuesto de su organización:\n\n• Desarrollo a medida (100% propiedad de su empresa): Al finalizar el proyecto, entregamos el código fuente, la base de datos y los accesos administrativos, otorgando control total sin pagos recurrentes por licencia. En esta modalidad, su empresa asume directamente el costo de la infraestructura de alojamiento a su nombre, o bien lo desplegamos en su propia infraestructura.\n\n• Esquema por licencia o suscripción mensual: Acceso a una plataforma modular mediante renta periódica que incluye alojamiento en la nube y actualizaciones continuas. Permite reducir la inversión inicial y mantiene en todo momento la propiedad exclusiva de su información y datos.',
  },
  {
    question: '¿Es posible integrar las soluciones con sistemas existentes (ERP, CRM, Excel)?',
    answer:
      'Sí. Desarrollamos conectores y APIs que enlazan sus herramientas actuales para automatizar el flujo de datos sin interrumpir su operación diaria.',
  },
  {
    question: '¿Qué respaldo técnico existe posterior a la entrega del proyecto?',
    answer:
      'Todos los desarrollos incluyen un periodo de garantía, documentación técnica y capacitación para su equipo. Asimismo, disponemos de planes de mantenimiento y evolución continua.',
  },
]

function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [waExpanded, setWaExpanded] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    contact: '',
    message: '',
  })

  const whatsappUrl = `https://wa.me/15659384319?text=${encodeURIComponent(
    'Buen día, Tlahtek Labs. Me gustaría solicitar información sobre sus soluciones tecnológicas.'
  )}`

  const handleFormSubmit = (e) => {
    e.preventDefault()
    const text = `Buen día, Tlahtek Labs. Mi nombre es ${formData.name}${
      formData.company ? ` de la empresa ${formData.company}` : ''
    }. ${formData.message}${formData.contact ? ` | Contacto: ${formData.contact}` : ''}`

    window.open(
      `https://wa.me/15659384319?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className="min-h-screen bg-base text-muted">
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main>
        {/* 1. HERO */}
        <section
          id="inicio"
          className="hero-dots relative flex min-h-[calc(100dvh-5rem)] items-center overflow-hidden px-6 py-20 lg:px-8"
        >
          <LogoWatermark
            className="
              absolute left-1/2 top-1/2 z-0
              w-[880px] max-w-none
              -translate-x-1/2 -translate-y-1/2
              opacity-95
              lg:left-[56%] lg:w-[1060px]
            "
          />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Conecta tu operación,{' '}
                <span className="text-accent">libera tu tiempo.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                Desarrollamos software a la medida y automatizamos procesos empresariales para optimizar recursos, eliminar tareas repetitivas y respaldar sus decisiones con datos precisos.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-accent px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-base shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  Solicitar diagnóstico
                  <ArrowRight size={18} />
                </a>

                <a
                  href="#soluciones"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-elevated/90 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-accent hover:text-accent"
                >
                  Explorar soluciones
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 text-xs font-medium text-white sm:text-sm">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-accent" />
                  Entregas funcionales semanales
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-accent" />
                  Propiedad a medida o licencia flexible
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-accent" />
                  Capacitación y soporte técnico
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-line bg-elevated/95 p-8 shadow-2xl backdrop-blur-md">
                {/* Encabezado con etiqueta superior y logo amplio bien encuadrado */}
                <div className="mb-6 flex flex-col items-center border-b border-line pb-6 text-center">
                  <div className="mb-4 flex w-full justify-end">
                    <span className="rounded-full border border-line-accent bg-deep px-3.5 py-1 text-xs font-bold text-accent">
                      Proyección de impacto
                    </span>
                  </div>

                  <div className="flex w-full items-center justify-center rounded-2xl border border-line bg-deep/90 px-6 py-5">
                    <BrandLogo className="h-24 w-auto sm:h-28" showText={false} />
                  </div>
                </div>

                {/* Visualizaciones ilustrativas de efectividad operativa */}
                <div className="space-y-4">
                  {/* Gráfica 1: Curva de crecimiento de efectividad */}
                  <div className="rounded-2xl border border-line bg-deep/90 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-white">
                          Efectividad operativa
                        </p>
                        <p className="text-xs text-muted">
                          Evolución tras automatización e integración
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-accent/15 px-2.5 py-1 text-xs font-bold text-accent">
                        <TrendingUp size={14} />
                        En ascenso
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 300 92"
                      className="h-22 w-full overflow-visible"
                      role="img"
                      aria-label="Gráfica ilustrativa del incremento sostenido en efectividad operativa"
                    >
                      <defs>
                        <linearGradient id="effectivenessArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#F29F05" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#F29F05" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Líneas guía horizontales */}
                      <line x1="0" y1="20" x2="300" y2="20" stroke="#D0D0D0" strokeOpacity="0.12" strokeDasharray="4 4" />
                      <line x1="0" y1="50" x2="300" y2="50" stroke="#D0D0D0" strokeOpacity="0.12" strokeDasharray="4 4" />
                      <line x1="0" y1="80" x2="300" y2="80" stroke="#D0D0D0" strokeOpacity="0.18" />

                      {/* Línea base (operación manual) */}
                      <path
                        d="M 8 72 Q 95 70, 165 68 T 292 65"
                        fill="none"
                        stroke="#D0D0D0"
                        strokeOpacity="0.4"
                        strokeWidth="2"
                        strokeDasharray="5 5"
                      />

                      {/* Área degradada bajo curva optimizada */}
                      <path
                        d="M 8 72 C 75 68, 125 46, 185 30 C 230 18, 265 13, 292 10 L 292 80 L 8 80 Z"
                        fill="url(#effectivenessArea)"
                      />

                      {/* Curva principal ámbar */}
                      <path
                        d="M 8 72 C 75 68, 125 46, 185 30 C 230 18, 265 13, 292 10"
                        fill="none"
                        stroke="#F29F05"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />

                      {/* Puntos de hitos */}
                      <circle cx="8" cy="72" r="3.5" fill="#D0D0D0" />
                      <circle cx="115" cy="52" r="3.5" fill="#F29F05" />
                      <circle cx="205" cy="25" r="3.5" fill="#F29F05" />
                      <circle cx="292" cy="10" r="4.5" fill="#FFFFFF" stroke="#F29F05" strokeWidth="2.5" />
                    </svg>

                    <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-muted">
                      <span>Operación manual</span>
                      <span className="text-accent">Operación conectada</span>
                    </div>
                  </div>

                  {/* Gráfica 2: Barras de capacidad operativa */}
                  <div className="rounded-2xl border border-line bg-deep/90 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold text-white">
                          Capacidad y control operativo
                        </p>
                        <p className="mt-0.5 text-xs text-muted">
                          Escalamiento continuo con visibilidad en tiempo real
                        </p>
                      </div>

                      {/* Mini gráfico de barras progresivas */}
                      <div className="flex h-12 shrink-0 items-end gap-1.5" aria-hidden="true">
                        <span className="h-4 w-2.5 rounded-t bg-white/25" />
                        <span className="h-6 w-2.5 rounded-t bg-white/45" />
                        <span className="h-9 w-2.5 rounded-t bg-accent/75" />
                        <span className="h-12 w-2.5 rounded-t bg-accent" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CATÁLOGO DE SOLUCIONES */}
        <section id="soluciones" className="scroll-mt-20 border-t border-line bg-elevated px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Catálogo de soluciones
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Soluciones diseñadas para retos operativos específicos
              </h2>
              <p className="mt-4 text-base text-muted sm:text-lg">
                Identifique el área clave a optimizar dentro de su organización. Implementamos la arquitectura tecnológica adecuada para cada necesidad.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {solutions.map((item) => {
                const Icon = item.icon
                return (
                  <article
                    key={item.title}
                    className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-8 transition-all duration-300 hover:border-line-accent"
                  >
                    <div>
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line-accent bg-deep text-accent">
                          <Icon size={24} />
                        </div>
                        <span className="rounded-lg border border-line-accent bg-deep px-3.5 py-1.5 text-xs font-semibold text-white">
                          {item.problem}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                        {item.deliverables.map((deliv) => (
                          <li key={deliv} className="flex items-center gap-2.5 text-xs font-medium text-white sm:text-sm">
                            <CheckCircle2 size={16} className="shrink-0 text-accent" />
                            {deliv}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7">
                      <a
                        href="#contacto"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-transform group-hover:translate-x-1"
                      >
                        Solicitar cotización
                        <ArrowRight size={16} />
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* 3. DIAGRAMA PASO A PASO */}
        <section id="proceso" className="scroll-mt-20 border-t border-line bg-base px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Metodología de trabajo
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Proceso estructurado con visibilidad en cada etapa
              </h2>
              <p className="mt-4 text-base text-muted">
                Operamos bajo un esquema transparente con entregables definidos para garantizar certidumbre y cumplimiento en tiempos.
              </p>
            </div>

            <div className="relative mt-16 grid gap-6 lg:grid-cols-4">
              <div
                aria-hidden="true"
                className="absolute top-12 left-[12%] right-[12%] hidden h-0.5 bg-gradient-to-r from-accent/40 via-accent to-accent/40 lg:block"
              />

              {processSteps.map((step) => {
                const Icon = step.icon
                return (
                  <div
                    key={step.step}
                    className="relative flex flex-col justify-between rounded-2xl border border-line bg-elevated p-6"
                  >
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-accent bg-deep text-accent shadow-md">
                          <Icon size={22} />
                        </div>
                        <span className="text-2xl font-extrabold text-muted">
                          {step.step}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-bold text-accent">
                        {step.subtitle}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-6 rounded-xl border border-line bg-deep px-3.5 py-2.5 text-xs font-semibold text-white">
                      {step.output}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 4. TECNOLOGÍAS CON LOGOS OFICIALES */}
        <section id="tecnologias" className="scroll-mt-20 border-t border-line bg-elevated px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  Respaldo técnico
                </span>
                <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                  Tecnologías modernas, probadas y escalables
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Seleccionamos estándares líderes en la industria para asegurar que cada plataforma sea rápida, segura y sostenible a largo plazo.
                </p>

                <div className="mt-8 rounded-2xl border border-line bg-deep p-6">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 shrink-0 text-accent" size={22} />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        Estándares de ingeniería y seguridad
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        Control de versiones, respaldos automatizados, entornos de validación independientes y documentación técnica completa.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex flex-col items-center justify-between rounded-2xl border border-line bg-card p-5 text-center transition-all hover:-translate-y-1 hover:border-line-accent"
                  >
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-deep p-2.5">
                      <img
                        src={tech.logo}
                        alt={`Logo de ${tech.name}`}
                        className="h-9 w-9 object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {tech.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted">
                        {tech.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. PREGUNTAS FRECUENTES */}
        <section id="faq" className="scroll-mt-20 border-t border-line bg-base px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Preguntas frecuentes
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Información clave antes de iniciar su proyecto
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-line-accent bg-elevated'
                        : 'border-line bg-elevated hover:border-accent/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      style={{ color: '#FFFFFF', backgroundColor: 'transparent' }}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none"
                    >
                      <span
                        style={{ color: '#FFFFFF' }}
                        className="text-sm font-bold sm:text-base"
                      >
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={20}
                        className={`shrink-0 text-accent transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        style={{ color: '#D0D0D0' }}
                        className="whitespace-pre-line border-t border-line bg-deep/60 px-6 pt-4 pb-6 text-sm leading-relaxed"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 6. CONTÁCTANOS */}
        <section id="contacto" className="scroll-mt-20 border-t border-line bg-elevated px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 rounded-3xl border border-line-accent bg-base p-8 shadow-2xl sm:p-12 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">
                    Contacto ejecutivo
                  </span>
                  <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                    Hablemos de su proyecto
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    Comparta sus requerimientos operativos o tecnológicos. Nuestro equipo le responderá en menos de 24 horas hábiles con una propuesta estructurada.
                  </p>

                  <div className="mt-8 rounded-2xl border border-line bg-elevated p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent">
                      Atención directa
                    </p>
                    <p className="mt-1.5 text-sm text-white">
                      Comuníquese vía WhatsApp para coordinar una sesión de diagnóstico inicial.
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-accent px-5 py-3.5 text-sm font-extrabold text-base transition-all hover:brightness-110"
                    >
                      <WhatsAppIcon size={18} />
                      Agendar diagnóstico por WhatsApp
                    </a>
                  </div>
                </div>

                <div className="mt-8 border-t border-line pt-6 text-sm text-muted">
                  <p>Correo electrónico corporativo:</p>
                  <a
                    href="mailto:tlahteklabs@gmail.com"
                    className="mt-1 inline-flex items-center gap-2 font-semibold text-white hover:text-accent"
                  >
                    <Mail size={16} className="text-accent" />
                    tlahteklabs@gmail.com
                  </a>
                </div>
              </div>

              <form
                onSubmit={handleFormSubmit}
                className="space-y-4 rounded-2xl border border-line bg-elevated p-6 sm:p-8 lg:col-span-7"
              >
                <h3 className="text-lg font-bold text-white">
                  Solicitud de cotización
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-white">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Carlos Méndez"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-line bg-deep px-4 py-3 text-sm text-white placeholder:text-muted/75 focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-white">
                      Empresa u organización
                    </label>
                    <input
                      type="text"
                      placeholder="Nombre de su empresa"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full rounded-xl border border-line bg-deep px-4 py-3 text-sm text-white placeholder:text-muted/75 focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-white">
                    Teléfono o correo electrónico *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. 55 1234 5678 o correo@empresa.com"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full rounded-xl border border-line bg-deep px-4 py-3 text-sm text-white placeholder:text-muted/75 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-white">
                    Descripción del requerimiento *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describa brevemente el proceso a automatizar o el sistema que requiere desarrollar..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-line bg-deep px-4 py-3 text-sm text-white placeholder:text-muted/75 focus:border-accent focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent py-4 text-sm font-extrabold uppercase tracking-wider text-base transition-all hover:brightness-110"
                >
                  Enviar solicitud
                  <Send size={17} />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-line bg-deep px-6 py-12 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <BrandLogo className="h-10 w-auto" showText={false} />

          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-white">
            <a href="#soluciones" className="hover:text-accent">Soluciones</a>
            <a href="#proceso" className="hover:text-accent">Proceso</a>
            <a href="#tecnologias" className="hover:text-accent">Tecnologías</a>
            <a href="#faq" className="hover:text-accent">FAQ</a>
            <a href="#contacto" className="hover:text-accent">Contacto</a>
          </div>

          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Tlahtek Labs. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE DE WHATSAPP DESPLEGABLE + SUBIR */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          onMouseEnter={() => setWaExpanded(true)}
          onMouseLeave={() => setWaExpanded(false)}
          onClick={(e) => {
            if (window.matchMedia('(hover: none)').matches && !waExpanded) {
              e.preventDefault()
              setWaExpanded(true)
            }
          }}
          className="group flex h-13 items-center overflow-hidden rounded-full bg-[#25D366] px-3.5 text-white shadow-xl transition-all duration-300 hover:brightness-105"
        >
          <WhatsAppIcon size={25} className="shrink-0" />
          <span
            className={`overflow-hidden whitespace-nowrap text-xs font-extrabold tracking-wide transition-all duration-300 ${
              waExpanded
                ? 'ml-2.5 max-w-[175px] opacity-100'
                : 'ml-0 max-w-0 opacity-0'
            }`}
          >
            Contacto WhatsApp
          </span>
        </a>

        <a
          href="#inicio"
          aria-label="Volver arriba"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-elevated text-white shadow-lg transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowUp size={20} />
        </a>
      </div>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  )
}

export default App