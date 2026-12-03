function LogoWatermark({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 760 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-bg-structure h-full w-full"
      >
        <defs>
          {/* Resplandor luminoso para el haz de luz */}
          <filter id="amberGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Degradado metálico sutil (#FFFFFF -> #D0D0D0) */}
          <linearGradient id="bgMetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#D0D0D0" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#D0D0D0" stopOpacity="0.15" />
          </linearGradient>

          {/* Degradado del haz de luz ámbar (#F29F05 -> #FFFFFF) */}
          <linearGradient id="lightBeamGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#F29F05" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#F29F05" stopOpacity="1" />
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F29F05" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* =========================================
            1. HEXÁGONO IZQUIERDO (Base + Luz)
        ========================================= */}
        <path
          d="M210 38 L355 122 V298 L210 382 L65 298 V122 Z"
          stroke="url(#bgMetalGrad)"
          strokeWidth="22"
          strokeLinejoin="round"
        />
        {/* Detalles geométricos internos del hexágono */}
        <path
          d="M95 140 L185 88 M95 210 L145 181 M95 280 L185 332"
          stroke="#D0D0D0"
          strokeOpacity="0.35"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Haz de luz recorriendo el borde del hexágono */}
        <path
          d="M210 38 L355 122 V298 L210 382 L65 298 V122 Z"
          stroke="url(#lightBeamGrad)"
          strokeWidth="4"
          strokeLinejoin="round"
          filter="url(#amberGlow)"
          className="logo-light-beam"
        />

        {/* =========================================
            2. SEMI-RECTÁNGULO REDONDEADO DERECHO
        ========================================= */}
        <rect
          x="375"
          y="78"
          width="320"
          height="264"
          rx="58"
          stroke="url(#bgMetalGrad)"
          strokeWidth="22"
        />
        {/* Haz de luz recorriendo el semi-rectángulo */}
        <rect
          x="375"
          y="78"
          width="320"
          height="264"
          rx="58"
          stroke="url(#lightBeamGrad)"
          strokeWidth="4"
          filter="url(#amberGlow)"
          className="logo-light-beam-delayed"
        />

        {/* =========================================
            3. ONDAS CONECTORAS CENTRALES (Luz principal)
        ========================================= */}
        {/* Base suave de las ondas */}
        <path
          d="M195 198 C255 250, 315 245, 375 192 C435 139, 495 144, 555 196"
          stroke="#F29F05"
          strokeOpacity="0.28"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M235 234 C295 282, 350 277, 408 226 C466 175, 522 180, 575 230"
          stroke="#F29F05"
          strokeOpacity="0.22"
          strokeWidth="15"
          strokeLinecap="round"
        />

        {/* Pulsos de luz brillantes viajando por las ondas */}
        <path
          d="M195 198 C255 250, 315 245, 375 192 C435 139, 495 144, 555 196"
          stroke="url(#lightBeamGrad)"
          strokeWidth="8"
          strokeLinecap="round"
          filter="url(#amberGlow)"
          className="logo-light-beam"
        />
        <path
          d="M235 234 C295 282, 350 277, 408 226 C466 175, 522 180, 575 230"
          stroke="url(#lightBeamGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          filter="url(#amberGlow)"
          className="logo-light-beam-delayed"
        />
      </svg>
    </div>
  )
}

export default LogoWatermark