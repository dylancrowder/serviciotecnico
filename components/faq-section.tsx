"use client"

import { useState } from "react"

interface FAQItem {
  question: string
  answer: string
}

const faqData: FAQItem[] = [
  {
    question: "¿Qué servicios de reparación ofrecen?",
    answer:
      "Ofrezco servicios completos de reparación y mantenimiento: instalación de componentes (RAM, discos duros, SSD), limpieza profunda, cambio de pasta térmica, instalación y formateo de Windows, eliminación de virus, optimización del sistema, diagnóstico de fallas y respaldo de datos.",
  },
  {
    question: "¿Pueden venir a mi domicilio o debo llevar la computadora?",
    answer:
      "Ofrezco ambas opciones para tu comodidad. Puedo ir a tu casa u oficina para realizar el servicio en el lugar, o puedes traer tu computadora a mi taller. El servicio a domicilio tiene un costo adicional dependiendo de la distancia.",
  },
  {
    question: "¿Cuánto tiempo toma una reparación típica?",
    answer:
      "Depende del servicio. Una limpieza y mantenimiento toma 1-2 horas. La instalación de Windows puede tomar 2-3 horas. Diagnósticos complejos o reparaciones de hardware pueden requerir 1-2 días. Siempre te informo el tiempo estimado antes de comenzar.",
  },
  {
    question: "¿Ofrecen garantía en las reparaciones?",
    answer:
      "Sí, todos mis servicios incluyen garantía. El trabajo realizado tiene garantía de 30 días. Los componentes nuevos instalados mantienen su garantía de fábrica. Si surge algún problema relacionado con el servicio, lo soluciono sin costo adicional.",
  },
  {
    question: "¿Qué debo hacer antes de llevar mi computadora?",
    answer:
      "Te recomiendo hacer un respaldo de tus archivos importantes si es posible. Si no puedes, yo puedo hacerlo antes de cualquier procedimiento. Anota tu contraseña de Windows si la tienes. No te preocupes por limpiar la computadora, eso es parte de mi trabajo.",
  },
  {
    question: "¿Cuáles son los métodos de pago aceptados?",
    answer:
      "Acepto efectivo, transferencias bancarias y pagos por WhatsApp. El pago se realiza una vez completado el servicio y estés satisfecho con el resultado. Para servicios a domicilio, puedes pagar al finalizar la visita.",
  },
]

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <div className="w-full flex justify-center items-start">
      <div className="flex-1 px-4 md:px-12 py-16 md:py-20 flex flex-col lg:flex-row justify-start items-start gap-6 lg:gap-12">
        <div className="w-full lg:flex-1 flex flex-col justify-center items-start gap-4 lg:py-5">
          <div className="w-full flex flex-col justify-center text-[#49423D] font-semibold leading-tight md:leading-[44px] font-sans text-4xl tracking-tight">
            Preguntas frecuentes
          </div>
          <div className="w-full text-[#605A57] text-base font-normal leading-7 font-sans">
            Respuestas a las dudas más comunes
            <br className="hidden md:block" />
            sobre nuestros servicios técnicos.
          </div>
        </div>

        {/* Right Column - FAQ Items */}
        <div className="w-full lg:flex-1 flex flex-col justify-center items-center">
          <div className="w-full flex flex-col">
            {faqData.map((item, index) => {
              const isOpen = openItems.includes(index)

              return (
                <div key={index} className="w-full border-b border-[rgba(73,66,61,0.16)] overflow-hidden">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-5 py-[18px] flex justify-between items-center gap-5 text-left hover:bg-[rgba(73,66,61,0.02)] transition-colors duration-200"
                    aria-expanded={isOpen}
                  >
                    <div className="flex-1 text-[#49423D] text-base font-medium leading-6 font-sans">
                      {item.question}
                    </div>
                    <div className="flex justify-center items-center">
                      <ChevronDownIcon
                        className={`w-6 h-6 text-[rgba(73,66,61,0.60)] transition-transform duration-300 ease-in-out ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-5 pb-[18px] text-[#605A57] text-sm font-normal leading-6 font-sans">
                      {item.answer}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
