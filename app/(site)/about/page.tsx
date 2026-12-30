import Image from "next/image";
import Link from "next/link";
import QuoteSection from "@/components/QuoteSection";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import type { Image as SanityImage } from "sanity";

const GIOI_THIEU_QUERY = `*[_type == "gioiThieuPage"][0]{
  heroImage,
  heroTitle,
  heroSubtitle,
  talVanTitle,
  talVanIntro,
  talVanImage,
  beautyBody,
  cultureSectionTitle,
  cultureHmong,
  cultureDao,
  cultureGiay,
  exploreSectionTitle,
  exploreSpots,
  storyTitle,
  storyIntro,
  storyBlocks,
  missionTitle,
  missionBody,
  staffTitle,
  staffMembers,
  reviewsTitle,
  reviews
}`;

type CultureDoc = {
  ethnicName?: string;
  craftName?: string;
  desc?: string;
  image?: SanityImage;
  credit?: string;
  creditUrl?: string;
};

type ExploreSpotDoc = {
  title: string;
  desc?: string;
  image?: SanityImage;
  credit?: string;
  creditUrl?: string;
};

type StoryBlockDoc = {
  label: string;
  body: string;
  image?: SanityImage;
  link?: string;
};

type StaffMemberDoc = {
  name: string;
  role?: string;
  bio?: string;
  image?: SanityImage;
};

type CustomerReviewDoc = {
  quote: string;
  author: string;
  rating?: number;
  googleReviewUrl?: string;
};

type GioiThieuPageData = {
  heroImage?: SanityImage;
  heroTitle?: string;
  heroSubtitle?: string;
  talVanTitle?: string;
  talVanIntro?: string;
  talVanImage?: SanityImage;
  beautyBody?: string;
  cultureSectionTitle?: string;
  cultureHmong?: CultureDoc;
  cultureDao?: CultureDoc;
  cultureGiay?: CultureDoc;
  exploreSectionTitle?: string;
  exploreSpots?: ExploreSpotDoc[];
  storyTitle?: string;
  storyIntro?: string;
  storyBlocks?: StoryBlockDoc[];
  missionTitle?: string;
  missionBody?: string;
  staffTitle?: string;
  staffMembers?: StaffMemberDoc[];
  reviewsTitle?: string;
  reviews?: CustomerReviewDoc[];
};

const imageUrl = (image: SanityImage, width: number) =>
  urlFor(image).width(width).fit("max").quality(80).url();

function PhotoCredit({ credit, url }: { credit?: string; url?: string }) {
  if (!credit) return null;
  const text = `Ảnh minh hoạ: ${credit}`;
  return (
    <p className="mt-3 text-xs text-on-surface-variant">
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className="hover:underline">
          {text}
        </a>
      ) : (
        text
      )}
    </p>
  );
}

