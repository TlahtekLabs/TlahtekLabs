function BrandLogo({ className = 'h-10 w-auto', showText = true }) {
  const logoSrc = `${import.meta.env.BASE_URL}logo.jpeg`

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <img
        src={logoSrc}
        alt="Tlahtek Labs"
        className={`${className} rounded-lg object-contain`}
      />

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-wider text-white">
            TLAHTEK
          </span>
          <span className="mt-0.5 text-[11px] font-semibold tracking-[0.32em] text-accent">
            LABS
          </span>
        </div>
      )}
    </div>
  )
}

export default BrandLogo