import type { PublicLandingModel } from '#/lib/types'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'

const AUTOPLAY_MS = 6000

interface ModelCarouselProps {
  /** Ya filtrados y con al menos uno. Cambiar la lista (otro filtro) se hace con `key`, que reinicia el índice. */
  models: PublicLandingModel[]
}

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
      className="relative size-full overflow-hidden bg-neutral-950"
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
          className={`absolute inset-0 size-full object-contain transition-opacity duration-700 ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <p
        aria-live="polite"
        className="absolute right-4 bottom-4 max-w-[80%] rounded-lg bg-black/60 px-4 py-2 text-right text-xl font-semibold text-white backdrop-blur-sm sm:right-8 sm:bottom-8 sm:text-3xl"
      >
        {current.name}
      </p>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Modelo anterior"
            onClick={() => go(-1)}
            className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
          >
            <ChevronLeft className="size-7" />
          </button>
          <button
            type="button"
            aria-label="Modelo siguiente"
            onClick={() => go(1)}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
          >
            <ChevronRight className="size-7" />
          </button>
          <div className="absolute bottom-4 left-4 flex gap-2 sm:bottom-8 sm:left-8">
            {models.map((model, i) => (
              <button
                key={model.id}
                type="button"
                aria-label={`Ver ${model.name}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
