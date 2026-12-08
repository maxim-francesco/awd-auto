import useGoogleReviews from '@/hooks/useGoogleReviews';
import { Skeleton } from '@/components/ui/skeleton';
import { Star, StarHalf, ExternalLink, AlertCircle } from 'lucide-react';
import { AnimatedSection, StaggeredGrid, StaggeredItem } from '@/components/ui/animated-section';

const PLACE_ID = "ChIJH3E05WENSUcRVkXRZZSfecw";
const REVIEWS_URL = `https://search.google.com/local/reviews?placeid=${PLACE_ID}`;

// Helper function to render star ratings with the existing AWD gold
const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  return (
    <div className="flex items-center text-gold">
      {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} fill="currentColor" size={16} />)}
      {halfStar && <StarHalf key="half" fill="currentColor" size={16} />}
      {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} size={16} className="text-border" />)}
    </div>
  );
};

const GoogleReviewsSection = () => {
  const { reviews, placeDetails, loading, error } = useGoogleReviews(PLACE_ID);
  const topReviews = reviews.slice(0, 5);
  const hasReviews = !loading && !error && topReviews.length > 0;

  return (
    <section className="border-y border-[#E0DCD2] bg-[#EFEDE6] py-16 text-foreground lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <AnimatedSection className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground md:text-4xl">
              Ce spun clienții noștri
            </h2>
            {placeDetails && (
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                Bazat pe {placeDetails.user_ratings_total} de recenzii cu o notă medie de {placeDetails.rating} din 5.
              </p>
            )}
          </AnimatedSection>

          <div className="lg:col-span-7">
            {loading && (
              <div className="grid gap-4 sm:grid-cols-2">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="space-y-4 rounded-2xl border border-[#E1DDD3] bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 rounded-full bg-muted" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-3.5 w-3/4 bg-muted" />
                        <Skeleton className="h-3 w-1/2 bg-muted" />
                      </div>
                    </div>
                    <Skeleton className="h-3 w-1/3 bg-muted" />
                    <Skeleton className="h-16 w-full bg-muted" />
                  </div>
                ))}
              </div>
            )}

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
                <AlertCircle className="mx-auto mb-3 h-8 w-8" />
                <h3 className="text-lg font-bold">Eroare la încărcare</h3>
                <p className="mt-1 text-sm text-red-700/90">{error}</p>
              </div>
            )}

            {hasReviews && (
              <>
                <StaggeredGrid className="grid gap-4 sm:grid-cols-2">
                  {topReviews.map((review, index) => (
                    <StaggeredItem key={index}>
                      <div className="flex h-full flex-col rounded-2xl border border-[#E1DDD3] bg-white p-5 shadow-[0_1px_2px_rgba(16,18,21,0.04),0_18px_40px_-32px_rgba(16,18,21,0.28)]">
                        <div className="mb-3 flex items-center gap-3">
                          <img
                            src={review.profile_photo_url}
                            alt={review.author_name}
                            className="h-10 w-10 rounded-full border border-[#E4E1D8] object-cover"
                            loading="lazy"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold leading-snug text-foreground">{review.author_name}</p>
                            <p className="text-[12px] text-muted-foreground">{review.relative_time_description}</p>
                          </div>
                        </div>
                        <div className="mb-3">{renderStars(review.rating)}</div>
                        <p className="line-clamp-4 text-[14px] leading-relaxed text-foreground/85">
                          “{review.text}”
                        </p>
                      </div>
                    </StaggeredItem>
                  ))}
                </StaggeredGrid>

                <AnimatedSection className="mt-5">
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-[14px] font-semibold text-foreground underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold-contrast"
                  >
                    Vezi toate recenziile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </AnimatedSection>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviewsSection;