export default async function GioiThieuPage() {
  const data = await client.fetch<GioiThieuPageData | null>(GIOI_THIEU_QUERY);

  const cultures = [data?.cultureHmong, data?.cultureDao, data?.cultureGiay].filter(
    (culture): culture is CultureDoc => Boolean(culture?.craftName)
  );
  const exploreSpots = data?.exploreSpots ?? [];
  const storyBlocks = data?.storyBlocks ?? [];

  const missionTitle = data?.missionTitle || "Sứ mệnh và giá trị của Lá Dao";
  const missionBody = data?.missionBody;

  const staffTitle = data?.staffTitle || "Nhân sự người bản địa";
  const staffMembers = data?.staffMembers ?? [];

  const reviewsTitle = data?.reviewsTitle || "Khách hàng nói gì về Lá Dao";
  const reviews = data?.reviews ?? [];

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[70vh] w-full items-end overflow-hidden bg-primary md:h-[85vh]">
        {data?.heroImage?.asset && (
          <Image
            src={imageUrl(data.heroImage, 2400)}
            alt="Mặt tiền Lá Dao với mái phủ dây leo xanh"
            fill
            priority
            // On phones the wide photo is cropped to a tall frame, so it needs extra pixels.
            sizes="(min-width: 768px) 100vw, 230vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-margin-mobile pb-12 text-white md:px-margin-desktop md:pb-20">
          <h1 className="mb-4 font-serif text-3xl leading-tight md:mb-6 md:text-5xl">
            {data?.heroTitle || "Về Lá Dao"}
          </h1>
          {data?.heroSubtitle && (
            <p className="max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
              {data.heroSubtitle}
            </p>
          )}
        </div>
      </section>

      {/* Tả Van */}
      <section className="bg-surface-container-low py-16 md:py-28">
        <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-desktop">
          <div className="mb-10 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-12 md:gap-16">
            <h2 className="text-balance font-serif text-3xl leading-tight text-primary md:col-span-5 md:text-4xl">
              {data?.talVanTitle}
            </h2>
            <div className="space-y-6 whitespace-pre-line text-pretty leading-relaxed text-on-surface-variant md:col-span-7">
              <p>{data?.talVanIntro}</p>
              {data?.beautyBody && <p>{data.beautyBody}</p>}
            </div>
          </div>
          {data?.talVanImage?.asset && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-[2/1]">
              <Image
                src={imageUrl(data.talVanImage, 2400)}
                alt="Thung lũng Mường Hoa và ruộng bậc thang nhìn từ sân Lá Dao"
                fill
                sizes="(min-width: 1280px) 1152px, 133vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Culture */}
      {cultures.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-margin-mobile py-16 md:px-margin-desktop md:py-28">
          <h2 className="mb-10 text-center font-serif text-3xl text-primary md:mb-16 md:text-4xl">
            {data?.cultureSectionTitle}
          </h2>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-gutter">
            {cultures.map((culture) => (
              <div key={culture.craftName}>
                {culture.image?.asset && (
                  <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-lg">
                    <Image
                      src={imageUrl(culture.image, 1200)}
                      alt={culture.craftName ?? ""}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <h3 className="mb-1 font-serif text-2xl text-primary">{culture.craftName}</h3>
                <p className="mb-3 text-sm text-secondary">Người {culture.ethnicName}</p>
                <p className="text-pretty leading-relaxed text-on-surface-variant">{culture.desc}</p>
                <PhotoCredit credit={culture.credit} url={culture.creditUrl} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Explore spots */}
      {exploreSpots.length > 0 && (
        <section className="bg-surface-container-low py-16 md:py-28">
          <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-desktop">
            <h2 className="mb-10 text-center font-serif text-3xl text-primary md:mb-16 md:text-4xl">
              {data?.exploreSectionTitle}
            </h2>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-gutter">
              {exploreSpots.map((spot) => (
                <div key={spot.title}>
                  {spot.image?.asset && (
                    <div className="relative mb-5 aspect-[3/2] overflow-hidden rounded-lg">
                      <Image
                        src={imageUrl(spot.image, 1600)}
                        alt={spot.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h3 className="mb-3 font-serif text-2xl text-primary">{spot.title}</h3>
                  {spot.desc && (
                    <p className="text-pretty leading-relaxed text-on-surface-variant">{spot.desc}</p>
                  )}
                  <PhotoCredit credit={spot.credit} url={spot.creditUrl} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lá Dao story */}
      {storyBlocks.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-margin-mobile py-16 md:px-margin-desktop md:py-28">
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-20">
            <h2 className="mb-5 text-balance font-serif text-3xl leading-tight text-primary md:mb-6 md:text-4xl">
              {data?.storyTitle}
            </h2>
            <p className="text-pretty leading-relaxed text-on-surface-variant">{data?.storyIntro}</p>
          </div>
          <div className="space-y-14 md:space-y-20">
            {storyBlocks.map((block, index) => (
              <div
                key={block.label}
                className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-16"
              >
                {block.image?.asset && (
                  <div
                    className={`relative aspect-[4/3] overflow-hidden rounded-lg md:col-span-7 ${
                      index % 2 === 1 ? "md:order-2" : ""
                    }`}
                  >
                    <Image
                      src={imageUrl(block.image, 1600)}
                      alt={`${block.label} Lá Dao`}
                      fill
                      sizes="(min-width: 768px) 58vw, 133vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="md:col-span-5">
                  <h3 className="mb-4 font-serif text-2xl text-primary md:text-3xl">{block.label}</h3>
                  <p className="whitespace-pre-line text-pretty leading-relaxed text-on-surface-variant">
                    {block.body}
                  </p>
                  {block.link && (
                    <Link
                      href={block.link}
                      className="mt-6 inline-block border-b border-secondary pb-1 text-sm text-secondary transition-colors hover:border-primary hover:text-primary"
                    >
                      Xem trang {block.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Mission — only shown once filled in via Sanity */}
      {missionBody && (
        <QuoteSection variant="dark" quote={missionBody} cite={missionTitle} />
      )}

      {/* Staff — only shown once added via Sanity */}
      {staffMembers.length > 0 && (
        <section className="px-margin-mobile py-16 md:py-28 md:px-margin-desktop">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-12 text-center md:mb-16">
              <h2 className="font-serif text-3xl md:text-4xl text-primary">{staffTitle}</h2>
            </div>
            <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 md:grid-cols-4">
              {staffMembers.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="relative mx-auto mb-4 aspect-square w-32 overflow-hidden rounded-full md:w-40">
                    {member.image ? (
                      <Image
                        src={urlFor(member.image).width(400).quality(80).url()}
                        alt={member.name}
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-surface-container-high" />
                    )}
                  </div>
                  <h4 className="font-serif text-lg text-primary">{member.name}</h4>
                  {member.role && (
                    <p className="mb-2 text-xs uppercase tracking-widest text-secondary">
                      {member.role}
                    </p>
                  )}
                  {member.bio && (
                    <p className="text-sm text-on-surface-variant leading-relaxed">{member.bio}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews — only shown once added via Sanity */}
      {reviews.length > 0 && (
        <section className="bg-surface-container-low px-margin-mobile py-16 md:py-28 md:px-margin-desktop">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-12 text-center md:mb-16">
              <h2 className="font-serif text-3xl md:text-4xl text-primary">{reviewsTitle}</h2>
            </div>
            <ReviewsCarousel reviews={reviews} />
          </div>
        </section>
      )}
    </>
  );
}
