import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const featuredArticles = [
  {
    publication: 'Times of Entrepreneurs',
    image: 'https://static.wixstatic.com/media/ec32c5_5aa3474166074a85a96c9cff17268ad6~mv2.jpg/v1/fill/w_980%2Ch_374%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/TIMES%20OF%20ENTREPRENEURS%20DB_edited.jpg',
    imageAlt: 'Times of Entrepreneurs logo',
    imageSize: { width: 120, height: 46 },
    url: '/images/TOE.png',
  },
  {
    publication: 'Story Insider',
    image: '/images/story-insider-logo.png',
    imageAlt: 'Story Insider logo',
    imageSize: { width: 160, height: 29 },
    url: 'https://storyinsider.in/article/from-a-seven-figure-hr-salary-to-starting-from-zero-how-binita-darekar-built-guided-growth-with-binita',
  },
  {
    publication: 'The Preneur',
    label: 'The Preneur',
    image: 'https://static.wixstatic.com/media/ec32c5_23f7293f10f14693bed833296521a752~mv2.png',
    imageAlt: 'The Preneur logo',
    imageSize: { width: 40, height: 40 },
    url: 'https://www.thepreneur.in/post/binita-darekar-from-corporate-hr-leadership-to-life-coaching-and-guided-growth',
  },
  {
    publication: 'Flipboard',
    label: 'Flipboard',
    image: '/images/flipboard-logo.svg',
    imageAlt: 'Flipboard logo',
    imageSize: { width: 40, height: 40 },
    url: 'https://flipboard.com/@TheEntrepre3mu5/-binita-darekar-from-corporate-hr-leader/a-pWEiYd0WS8io3uOh7YlSDA%3Aa%3A4184755390-5691dd4ecc%2Fthepreneur.in',
  },
  {
    publication: 'The Entrepreneurs of India',
    image: 'https://static.wixstatic.com/media/ec32c5_36fcbacc71d14f3b8a01af533ad11441~mv2.png/v1/crop/x_0%2Cy_2025%2Cw_7500%2Ch_3188/fill/w_339%2Ch_142%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/2025%20white%20Logo.png',
    imageAlt: 'The Entrepreneurs of India logo',
    imageSize: { width: 120, height: 46 },
    cardClassName: '!bg-[#242629]',
    url: 'https://www.timesofentrepreneurs.com/post/binita-darekar-from-corporate-hr-leadership-to-life-coaching-and-guided-growth',
  },
  {
    publication: 'Lokmat Times',
    image: 'https://www.ridenrepair.com/static/media/lokmat_times.841fcb8b1cab5427935a.png',
    imageAlt: 'Lokmat Times masthead logo',
    imageSize: { width: 184, height: 52 },
    imageFit: 'cover',
    cardClassName: '!bg-[#7b1e1b] border-[#9f3934]',
    url: 'https://www.lokmattimes.com/business/from-hr-leadership-to-growth-coaching-binita-darekars-journey-of-helping-professionals-find-clarity-and-self-trust/',
  },
]

