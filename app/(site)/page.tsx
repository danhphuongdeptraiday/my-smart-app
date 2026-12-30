import Image from "next/image";
import Link from "next/link";
import QuoteSection from "@/components/QuoteSection";
import HeroCarousel from "@/components/HeroCarousel";
import { ArrowRightIcon } from "@/components/icons";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import type { Image as SanityImage } from "sanity";
import {
  FALLBACK_HERO_SLIDES,
  FALLBACK_RESTAURANT_IMAGE_URL,
  FALLBACK_SPA_IMAGE_URL,
  FALLBACK_HOMESTAY_IMAGE_URL,
  FALLBACK_SEASONS,
} from "@/data/fallbacks/home";

const HOME_QUERY = `*[_type == "homePage"][0]{
  heroImages,
  heroTitle,
  heroSubtitle,
  heroPrimaryButtonLabel,
  heroSecondaryButtonLabel,
  philosophyTitle,
  philosophyBody,
  philosophyImage,
  philosophyPoints,
  servicesSectionTitle,
  serviceRestaurant,
  serviceSpa,
  serviceHomestay,
  seasonsEyebrow,
  seasonsTitle,
  seasonsLinkLabel,
  seasons
}`;

type HeroImageDoc = SanityImage & { alt?: string };

type ServiceRestaurantDoc = {
  image?: SanityImage;
  eyebrow?: string;
  title?: string;
  description?: string;
  linkLabel?: string;
};

type ServiceCardDoc = {
  image?: SanityImage;
  title?: string;
  subtitle?: string;
};

type SeasonDoc = {
  title: string;
  period?: string;
  desc?: string;
  image?: SanityImage;
};

type HomePageData = {
  heroImages?: HeroImageDoc[];
  heroTitle?: string;
  heroSubtitle?: string;
  heroPrimaryButtonLabel?: string;
  heroSecondaryButtonLabel?: string;
  philosophyTitle?: string;
  philosophyBody?: string;
  philosophyPoints?: { title: string; body: string }[];
  philosophyImage?: SanityImage;
  servicesSectionTitle?: string;
  serviceRestaurant?: ServiceRestaurantDoc;
  serviceSpa?: ServiceCardDoc;
  serviceHomestay?: ServiceCardDoc;
  seasonsEyebrow?: string;
  seasonsTitle?: string;
  seasonsLinkLabel?: string;
  seasons?: SeasonDoc[];
};

