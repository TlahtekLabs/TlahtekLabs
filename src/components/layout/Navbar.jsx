import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { name: 'Inicio', href: '#inicio', id: 'inicio' },
  { name: 'Soluciones', href: '#soluciones', id: 'soluciones' },
  { name: 'Proceso', href: '#proceso', id: 'proceso' },
  { name: 'Tecnologías', href: '#tecnologias', id: 'tecnologias' },
  { name: 'FAQ', href: '#faq', id: 'faq' },
]

function Navbar({ onOpenContact }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180
      for (const link of navLinks) {
        const el = document.getElementById(link.id)
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(link.id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-base/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Marca tipográfica destacada */}
        <a
          href="#inicio"
          onClick={closeMenu}
          className="group inline-flex items-center gap-3 select-none focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="h-7 w-1.5 rounded-full bg-accent transition-all duration-300 group-hover:h-8 group-hover:brightness-110"
          />
          <div className="flex flex-col leading-none">
            <span className="text-xl font-extrabold tracking-[0.14em] text-white sm:text-2xl">
              TLAHTEK
            </span>
            <span className="mt-1 text-[10px] font-bold tracking-[0.38em] text-accent">
              LABS
            </span>
          </div>
        </a>

        {/* Navegación Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.name}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-accent/15 font-semibold text-accent'
                    : 'text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            )
          })}
        </div>

        {/* Acciones Desktop */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#contacto"
            className="text-sm font-medium text-muted transition-colors hover:text-white"
          >
            Contacto
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-base transition-all hover:brightness-110"
          >
            Hablemos
            <ArrowUpRight size={17} />
          </button>
        </div>

        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="cursor-pointer rounded-lg bg-transparent p-2 text-white hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Menú desplegable móvil */}
      {menuOpen && (
        <div className="border-t border-line bg-elevated px-6 py-5 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`rounded-lg px-4 py-3 text-sm font-medium ${
                  activeSection === link.id
                    ? 'bg-accent/15 text-accent'
                    : 'text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                closeMenu()
                onOpenContact()
              }}
              className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-base"
            >
              Solicitar contacto
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar