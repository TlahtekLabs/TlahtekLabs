import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

function Navbar({ onOpenContact }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Proyectos', href: '#proyectos' },
  ]

  const closeMenu = () => setMenuOpen(false)

  const handleContact = () => {
    closeMenu()
    onOpenContact()
  }

  return (
    <header
      className="
        sticky top-0 z-50 w-full
        border-b border-border-dark
        bg-navbar/95 text-on-dark
        shadow-[0_4px_20px_var(--brand-shadow)]
        backdrop-blur-xl
      "
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <a
          href="#inicio"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-tight"
        >
          Tlahtek <span className="text-accent">Labs</span>
        </a>

        {/* Navegación escritorio */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-on-dark-muted transition-colors duration-300 hover:text-accent"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Contacto escritorio */}
        <button
          type="button"
          onClick={handleContact}
          className="
            hidden items-center gap-2
            rounded-xl bg-accent px-5 py-3
            text-sm font-semibold text-background
            transition-all duration-300
            hover:-translate-y-0.5 hover:brightness-110
            hover:shadow-[0_4px_15px_var(--brand-shadow-primary)]
            md:flex
          "
        >
          Contáctanos
          <ArrowUpRight size={17} />
        </button>

        {/* Botón móvil */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="rounded-lg p-2 text-on-dark transition-colors hover:bg-accent-soft md:hidden"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Menú móvil */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border-dark bg-navbar px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-on-dark-muted transition-colors hover:bg-accent-soft hover:text-accent"
              >
                {link.name}
              </a>
            ))}

            <button
              type="button"
              onClick={handleContact}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-background transition-colors hover:brightness-110"
            >
              Contáctanos
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
