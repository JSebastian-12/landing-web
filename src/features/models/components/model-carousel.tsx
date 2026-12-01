import type { PublicLandingModel } from '#/lib/types'
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { categoryOf } from '#/lib/categories'
import { whatsappUrl } from '#/lib/env'
import { trackWhatsappClick } from '#/lib/meta-pixel'

const AUTOPLAY_MS = 6000

interface ModelCarouselProps {
  /** Ya filtrados y con al menos uno. Cambiar la lista (otro filtro) se hace con `key`, que reinicia el índice. */
  models: PublicLandingModel[]
}

const arrowClass = 'absolute top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-white/10 p-2.5 text-white backdrop-blur-md transition hover:bg-white/25 max-sm:hidden'

export function ModelCarousel({ models }: ModelCarouselProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = models.length
  const current = models[index]!

  const go = (step: number) => setIndex((i) => (i + step + count) % count)

  // Pasa solo, salvo con el mouse encima o si el usuario pidió menos movimiento.
  useEffect(() => {
    if (count < 2 || paused || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [count, paused, index])

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Modelos"
      className="relative size-full overflow-hidden bg-black"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft')
          go(-1)
        if (e.key === 'ArrowRight')
          go(1)
      }}
    >
      {models.map((model, i) => (
        <img
          key={model.id}
          src={model.imageUrl}
          alt={model.name}
          aria-hidden={i !== index}
          loading={i === 0 ? 'eager' : 'lazy'}
          // El zoom lento solo en la activa: la imagen respira mientras se lee.
          className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[1000ms,7000ms] ease-out motion-reduce:transition-none ${
            i === index ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
          }`}
        />
      ))}

      {/* Degradado abajo para que el nombre y el botón se lean sobre cualquier foto. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/85 via-black/35 to-transparent" />

      <div key={current.id} className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-5 px-5 pb-8 sm:px-12 sm:pb-12 animate-[rise_600ms_ease-out] motion-reduce:animate-none">
        <div aria-live="polite">
          <p className="text-sm text-white/70 sm:text-base">{categoryOf(current.category).singular}</p>
          <h2 className="max-w-3xl text-4xl leading-none font-bold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl">
            {current.name}
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5">
          <a
            href={whatsappUrl(current.name)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsappClick(current.name)}
            className="flex items-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 font-semibold text-neutral-950 shadow-lg shadow-black/30 transition hover:bg-[#3ee07a] active:scale-[0.98]"
          >
            <MessageCircle className="size-5" aria-hidden />
            Consultar por WhatsApp
          </a>

          {count > 1 && (
            <div className="flex items-center gap-1.5">
              {models.map((model, i) => (
                <button
                  key={model.id}
                  type="button"
                  aria-label={`Ver ${model.name}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  // Área táctil más alta que la barra visible.
                  className="group py-3"
                >
                  <span className={`block h-1 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-white' : 'w-3 bg-white/40 group-hover:bg-white/70'
                  }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {count > 1 && (
        <>
          <button type="button" aria-label="Modelo anterior" onClick={() => go(-1)} className={`${arrowClass} left-4 sm:left-6`}>
            <ChevronLeft className="size-6" />
          </button>
          <button type="button" aria-label="Modelo siguiente" onClick={() => go(1)} className={`${arrowClass} right-4 sm:right-6`}>
            <ChevronRight className="size-6" />
          </button>
        </>
      )}
    </section>
  )
}
