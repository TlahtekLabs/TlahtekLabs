
import { useEffect, useRef } from 'react'
import {
    X,
    Mail,
    MessageCircle,
    BriefcaseBusiness,
    Code2,
    Camera,
    ArrowUpRight,
} from 'lucide-react'

const contactLinks = [
    {
        name: 'Correo electrónico',
        description: 'Envíanos un mensaje',
        icon: Mail,
        href: 'mailto:contacto@tlahteklabs.com?subject=Consulta%20de%20servicios%20-%20Tlahtek%20Labs&body=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20sus%20servicios.',
    },
    {
  name: 'WhatsApp',
  description: 'Conversemos sobre tu proyecto',
  icon: MessageCircle,
  href: `https://wa.me/15659384319?text=${encodeURIComponent(
    '¡Hola! Me gustaría recibir información sobre los servicios de Tlahtek Labs. Tengo un proyecto en mente y quisiera conocer cómo podrían ayudarme.'
  )}`,
},
  /*
  {
    name: 'LinkedIn',
    description: 'Conoce nuestra empresa',
    icon: BriefcaseBusiness,
    href: 'https://www.linkedin.com/',
  },
  {
    name: 'GitHub',
    description: 'Explora nuestro trabajo',
    icon: Code2,
    href: 'https://github.com/',
  },
  {
    name: 'Instagram',
    description: 'Síguenos en redes sociales',
    icon: Camera,
    href: 'https://www.instagram.com/',
  },*/
]

function ContactModal({ isOpen, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    }

    if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
      aria-labelledby="contact-modal-title"
      className="
        m-auto
        w-[calc(100%-2rem)] max-w-lg
        max-h-[90dvh]
        rounded-2xl
        border border-modal-border
        bg-modal p-0 text-modal-heading
        shadow-[0_20px_60px_var(--brand-shadow)]
        backdrop:bg-background/75
        backdrop:backdrop-blur-sm
      "
    >
      {/* Encabezado */}
      <div className="flex items-start justify-between border-b border-modal-border px-6 py-6">
        <div>
          <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-primary">
            Tlahtek Labs
          </span>

          <h2
            id="contact-modal-title"
            className="text-2xl font-bold text-modal-heading"
          >
            Hablemos de tu proyecto
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-modal-body">
            Elige el medio que prefieras para comunicarte con nosotros.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana de contacto"
          className="
            ml-4 shrink-0 rounded-lg p-2
            text-modal-body
            transition-colors duration-200
            hover:bg-modal-card
            hover:text-primary
          "
        >
          <X size={22} />
        </button>
      </div>

      {/* Enlaces */}
      <div className="max-h-[60dvh] space-y-3 overflow-y-auto p-5">
        {contactLinks.map((contact) => {
          const Icon = contact.icon
          const isExternal = contact.href.startsWith('https://')

          return (
            <a
              key={contact.name}
              href={contact.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              onClick={onClose}
              className="
                group flex items-center gap-4
                rounded-xl
                border border-modal-border
                bg-modal-card p-4
                transition-all duration-200
                hover:-translate-y-0.5
                hover:border-accent
                hover:shadow-[0_5px_15px_var(--brand-shadow)]
              "
            >
              {/* Icono */}
              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-xl
                  bg-primary-soft
                  text-primary
                  transition-colors
                  group-hover:bg-accent
                  group-hover:text-background
                "
              >
                <Icon size={23} />
              </div>

              {/* Información */}
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-modal-heading">
                  {contact.name}
                </h3>

                <p className="mt-1 text-sm text-modal-body">
                  {contact.description}
                </p>
              </div>

              {/* Flecha */}
              <ArrowUpRight
                size={19}
                className="
                  shrink-0 text-modal-body
                  transition-colors
                  group-hover:text-primary
                "
              />
            </a>
          )
        })}
      </div>

      {/* Pie */}
      <div className="border-t border-modal-border px-6 py-4 text-center">
        <p className="text-xs text-modal-body">
          Tecnología, innovación y soluciones a tu medida.
        </p>
      </div>
    </dialog>
  )
}

export default ContactModal