export default async function HomePage() {
  const data = await client.fetch<HomePageData | null>(HOME_QUERY);
  const heroSlides = (data?.heroImages ?? []).map((image) => ({
    url: urlFor(image).width(1920).quality(80).url(),
    alt: image.alt || "Lá Dao Retreat",
  }));
  const slides = heroSlides.length > 0 ? heroSlides : FALLBACK_HERO_SLIDES;
  const heroTitle = data?.heroTitle || "Đắm mình trong màn sương";
  const heroSubtitle =
    data?.heroSubtitle ||
    "Lá Dao là một tổ hợp du lịch bao gồm Spa, Nhà hàng và Homestay tại Tả Van - Sa Pa";
  const heroPrimaryButtonLabel = data?.heroPrimaryButtonLabel || "Đặt phòng ngay";
  const heroSecondaryButtonLabel = data?.heroSecondaryButtonLabel || "Khám phá Sapa";

  const servicesSectionTitle = data?.servicesSectionTitle || "Các Dịch vụ tại Thánh đường";

  const restaurant = data?.serviceRestaurant;
  const restaurantImageUrl = restaurant?.image
    ? urlFor(restaurant.image).width(1400).quality(80).url()
    : FALLBACK_RESTAURANT_IMAGE_URL;
  const restaurantEyebrow = restaurant?.eyebrow || "Ẩm thực & Cà phê";
  const restaurantTitle = restaurant?.title || "Nhà hàng";
  const restaurantDescription =
    restaurant?.description ||
    "Thưởng thức hương vị vùng cao nguyên bản với nguyên liệu được lấy trực tiếp từ những thửa ruộng bậc thang bản Tả Van.";
  const restaurantLinkLabel = restaurant?.linkLabel || "Xem thực đơn";

  const spa = data?.serviceSpa;
  const spaImageUrl = spa?.image
    ? urlFor(spa.image).width(800).quality(80).url()
    : FALLBACK_SPA_IMAGE_URL;
  const spaTitle = spa?.title || "Spa";
  const spaSubtitle = spa?.subtitle || "Nghi thức của nước";

  const homestay = data?.serviceHomestay;
  const homestayImageUrl = homestay?.image
    ? urlFor(homestay.image).width(800).quality(80).url()
    : FALLBACK_HOMESTAY_IMAGE_URL;
  const homestayTitle = homestay?.title || "Homestay";
  const homestaySubtitle = homestay?.subtitle || "Nghỉ ngơi giữa núi rừng";

  const seasonsEyebrow = data?.seasonsEyebrow || "Trải nghiệm các Mùa";
  const seasonsTitle = data?.seasonsTitle || "Khi Mây Ngừng Bay";
  const seasonsLinkLabel = data?.seasonsLinkLabel || "Lịch Sapa";
  const seasons =
    data?.seasons && data.seasons.length > 0
      ? data.seasons.map((season) => ({
          title: season.title,
          period: season.period,
          desc: season.desc,
          imageUrl: season.image ? urlFor(season.image).width(800).quality(80).url() : "",
        }))
      : FALLBACK_SEASONS;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[85vh] md:h-[calc(100vh-5rem)] w-full overflow-hidden">
        <HeroCarousel slides={slides} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20 md:bg-black/20" />
        <div className="absolute inset-0 flex flex-col items-start justify-end px-margin-mobile pb-16 md:items-center md:justify-center md:px-margin-desktop md:pb-0 md:text-center">
          <h1 className="font-serif text-4xl md:text-6xl text-white mb-4 md:mb-6 max-w-md md:max-w-3xl">
            {heroTitle}
          </h1>
          <p className="text-white/90 text-base md:text-lg mb-8 md:mb-10 max-w-xs md:max-w-2xl">
            {heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="bg-primary text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-secondary transition-colors">
              {heroPrimaryButtonLabel}
            </button>
            <button className="border border-white text-white px-8 py-4 uppercase tracking-widest text-sm backdrop-blur-sm hover:bg-white hover:text-primary transition-colors">
              {heroSecondaryButtonLabel}
            </button>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      {data?.philosophyBody && (
        <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-margin-mobile py-20 md:grid-cols-12 md:gap-16 md:px-margin-desktop md:py-32">
          <div className="md:col-span-5">
            <h2 className="mb-5 text-balance font-serif text-3xl leading-tight text-primary md:mb-6 md:text-4xl">
              {data.philosophyTitle}
            </h2>
            <p className="whitespace-pre-line text-pretty leading-relaxed text-on-surface-variant">
              {data.philosophyBody}
            </p>
            <dl className="mt-8 divide-y divide-outline-variant border-y border-outline-variant">
              {(data.philosophyPoints ?? []).map((point) => (
                <div key={point.title} className="py-5">
                  <dt className="mb-1 font-serif text-xl text-primary">{point.title}</dt>
                  <dd className="text-pretty leading-relaxed text-on-surface-variant">
                    {point.body}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href="/about"
              className="mt-8 inline-block border-b border-secondary pb-1 text-sm text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              Tìm hiểu về Lá Dao
            </Link>
          </div>
          {data.philosophyImage?.asset && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:col-span-7">
              <Image
                src={urlFor(data.philosophyImage).width(1600).fit("max").quality(80).url()}
                alt="Lá Dao nhìn từ trên cao, mái phủ dây leo giữa cây xanh bản Tả Van"
                fill
                sizes="(min-width: 768px) 58vw, 133vw"
                className="object-cover"
              />
            </div>
          )}
        </section>
      )}

      {/* Services bento */}
      <section className="bg-surface-container-low px-margin-mobile py-20 md:py-32 md:px-margin-desktop">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-primary">
              {servicesSectionTitle}
            </h2>
            <div className="mx-auto mt-6 h-1 w-24 bg-secondary" />
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-gutter md:h-[720px]">
            <Link
              href="/restaurant"
              className="group relative col-span-2 overflow-hidden rounded aspect-video md:aspect-auto md:col-span-7 md:h-full"
            >
              <Image
                src={restaurantImageUrl}
                alt={restaurantTitle}
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 p-6 md:p-10 text-white">
                <span className="mb-2 block text-xs uppercase tracking-widest text-secondary-container">
                  {restaurantEyebrow}
                </span>
                <h3 className="font-serif text-xl md:text-2xl mb-2 md:mb-4">{restaurantTitle}</h3>
                <p className="hidden md:block max-w-md text-white/80 mb-6 text-sm">
                  {restaurantDescription}
                </p>
                <span className="inline-flex items-center gap-2 text-sm uppercase tracking-wider">
                  {restaurantLinkLabel} <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>
            </Link>

            <div className="col-span-2 grid grid-cols-2 gap-4 md:col-span-5 md:grid-cols-1 md:grid-rows-2 md:gap-gutter">
              <Link
                href="/spa"
                className="group relative overflow-hidden rounded aspect-square md:aspect-auto"
              >
                <Image
                  src={spaImageUrl}
                  alt={spaTitle}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/20" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
                  <h3 className="font-serif text-lg md:text-xl mb-1">{spaTitle}</h3>
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.2em]">
                    {spaSubtitle}
                  </p>
                </div>
              </Link>
              <Link
                href="/homestay"
                className="group relative overflow-hidden rounded aspect-square md:aspect-auto"
              >
                <Image
                  src={homestayImageUrl}
                  alt={homestayTitle}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/20" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
                  <h3 className="font-serif text-lg md:text-xl mb-1">{homestayTitle}</h3>
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.2em]">
                    {homestaySubtitle}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal highlights */}
      <section className="px-margin-mobile py-20 md:py-32 md:px-margin-desktop">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <span className="mb-4 block text-xs uppercase tracking-[0.2em] text-secondary">
                {seasonsEyebrow}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-primary">
                {seasonsTitle}
              </h2>
            </div>
            <a href="#" className="text-sm text-on-surface-variant underline underline-offset-8 hover:text-primary transition-colors">
              {seasonsLinkLabel}
            </a>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {seasons.map((season) => (
              <div key={season.title} className="bg-surface-container-low p-6">
                <div className="relative mb-6 aspect-square overflow-hidden rounded">
                  <Image
                    src={season.imageUrl}
                    alt={season.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-all duration-700 hover:grayscale-0"
                  />
                </div>
                <h4 className="font-serif text-xl text-primary mb-2">{season.title}</h4>
                <p className="text-xs uppercase tracking-wider text-secondary mb-2">{season.period}</p>
                <p className="text-sm text-on-surface-variant">{season.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection
        variant="dark"
        quote="Lá Dao là nơi thời gian ngừng lại. Tiếng thác đổ và hương thơm thảo mộc tạo nên một giai điệu thư giãn thuần khiết."
        cite="Harper's Bazaar Wellness Guide"
      />
    </>
  );
}
