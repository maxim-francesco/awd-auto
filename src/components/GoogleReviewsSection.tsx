import { useEffect, useRef, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight, ExternalLink, Star, StarHalf } from "lucide-react"
import useGoogleReviews, { type GoogleReview } from "@/hooks/useGoogleReviews"
import { Skeleton } from "@/components/ui/skeleton"
import { AnimatedSection } from "@/components/ui/animated-section"
import Container from "@/components/ui/Container"
import { cn } from "@/lib/utils"

const PLACE_ID = "ChIJH3E05WENSUcRVkXRZZSfecw"
const REVIEWS_URL = `https://search.google.com/local/reviews?placeid=${PLACE_ID}`

/** Google's official "G" mark, kept small so it reads as attribution, not decoration. */
const GoogleGlyph = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
    <path
      fill="#FFC107"
      d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
    />
    <path
      fill="#FF3D00"
      d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
    />
  </svg>
)

interface StarsProps {
  rating: number
  size?: number
  className?: string
  decorative?: boolean
}

const Stars = ({ rating, size = 16, className, decorative = false }: StarsProps) => {
  const safeRating = Math.max(0, Math.min(5, rating))
  const fullStars = Math.floor(safeRating)
  const hasHalfStar = safeRating % 1 >= 0.5
  const emptyStars = Math.max(0, 5 - fullStars - (hasHalfStar ? 1 : 0))
  const label = `${safeRating.toFixed(1).replace(".", ",")} din 5 stele`

  return (
    <div
      className={cn("flex items-center gap-0.5 text-gold", className)}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": label })}
    >
      {Array.from({ length: fullStars }).map((_, index) => (
        <Star key={`full-${index}`} size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
      {hasHalfStar && (
        <StarHalf key="half" size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      )}
      {Array.from({ length: emptyStars }).map((_, index) => (
        <Star
          key={`empty-${index}`}
          size={size}
          className="text-[#DAD5C8]"
          fill="currentColor"
          strokeWidth={0}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

/** Romanian pluralisation: 1 recenzie, 2–19 recenzii, 20+ / 100+ de recenzii. */
const reviewNoun = (count: number) => {
  if (count === 1) return "recenzie"
  const lastTwo = count % 100
  return lastTwo >= 1 && lastTwo <= 19 ? "recenzii" : "de recenzii"
}

interface ReviewCardProps {
  review: GoogleReview
  idPrefix: string
  index: number
}

const ReviewCard = ({ review, idPrefix, index }: ReviewCardProps) => {
  const [expanded, setExpanded] = useState(false)
  const [canExpand, setCanExpand] = useState(false)
  const textRef = useRef<HTMLParagraphElement>(null)
  const textId = `${idPrefix}-google-review-text-${index}`

  useEffect(() => {
    if (expanded) return
    const element = textRef.current
    if (!element) return

    const measure = () => setCanExpand(element.scrollHeight - element.clientHeight > 2)
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [expanded, review.text])

  const initials =
    review.author_name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "G"

  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#E3DFD4] bg-white p-5 shadow-[0_1px_2px_rgba(16,18,21,0.04),0_20px_44px_-36px_rgba(16,18,21,0.35)] transition-colors duration-300 hover:border-gold/45 sm:p-6">
      <header className="flex items-center gap-3">
        {review.profile_photo_url ? (
          <img
            src={review.profile_photo_url}
            alt=""
            className="h-11 w-11 shrink-0 rounded-full border border-[#E7E3D9] object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#E7E3D9] bg-[#F3F1EA] text-[12px] font-bold text-ink/70"
          >
            {initials}
          </span>
        )}
        <div className="min-w-0">
          <p className="break-words text-[14.5px] font-bold leading-snug text-foreground">
            {review.author_name}
          </p>
          <p className="mt-0.5 text-[12px] text-muted-foreground">
            {review.relative_time_description}
          </p>
        </div>
      </header>

      <Stars rating={review.rating} className="mt-4" />

      {review.text && (
        <>
          <p
            ref={textRef}
            id={textId}
            className={cn(
              "mb-5 mt-3 whitespace-pre-line text-[14px] leading-[1.65] text-foreground/80",
              !expanded && "line-clamp-6",
            )}
          >
            {review.text}
          </p>
          {canExpand && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              aria-controls={textId}
              className="-mt-2 mb-5 self-start rounded text-[12.5px] font-bold text-gold-contrast underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-contrast focus-visible:ring-offset-2"
            >
              {expanded ? "Vezi mai puțin" : "Vezi mai mult"}
            </button>
          )}
        </>
      )}

      <footer className="mt-auto flex items-center gap-1.5 border-t border-[#EFECE3] pt-4 text-[11.5px] font-semibold text-muted-foreground">
        <GoogleGlyph className="h-3.5 w-3.5" />
        Recenzie Google
      </footer>
    </article>
  )
}

/** Centres an incomplete last row instead of leaving an awkward empty slot. */
const tabletPlacement = (index: number, count: number) =>
  count % 2 === 1 && index === count - 1 ? "sm:col-start-2" : ""

const desktopPlacement = (index: number, count: number) => {
  const remainder = count % 3
  if (remainder === 1 && index === count - 1) return "xl:col-start-3"
  if (remainder === 2 && index === count - 2) return "xl:col-start-2"
  // Reset the tablet-only centring so the desktop grid keeps its 3+2 balance.
  return "xl:col-start-auto"
}

const GoogleReviewsSection = () => {
  const { reviews, placeDetails, loading, error } = useGoogleReviews(PLACE_ID)
  const reviewCount = reviews.length
  const rating = placeDetails?.rating ?? 0
  const totalRatings = placeDetails?.user_ratings_total ?? 0
  const hasRating = rating > 0 && totalRatings > 0
  const formattedRating = rating > 0 ? rating.toFixed(1).replace(".", ",") : ""

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      setCanScrollPrev(emblaApi.canScrollPrev())
      setCanScrollNext(emblaApi.canScrollNext())
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    onSelect()
    emblaApi.on("select", onSelect).on("reInit", onSelect)
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect)
    }
  }, [emblaApi])

  const showCarousel = !loading && reviewCount > 0

  return (
    <section
      className="border-y border-[#E0DCD2] bg-[#EFEDE6] py-16 text-foreground lg:py-24"
      aria-busy={loading}
    >
      <Container>
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Recenzii Google</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.6rem]">
            Ce spun clienții noștri
          </h2>

          {loading && (
            <div className="mt-7 flex flex-col items-center gap-3">
              <Skeleton className="h-12 w-28 bg-[#E3DFD4]" />
              <Skeleton className="h-4 w-44 bg-[#E3DFD4]" />
            </div>
          )}

          {!loading && hasRating && (
            <div className="mt-6 flex flex-col items-center">
              <div className="flex items-end justify-center gap-1.5">
                <span className="text-[2.5rem] font-extrabold leading-none tracking-[-0.05em] text-foreground sm:text-[3rem] lg:text-[3.4rem]">
                  {formattedRating}
                </span>
                <span className="pb-1.5 text-[15px] font-semibold text-muted-foreground">/ 5</span>
              </div>
              <Stars rating={rating} size={19} className="mt-3" decorative />
              <p className="mt-3 text-[13.5px] font-medium text-muted-foreground">
                {totalRatings === 1
                  ? "Pe baza unei recenzii Google"
                  : `Pe baza a ${totalRatings.toLocaleString("ro-RO")} ${reviewNoun(totalRatings)} Google`}
              </p>
            </div>
          )}
        </AnimatedSection>

        {loading && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="space-y-4 rounded-2xl border border-[#E3DFD4] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <Skeleton className="h-11 w-11 rounded-full bg-[#EDEAE2]" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3.5 w-3/4 bg-[#EDEAE2]" />
                    <Skeleton className="h-3 w-1/2 bg-[#EDEAE2]" />
                  </div>
                </div>
                <Skeleton className="h-3.5 w-1/3 bg-[#EDEAE2]" />
                <Skeleton className="h-24 w-full bg-[#EDEAE2]" />
              </div>
            ))}
          </div>
        )}

        {showCarousel && (
          <>
            {/* Desktop / tablet: centred grid that stays balanced with 5 or 6 reviews.
                1024px remains a roomy 2-column tablet grid; 3 columns start at 1280px. */}
            <div className="mt-10 hidden gap-5 sm:grid sm:grid-cols-4 lg:mt-12 xl:grid-cols-6">
              {reviews.map((review, index) => (
                <div
                  key={`${review.author_name}-${review.relative_time_description}-${index}`}
                  className={cn(
                    "h-full sm:col-span-2",
                    tabletPlacement(index, reviewCount),
                    desktopPlacement(index, reviewCount),
                  )}
                >
                  <ReviewCard review={review} idPrefix="grid" index={index} />
                </div>
              ))}
            </div>

            {/* Mobile: one-card manual carousel, no autoplay. */}
            <div className="mt-8 sm:hidden">
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex touch-pan-y">
                  {reviews.map((review, index) => (
                    <div
                      key={`${review.author_name}-${review.relative_time_description}-${index}`}
                      className="min-w-0 flex-[0_0_100%] pr-3 last:pr-0"
                    >
                      <ReviewCard review={review} idPrefix="carousel" index={index} />
                    </div>
                  ))}
                </div>
              </div>

              {reviewCount > 1 && (
                <div className="mt-5 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollPrev()}
                    disabled={!canScrollPrev}
                    aria-label="Recenzia anterioară"
                    className="grid h-11 w-11 place-items-center rounded-full border border-[#D9D4C7] bg-white text-ink transition-colors hover:border-gold hover:text-gold-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-contrast disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-[18px] w-[18px]" />
                  </button>

                  <div className="flex items-center">
                    {reviews.map((review, index) => (
                      <button
                        key={`${review.author_name}-dot-${index}`}
                        type="button"
                        onClick={() => emblaApi?.scrollTo(index)}
                        aria-label={`Recenzia ${index + 1} din ${reviewCount}`}
                        aria-current={selectedIndex === index ? "true" : undefined}
                        className="grid h-11 w-6 place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-contrast"
                      >
                        <span
                          className={cn(
                            "h-1.5 rounded-full transition-all duration-200",
                            selectedIndex === index ? "w-5 bg-gold" : "w-1.5 bg-[#B9B3A5]",
                          )}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollNext()}
                    disabled={!canScrollNext}
                    aria-label="Recenzia următoare"
                    className="grid h-11 w-11 place-items-center rounded-full border border-[#D9D4C7] bg-white text-ink transition-colors hover:border-gold hover:text-gold-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-contrast disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-[18px] w-[18px]" />
                  </button>
                </div>
              )}
            </div>

            <div className="mt-10 flex justify-center lg:mt-12">
              <a
                href={REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-gold/60 bg-white px-6 py-3 text-[14.5px] font-bold text-ink shadow-[0_1px_2px_rgba(16,18,21,0.05)] transition-colors hover:border-gold hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-contrast focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFEDE6]"
              >
                <GoogleGlyph className="h-4 w-4" />
                Vezi toate recenziile pe Google
                <ExternalLink className="h-4 w-4 text-ink/60 transition-colors group-hover:text-ink" aria-hidden="true" />
              </a>
            </div>
          </>
        )}

        {!loading && reviewCount === 0 && (
          <div className="mx-auto mt-9 max-w-xl rounded-2xl border border-[#E3DFD4] bg-white/80 px-6 py-8 text-center">
            <p className="text-[14.5px] leading-relaxed text-muted-foreground">
              {error
                ? "Recenziile Google nu pot fi încărcate momentan. Le poți citi direct pe Google."
                : "Momentan nu există recenzii de afișat."}
            </p>
            <a
              href={REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-gold/60 bg-white px-5 py-2.5 text-[14px] font-bold text-ink transition-colors hover:border-gold hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-contrast focus-visible:ring-offset-2"
            >
              <GoogleGlyph className="h-4 w-4" />
              Vezi recenziile pe Google
              <ExternalLink className="h-3.5 w-3.5 text-ink/60" aria-hidden="true" />
            </a>
          </div>
        )}
      </Container>
    </section>
  )
}

export default GoogleReviewsSection
