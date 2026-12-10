"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout"
import { Button } from "@/components/ui/luxury-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Gauge,
  Fuel,
  Calendar,
  Cog,
  Zap,
  Settings,
  ArrowLeft,
  Video,
  AlertCircle,
  Image as ImageIcon,
  Send
} from "lucide-react"
import { AnimatedSection, StaggeredGrid, StaggeredItem } from "@/components/ui/animated-section"
import { Skeleton } from "@/components/ui/skeleton"
import useListingDetails from "@/hooks/useListingDetails"
import { APIListing, getAttributeValueById } from "@/lib/attributes";
import Container from "@/components/ui/Container"
import FullscreenGallery from "@/components/FullscreenGallery";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"
import { toast } from "sonner"
import { API_BASE_URL, BUSINESS_ID } from "@/config/apiConfig"
import { formatVideoUrl } from "@/lib/videoUtils"
import { usePromotionPricing } from "@/hooks/usePromotionPricing"

function formatReferenceDate(value: string | null | undefined): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("ro-RO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Europe/Bucharest",
  });
}

const CarDetails = () => {
  const { listingId } = useParams<{ listingId: string }>()
  const navigate = useNavigate()
  const location = useLocation()

  const listingFromState = location.state?.listing as APIListing | undefined;
  const { listing: fetchedCar, loading: apiLoading, error: apiError } = useListingDetails(listingId);
  const { getPriceForListing } = usePromotionPricing();

  const car = fetchedCar || listingFromState;
  const pricing = car ? getPriceForListing(car) : null;

  // State to control if the fullscreen gallery is open
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  // State to store the index of the currently displayed image in the fullscreen gallery
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const loading = apiLoading && !listingFromState;
  const error = !car && apiError

  const [selectedImage, setSelectedImage] = useState(0)

  // Form State for Inline Enquiry
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryPhone, setEnquiryPhone] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");
  const [enquiryMessage, setEnquiryMessage] = useState("");
  const [enquiryGdpr, setEnquiryGdpr] = useState(false);
  const [isSubmittingEnquiry, setIsSubmittingEnquiry] = useState(false);

  useEffect(() => {
    if (car) {
      console.log("Date complete pentru mașina selectată:", car);
      setEnquiryMessage(`Bună ziua, sunt interesat de ${car.title}. Aș dori mai multe detalii.`);
    }
  }, [car]);

  const getAttrVal = (attrIds: string | string[], fallbackNames: string[]): string => {
    if (!car) return "N/A";
    const val = getAttributeValueById(car, attrIds, fallbackNames);
    if (val === null || val === undefined || val === "") return "N/A";
    if (typeof val === "boolean") return val ? "Da" : "Nu";
    return String(val);
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!car) return;

    if (!enquiryName.trim()) {
      toast.error("Vă rugăm să introduceți numele dumneavoastră.");
      return;
    }
    if (!enquiryPhone.trim()) {
      toast.error("Vă rugăm să introduceți numărul de telefon.");
      return;
    }
    if (!enquiryEmail.trim()) {
      toast.error("Vă rugăm să introduceți adresa de email.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(enquiryEmail.trim())) {
      toast.error("Vă rugăm să introduceți o adresă de email validă.");
      return;
    }

    if (!enquiryGdpr) {
      toast.error("Trebuie să fiți de acord cu politica de confidențialitate.");
      return;
    }

    setIsSubmittingEnquiry(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/public/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessId: BUSINESS_ID,
          name: enquiryName.trim(),
          phone: enquiryPhone.trim(),
          email: enquiryEmail.trim(),
          message: enquiryMessage.trim(),
          type: "STOCK",
          listingId: car.id,
        }),
      });

      if (response.ok) {
        toast.success("Mesajul a fost trimis. Te contactăm în curând.");
        setEnquiryName("");
        setEnquiryPhone("");
        setEnquiryEmail("");
        setEnquiryGdpr(false);
      } else {
        toast.error("A apărut o eroare. Încearcă din nou sau sună-ne.");
      }
    } catch (err) {
      console.error(err);
      toast.error("A apărut o eroare. Încearcă din nou sau sună-ne.");
    } finally {
      setIsSubmittingEnquiry(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <Container className="py-12">
            <Skeleton className="h-6 w-40 mb-6" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Skeleton for Gallery */}
                <div className="space-y-4">
                    <Skeleton className="aspect-video w-full rounded-2xl" />
                    <div className="grid grid-cols-6 gap-2">
                        {[...Array(6)].map((_, i) => <Skeleton key={i} className="aspect-video w-full rounded-lg" />)}
                    </div>
                </div>
                {/* Skeleton for Details */}
                <div className="space-y-6">
                    <Skeleton className="h-10 w-3/4" />
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-12 w-1/2" />
                    <div className="grid grid-cols-2 gap-4 py-6 border-y border-border/40">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <Skeleton className="h-12 w-12 rounded-lg" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-20" />
                                    <Skeleton className="h-5 w-24" />
                                </div>
                            </div>
                        ))}
                    </div>
                     <div className="flex flex-col sm:flex-row gap-3">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                     </div>
                    <div className="space-y-3 pt-4">
                        <Skeleton className="h-6 w-1/3" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-4/5" />
                    </div>
                </div>
            </div>
        </Container>
      </Layout>
    )
  }

  if (error || !car) {
    return (
      <Layout>
          <Container className="text-center py-20">
              <AlertCircle className="mx-auto h-16 w-16 text-red-500 mb-4" />
              <h1 className="text-3xl font-bold text-foreground mb-4">Eroare la încărcarea anunțului</h1>
              <p className="text-muted-foreground mb-8">
                  {error?.message || "Anunțul pe care îl căutați nu a putut fi găsit sau nu mai este disponibil."}
              </p>
              <Button onClick={() => navigate('/masini-disponibile')}>
                  Vezi alte mașini
              </Button>
          </Container>
      </Layout>
    )
  }

  // Get video URL: check top-level youtubeVideoId first, fallback to "attr:videoUrl" / "link video" attribute
  const rawVideoLink = car?.youtubeVideoId?.trim() || getAttrVal(["attr:videoUrl"], ["link video"]);
  const videoUrl = formatVideoUrl(rawVideoLink);
  const hasVideo = Boolean(videoUrl);

  // Processed values for display
  const kmString = getAttrVal(["attr:mileage"], ["kilometraj", "rulaj"]);
  const kmNum = parseInt(kmString, 10);
  const formattedKm = !isNaN(kmNum) ? `${kmNum.toLocaleString()} km` : "N/A";

  const ccString = getAttrVal(["attr:engineCapacity"], ["capacitate cilindrica"]);
  const formattedCc = ccString !== "N/A" ? `${ccString} cm³` : "N/A";

  const hpString = getAttrVal(["attr:powerHp"], ["putere (cp)", "putere"]);
  const formattedHp = hpString !== "N/A" ? `${hpString} CP` : "N/A";

  const referenceStart = formatReferenceDate(pricing?.referencePeriodStart);
  const referenceEnd = formatReferenceDate(pricing?.referencePeriodEnd);
  const referencePeriodLabel =
    pricing?.isDiscounted && referenceStart && referenceEnd
      ? `Preț de referință conform perioadei ${referenceStart} – ${referenceEnd}${
          pricing.referenceCoverageDays ? ` (${pricing.referenceCoverageDays} zile)` : ""
        }`
      : null;

  const carData = {
    title: car.title,
    year: getAttrVal(["attr:year"], ["an"]),
    variant: getAttrVal(["attr:bodyType"], ["caroserie"]),
    price: pricing?.effectivePrice ?? car.price ?? 0,
    images: car.images,
    description: car.description.replace(/"/g, '\\"'), // Escape quotes for JSON
    specs: [
      { icon: Gauge, label: "Rulaj", value: formattedKm },
      { icon: Cog, label: "Capacitate cilindrică", value: formattedCc },
      { icon: Zap, label: "Putere", value: formattedHp },
      { icon: Fuel, label: "Combustibil", value: getAttrVal(["attr:fuelType"], ["combustibil"]) },
      { icon: Settings, label: "Transmisie", value: getAttrVal(["attr:gearbox", "attr:transmission"], ["cutie de viteze", "transmisie"]) },
      { icon: Calendar, label: "An fabricație", value: getAttrVal(["attr:year"], ["an"]) }
    ]
  }

  return (
    <Layout>
       <Helmet>
        <title>{`${carData.title} | AWD Auto Cluj`}</title>
        <meta name="description" content={`Cumpără ${carData.title} de la AWD Auto. Preț: ${carData.price.toLocaleString()}€. ${carData.description.substring(0, 120)}...`} />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org/",
              "@type": "Vehicle",
              "name": "${carData.title}",
              "image": "${carData.images?.[0]?.url}",
              "description": "${carData.description}",
              "brand": {
                "@type": "Brand",
                "name": "${carData.title.split(' ')[0]}"
              },
              "offers": {
                "@type": "Offer",
                "url": "${window.location.href}",
                "priceCurrency": "EUR",
                "price": "${carData.price}"
              },
              "mileageFromOdometer": {
                  "@type": "QuantitativeValue",
                  "value": ${!isNaN(kmNum) ? kmNum : 0},
                  "unitCode": "KMT"
              },
              "productionDate": "${carData.year}"
            }
          `}
        </script>
      </Helmet>

      {/* AT-A-GLANCE — dark gallery/information split */}
      <section className="border-b border-white/[0.08] bg-ink-deep py-7 text-ink-foreground sm:py-10">
        <Container>
          <motion.button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-2 text-ink-muted transition-colors hover:text-gold"
            whileHover={{ x: -4 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-[15px] font-semibold">Înapoi la listă</span>
          </motion.button>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Mobile-first information block; right column on desktop */}
            <AnimatedSection className="order-1 min-w-0 lg:col-start-2 lg:row-start-1">
              <div className="space-y-5">
                <div>
                  <h1 className="text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink-foreground sm:text-4xl lg:text-[2.55rem]">
                    {carData.title}
                  </h1>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {carData.year && carData.year !== 'N/A' && (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] font-semibold text-ink-muted">
                        {carData.year}
                      </span>
                    )}
                    {carData.variant && carData.variant !== 'N/A' && (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] font-semibold text-ink-muted">
                        {carData.variant}
                      </span>
                    )}
                    {getAttrVal(["attr:fuelType"], ["combustibil"]) !== 'N/A' && (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] font-semibold text-ink-muted">
                        {getAttrVal(["attr:fuelType"], ["combustibil"])}
                      </span>
                    )}
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-5">
                  {pricing?.isDiscounted && (
                    <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-soft">
                      Preț promoțional
                    </p>
                  )}
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span
                      data-testid="vehicle-price"
                      className="text-4xl font-extrabold tracking-[-0.04em] text-gold-soft sm:text-5xl"
                    >
                      {carData.price.toLocaleString("ro-RO")} €
                    </span>
                    <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-ink-muted">(TVA Inclus)</span>
                  </div>
                  {pricing?.isDiscounted && pricing.referencePrice !== null && (
                    <div className="mt-2 space-y-1">
                      <p
                        data-testid="vehicle-reference-price"
                        className="text-[13.5px] text-ink-muted"
                      >
                        Preț anterior:{" "}
                        <span className="font-semibold line-through">
                          {pricing.referencePrice.toLocaleString("ro-RO")} €
                        </span>
                      </p>
                      {referencePeriodLabel && (
                        <p className="text-[11px] leading-relaxed text-ink-muted/85">
                          {referencePeriodLabel}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
                  {hasVideo && (
                    <a
                      href={videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-light inline-flex min-h-12 items-center justify-center gap-2 px-6 text-[15px] font-semibold"
                    >
                      <Video className="h-4 w-4 text-gold" />
                      Vezi Video
                    </a>
                  )}
                </div>
              </div>
            </AnimatedSection>

            {/* Gallery */}
            <AnimatedSection className="order-2 min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
              <div className="space-y-3">
                <motion.div
                  className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-raised sm:aspect-video"
                  layoutId={`car-image-${car.id}`}
                  onClick={() => {
                    setCurrentImageIndex(selectedImage);
                    setIsGalleryOpen(true);
                  }}
                >
                  <img
                    src={carData.images?.length > 0 ? carData.images[selectedImage].url : 'https://via.placeholder.com/1200x800.png?text=AWD+Auto'}
                    alt={carData.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </motion.div>

                {carData.images && carData.images.length > 1 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-1">
                      <span className="flex items-center gap-1.5 text-[12.5px] text-ink-muted">
                        <ImageIcon className="h-3.5 w-3.5 text-gold" />
                        {selectedImage + 1} / {carData.images.length} fotografii
                      </span>
                      <span className="hidden text-[11px] uppercase tracking-[0.12em] text-ink-muted/80 sm:inline">
                        Glisează pentru mai multe
                      </span>
                    </div>

                    <Carousel
                      opts={{ align: "start", dragFree: true, containScroll: "trimSnaps" }}
                      className="w-full px-1"
                    >
                      <CarouselContent className="-ml-2">
                        {carData.images.map((image, index) => (
                          <CarouselItem
                            key={index}
                            className="pl-2 basis-1/3 sm:basis-1/4 lg:basis-1/5"
                          >
                            <motion.button
                              onClick={() => setSelectedImage(index)}
                              className={`relative aspect-video w-full overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                                selectedImage === index
                                  ? "border-gold ring-1 ring-gold/40"
                                  : "border-white/[0.09] hover:border-gold/50"
                              }`}
                              whileHover={{ scale: 1.04 }}
                              whileTap={{ scale: 0.96 }}
                            >
                              <img
                                src={image.url}
                                alt={`Thumbnail ${index + 1}`}
                                className="h-full w-full object-cover"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCurrentImageIndex(index);
                                  setIsGalleryOpen(true);
                                }}
                              />
                              {selectedImage !== index && (
                                <div className="pointer-events-none absolute inset-0 bg-black/30 transition-colors hover:bg-transparent" />
                              )}
                            </motion.button>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="left-0 bg-ink-raised/90 border-gold/40 text-gold-soft hover:bg-gold hover:text-ink" />
                      <CarouselNext className="right-0 bg-ink-raised/90 border-gold/40 text-gold-soft hover:bg-gold hover:text-ink" />
                    </Carousel>
                  </div>
                )}
              </div>
            </AnimatedSection>

            {/* Compact spec grid */}
            <AnimatedSection delay={0.08} className="order-3 min-w-0 lg:col-start-2 lg:row-start-2">
              <StaggeredGrid className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {carData.specs.map((spec, index) => (
                  <StaggeredItem
                    key={index}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5"
                  >
                    <div className="flex items-center gap-2 text-ink-muted">
                      <spec.icon className="h-4 w-4 shrink-0 text-gold" />
                      <p className="text-[11px] font-semibold uppercase leading-tight tracking-[0.09em]">{spec.label}</p>
                    </div>
                    <p className="mt-2 text-[15px] font-bold text-ink-foreground">{spec.value}</p>
                  </StaggeredItem>
                ))}
              </StaggeredGrid>

            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* IN-DEPTH — entire lower canvas is warm light */}
      <section id="detalii-si-descriere" className="bg-background py-12 text-foreground lg:py-16">
        <Container>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-10">
            {/* Description — editorial, directly on the warm page surface */}
            {car.description && car.description.trim().length > 0 && (
              <AnimatedSection className="min-w-0">
                <div className="lg:pt-1">
                  <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-[1.7rem]">
                    Descriere Detaliată
                  </h2>
                  <div className="mt-4 h-px w-12 bg-gold/60" />
                  <p className="mt-5 max-w-[72ch] whitespace-pre-wrap break-words text-[16px] font-normal leading-[1.75] text-foreground/85 [overflow-wrap:anywhere]">
                    {car.description}
                  </p>
                </div>
              </AnimatedSection>
            )}

            {/* Inline enquiry form */}
            <AnimatedSection delay={0.06} className="min-w-0">
              <div
                id="formular"
                className="scroll-mt-24 rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-[0_1px_2px_rgba(16,18,21,0.04)] sm:p-6 lg:sticky lg:top-24"
              >
                <h2 className="text-xl font-extrabold tracking-[-0.02em] text-foreground">
                  Ești interesat de această mașină?
                </h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
                  Lasă-ne datele tale și te contactăm în cel mai scurt timp.
                </p>

                <form onSubmit={handleEnquirySubmit} className="mt-5 space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="enquiry-name" className="text-[13px] font-semibold text-foreground">Nume și Prenume *</Label>
                    <Input
                      id="enquiry-name"
                      type="text"
                      placeholder="Numele tău"
                      value={enquiryName}
                      onChange={(e) => setEnquiryName(e.target.value)}
                      className="min-h-[46px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="enquiry-phone" className="text-[13px] font-semibold text-foreground">Telefon *</Label>
                    <Input
                      id="enquiry-phone"
                      type="tel"
                      placeholder="+40 722 123 456"
                      value={enquiryPhone}
                      onChange={(e) => setEnquiryPhone(e.target.value)}
                      className="min-h-[46px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="enquiry-email" className="text-[13px] font-semibold text-foreground">Email *</Label>
                    <Input
                      id="enquiry-email"
                      type="email"
                      placeholder="adresa@email.ro"
                      value={enquiryEmail}
                      onChange={(e) => setEnquiryEmail(e.target.value)}
                      className="min-h-[46px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="enquiry-message" className="text-[13px] font-semibold text-foreground">Mesaj</Label>
                    <Textarea
                      id="enquiry-message"
                      value={enquiryMessage}
                      onChange={(e) => setEnquiryMessage(e.target.value)}
                      className="min-h-[100px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
                    />
                  </div>

                  <div className="flex items-start space-x-3 pt-1">
                    <Checkbox
                      id="enquiry-gdpr"
                      checked={enquiryGdpr}
                      onCheckedChange={(checked) => setEnquiryGdpr(checked as boolean)}
                      className="mt-0.5 border-[#CFCBC0] data-[state=checked]:bg-gold data-[state=checked]:text-ink"
                    />
                    <Label htmlFor="enquiry-gdpr" className="text-[13px] font-normal leading-relaxed text-muted-foreground">
                      Am citit și sunt de acord cu{" "}
                      <a
                        href="/politica-confidentialitate"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-gold-contrast underline hover:text-foreground"
                      >
                        Politica de Confidențialitate
                      </a>{" "}
                      a site-ului.
                    </Label>
                  </div>

                  <button
                    type="submit"
                    disabled={!enquiryGdpr || isSubmittingEnquiry}
                    className="btn-gold mt-1 inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-6 text-[15px] font-bold text-ink"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmittingEnquiry ? "Se trimite..." : "Trimite solicitarea"}
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

       <FullscreenGallery
        images={carData.images || []}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        initialImageIndex={currentImageIndex}
      />
    </Layout>
  )
}

export default CarDetails
