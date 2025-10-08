"use client"

import type React from "react"

import { useState } from "react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")

    // Simulate form submission
    setTimeout(() => {
      console.log("[v0] Form data:", formData)
      setStatus("success")
      setTimeout(() => {
        setStatus("idle")
        setFormData({ name: "", email: "", phone: "", service: "", message: "" })
      }, 3000)
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
      <div className="self-stretch px-4 sm:px-6 md:px-24 py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
        <div className="w-full max-w-[616px] px-4 sm:px-6 py-4 sm:py-5 overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4">
          <div className="px-[14px] py-[6px] bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border border-[rgba(2,6,23,0.08)]">
            <div className="w-[14px] h-[14px] relative overflow-hidden flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 2L10 10M2 10L10 2" stroke="#37322F" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="text-center flex justify-center flex-col text-[#37322F] text-xs font-medium leading-3 font-sans">
              Contacto
            </div>
          </div>
          <div className="w-full text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-sans tracking-tight">
            Solicita tu servicio técnico
          </div>
          <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
            Completa el formulario y te contactaré lo antes posible
            <br />
            para coordinar el servicio que necesitas.
          </div>
        </div>
      </div>

      <div className="self-stretch flex justify-center items-start">
        <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
          <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
            {Array.from({ length: 200 }).map((_, i) => (
              <div
                key={i}
                className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
              />
            ))}
          </div>
        </div>

        <div className="flex-1 border-l border-r border-[rgba(55,50,47,0.12)] p-6 sm:p-8 md:p-12 lg:p-16">
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-[#37322F] text-sm font-medium font-sans">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="px-4 py-3 bg-white border border-[rgba(55,50,47,0.12)] rounded-lg text-[#37322F] text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#37322F] focus:border-transparent transition-all"
                  placeholder="Tu nombre"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-[#37322F] text-sm font-medium font-sans">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="px-4 py-3 bg-white border border-[rgba(55,50,47,0.12)] rounded-lg text-[#37322F] text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#37322F] focus:border-transparent transition-all"
                  placeholder="Tu teléfono"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[#37322F] text-sm font-medium font-sans">
                Correo electrónico *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="px-4 py-3 bg-white border border-[rgba(55,50,47,0.12)] rounded-lg text-[#37322F] text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#37322F] focus:border-transparent transition-all"
                placeholder="tu@email.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="service" className="text-[#37322F] text-sm font-medium font-sans">
                Tipo de servicio *
              </label>
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="px-4 py-3 bg-white border border-[rgba(55,50,47,0.12)] rounded-lg text-[#37322F] text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#37322F] focus:border-transparent transition-all"
              >
                <option value="">Selecciona un servicio</option>
                <option value="hardware">Instalación de componentes</option>
                <option value="maintenance">Mantenimiento y limpieza</option>
                <option value="windows">Instalación de Windows</option>
                <option value="optimization">Optimización y formateo</option>
                <option value="virus">Eliminación de virus</option>
                <option value="backup">Respaldo de datos</option>
                <option value="diagnosis">Diagnóstico de fallas</option>
                <option value="other">Otro servicio</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-[#37322F] text-sm font-medium font-sans">
                Describe el problema o servicio que necesitas *
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="px-4 py-3 bg-white border border-[rgba(55,50,47,0.12)] rounded-lg text-[#37322F] text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#37322F] focus:border-transparent transition-all resize-none"
                placeholder="Cuéntame qué necesitas..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full h-12 px-12 py-3 relative bg-[#37322F] hover:bg-[#2A2520] disabled:bg-[#605A57] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] overflow-hidden rounded-full flex justify-center items-center cursor-pointer transition-all"
            >
              <div className="w-full h-[41px] absolute left-0 top-0 bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
              <div className="flex flex-col justify-center text-white text-sm font-medium leading-5 font-sans">
                {status === "sending" ? "Enviando..." : status === "success" ? "¡Enviado!" : "Enviar solicitud"}
              </div>
            </button>

            {status === "success" && (
              <div className="text-center text-green-600 text-sm font-medium">¡Gracias! Te contactaré pronto.</div>
            )}
          </form>
        </div>

        <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
          <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
            {Array.from({ length: 200 }).map((_, i) => (
              <div
                key={i}
                className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