export default function Featured() {
  const scrollerRef = useRef(null)
  const isPausedRef = useRef(false)
  const [scrollState, setScrollState] = useState({ start: true, end: false })

  const updateScrollState = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const maxScroll = scroller.scrollWidth - scroller.clientWidth
    const hasOverflow = maxScroll > 8
    setScrollState({
      start: !hasOverflow || scroller.scrollLeft < 8,
      end: !hasOverflow || scroller.scrollLeft >= maxScroll - 8,
    })
  }, [])

  useEffect(() => {
    updateScrollState()
    window.addEventListener('resize', updateScrollState)
    return () => window.removeEventListener('resize', updateScrollState)
  }, [updateScrollState])

  const scrollCards = useCallback((direction) => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const firstCard = scroller.querySelector('a')
    const distance = firstCard ? firstCard.offsetWidth + 24 : scroller.clientWidth
    const maxScroll = scroller.scrollWidth - scroller.clientWidth

    if (direction < 0 && scroller.scrollLeft < 8) {
      scroller.scrollTo({ left: maxScroll, behavior: 'smooth' })
    } else if (direction > 0 && scroller.scrollLeft >= maxScroll - 8) {
      scroller.scrollTo({ left: 0, behavior: 'smooth' })
    } else {
      scroller.scrollBy({ left: direction * distance, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const interval = window.setInterval(() => {
      if (isPausedRef.current) return

      const maxScroll = scroller.scrollWidth - scroller.clientWidth
      if (maxScroll <= 8) return

      const firstCard = scroller.querySelector('a')
      const distance = firstCard ? firstCard.offsetWidth + 24 : scroller.clientWidth
      if (scroller.scrollLeft >= maxScroll - 8) {
        scroller.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        scroller.scrollBy({ left: distance, behavior: 'smooth' })
      }
    }, 3500)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section id="featured" className="py-8 md:py-10" style={{ background: 'var(--gradient-stone)' }}>
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="relative flex min-h-11 items-center justify-center">
          <p className="text-center text-[11px] uppercase tracking-[0.32em] text-accent">Featured</p>
          <div className="absolute right-0 flex gap-3">
            <button
              type="button"
              aria-label="Previous featured stories"
              onClick={() => scrollCards(-1)}
              disabled={scrollState.start}
              className="h-11 w-11 rounded-full border border-border flex items-center justify-center text-foreground hover:border-accent hover:text-accent disabled:opacity-30 transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next featured stories"
              onClick={() => scrollCards(1)}
              disabled={scrollState.end}
              className="h-11 w-11 rounded-full border border-border flex items-center justify-center text-foreground hover:border-accent hover:text-accent disabled:opacity-30 transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="relative mt-6">
          <div
            ref={scrollerRef}
            onScroll={updateScrollState}
            onMouseEnter={() => { isPausedRef.current = true }}
            onMouseLeave={() => { isPausedRef.current = false }}
            onFocus={() => { isPausedRef.current = true }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) isPausedRef.current = false
            }}
            tabIndex={0}
            role="region"
            aria-label="Featured stories, use arrow keys to scroll"
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                event.preventDefault()
                scrollCards(1)
              }
              if (event.key === 'ArrowLeft') {
                event.preventDefault()
                scrollCards(-1)
              }
            }}
            className="flex items-stretch gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
          {featuredArticles.map(({ publication, label, image, imageAlt, imageSize, imageFit, cardClassName = '', url }) => (
            <a
              key={publication}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read Binita Darekar's feature in ${publication}`}
              className={`group flex min-h-32 shrink-0 basis-[85%] snap-start flex-col items-center justify-center rounded-xl border border-border/60 bg-card p-4 shadow-[0_28px_56px_-12px_rgba(24,28,22,0.42)] transition hover:border-accent/60 hover:shadow-[0_36px_76px_-14px_rgba(24,28,22,0.56)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)] ${cardClassName}`}
            >
              {image ? (
                <span className="flex h-16 w-full items-center justify-center">
                  <img
                    src={image}
                    alt={imageAlt}
                    loading="lazy"
                    className="drop-shadow-[0_9px_14px_rgba(0,0,0,0.52)]"
                    style={{ ...imageSize, objectFit: imageFit || 'contain' }}
                  />
                </span>
              ) : (
                <span className="flex h-16 w-full items-center justify-center text-center font-serif text-lg text-primary">
                  {publication}
                </span>
              )}
              {label ? (
                <span className="mt-2 flex h-5 items-center justify-center rounded-full bg-secondary/70 px-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                  {label}
                </span>
              ) : null}
            </a>
          ))}
          </div>
          {!scrollState.end && (
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-4 w-16 bg-gradient-to-l from-background to-transparent"
              aria-hidden="true"
            />
          )}
        </div>
      </div>
    </section>
  )
}
