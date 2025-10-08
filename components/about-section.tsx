export default function AboutSection() {
  return (
    <div className="self-stretch pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-12 sm:pb-16 md:pb-20 lg:pb-24 flex flex-col justify-start items-center gap-8 sm:gap-10 md:gap-12 lg:gap-16 border-b border-[rgba(55,50,47,0.06)]">
      <div className="w-full max-w-[937px] lg:w-[937px] flex flex-col justify-center items-center gap-3 sm:gap-4">
        <div className="px-[14px] py-[6px] bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border border-[rgba(2,6,23,0.08)]">
          <div className="text-center flex justify-center flex-col text-[#37322F] text-xs font-medium leading-3 font-sans">
            Sobre mí
          </div>
        </div>
        <div className="w-full max-w-[600px] text-center flex justify-center flex-col text-[#37322F] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal leading-tight font-serif">
          Tu técnico de confianza
        </div>
        <div className="w-full max-w-[506px] text-center flex justify-center flex-col text-[rgba(55,50,47,0.80)] text-sm sm:text-base md:text-lg leading-relaxed font-sans font-medium">
          Experiencia, dedicación y compromiso con cada reparación
        </div>
      </div>

      <div className="w-full max-w-[937px] lg:w-[937px] flex flex-col md:flex-row justify-start items-center gap-8 md:gap-12 lg:gap-16 px-4 sm:px-6 md:px-0">
        {/* Photo */}
        <div className="w-full md:w-[320px] lg:w-[380px] flex-shrink-0">
          <div className="w-full aspect-[3/4] bg-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] rounded-[12px] overflow-hidden">
            <img src="/professional-technician-portrait-smiling-confident.jpg" alt="Técnico profesional" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-start items-start gap-6">
          <div className="flex flex-col gap-4">
            <h3 className="text-[#37322F] text-xl sm:text-2xl font-semibold leading-tight font-sans">
              Más de 5 años ayudando a resolver problemas tecnológicos
            </h3>
            <p className="text-[rgba(55,50,47,0.80)] text-base leading-relaxed font-sans">
              Me especializo en brindar soluciones rápidas y efectivas para todo tipo de problemas con computadoras.
              Desde reparaciones simples hasta diagnósticos complejos, mi objetivo es que tu equipo funcione como nuevo.
            </p>
            <p className="text-[rgba(55,50,47,0.80)] text-base leading-relaxed font-sans">
              Trabajo con transparencia y honestidad, explicándote cada paso del proceso. Ya sea que necesites una
              reparación urgente o un mantenimiento preventivo, estoy aquí para ayudarte.
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M16.6667 5L7.50004 14.1667L3.33337 10"
                    stroke="#37322F"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-[#37322F] text-base font-medium font-sans">
                Servicio a domicilio o en mi taller
              </span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M16.6667 5L7.50004 14.1667L3.33337 10"
                    stroke="#37322F"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-[#37322F] text-base font-medium font-sans">
                Diagnóstico gratuito y presupuesto sin compromiso
              </span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M16.6667 5L7.50004 14.1667L3.33337 10"
                    stroke="#37322F"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-[#37322F] text-base font-medium font-sans">
                Garantía en todos los trabajos realizados
              </span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M16.6667 5L7.50004 14.1667L3.33337 10"
                    stroke="#37322F"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-[#37322F] text-base font-medium font-sans">
                Atención personalizada y seguimiento post-servicio
              </span>
            </div>
          </div>

          <div className="pt-2">
            <div className="h-10 sm:h-11 md:h-12 px-6 sm:px-8 md:px-10 py-2 sm:py-[6px] relative bg-[#37322F] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] overflow-hidden rounded-full flex justify-center items-center cursor-pointer hover:bg-[#2A2520] transition-colors">
              <div className="flex flex-col justify-center text-white text-sm sm:text-base md:text-[15px] font-medium leading-5 font-sans">
                Contactar por WhatsApp
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
