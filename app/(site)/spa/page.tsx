import Image from "next/image";
import { ChevronDownIcon } from "@/components/icons";
import QuoteSection from "@/components/QuoteSection";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import type { Image as SanityImage } from "sanity";

const SPA_QUERY = `{
  "page": *[_type == "spaPage"][0]{
    heroImage, heroTitle, heroSubtitle,
    herbalImage, herbalTitle, herbalBody, herbalIngredients, herbalBenefits,
    teamImage, teamTitle, teamBody,
    services[]{ _key, title, duration, price, desc, suitableFor, note, image },
    priceList[]{ _key, category, items[]{ _key, name, desc, duration, price } },
    quoteText, quoteCite
  },
  "phone": *[_type == "gioiThieuPage"][0].phoneNumbers[0]
}`;

type SpaServiceDoc = {
  _key: string;
  title: string;
  duration?: string;
  price?: string;
  desc?: string;
  suitableFor?: string;
  note?: string;
  image?: SanityImage;
};

type PriceListDoc = {
  _key: string;
  category: string;
  items?: {
    _key: string;
    name: string;
    desc?: string;
    duration?: string;
    price?: string;
  }[];
};

type SpaPageData = {
  heroImage?: SanityImage;
  heroTitle?: string;
  heroSubtitle?: string;
  herbalImage?: SanityImage;
  herbalTitle?: string;
  herbalBody?: string;
  herbalIngredients?: string[];
  herbalBenefits?: string;
  teamImage?: SanityImage;
  teamTitle?: string;
  teamBody?: string;
  services?: SpaServiceDoc[];
  priceList?: PriceListDoc[];
  quoteText?: string;
  quoteCite?: string;
};

const FALLBACK_PHONE = "0946.541.541";

const imageUrl = (image: SanityImage, width: number) =>
  urlFor(image).width(width).fit("max").quality(80).url();

export default async function SpaPage() {
  const { page, phone } = await client.fetch<{
    page: SpaPageData | null;
    phone: string | null;
  }>(SPA_QUERY);

  const heroTitle = page?.heroTitle || "Sức sống từ thiên nhiên";
  const services = page?.services ?? [];
  const priceList = page?.priceList ?? [];
  const bookingPhone = phone || FALLBACK_PHONE;

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[70vh] w-full items-center justify-center overflow-hidden bg-primary md:h-[85vh]">
        {page?.heroImage?.asset && (
          <Image
            src={imageUrl(page.heroImage, 2000)}
            alt="Bồn tắm lá thuốc bằng gỗ tại Lá Dao Spa"
            fill
            priority
            // On phones the wide photo is cropped to a tall frame, so it needs extra pixels.
            sizes="(min-width: 768px) 100vw, 270vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 px-margin-mobile text-center text-white">
          <h1 className="mb-4 font-serif text-4xl text-surface md:text-6xl">{heroTitle}</h1>
          {page?.heroSubtitle && (
            <p className="mx-auto max-w-2xl text-sm leading-relaxed opacity-90 md:text-lg">
              {page.heroSubtitle}
            </p>
          )}
          <a
            href="#menu-spa"
            className="mt-8 inline-block border border-surface px-6 py-3 text-sm tracking-wide text-surface transition-colors hover:bg-surface/10 md:px-8 md:py-4"
          >
            Xem menu Spa
          </a>
        </div>
      </section>

      {/* Herbal bath tradition */}
      {page?.herbalBody && (
        <section className="mx-auto max-w-[1280px] px-margin-mobile py-16 md:px-margin-desktop md:py-28">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="mb-6 font-serif text-3xl leading-tight text-primary md:mb-8 md:text-4xl">
                {page.herbalTitle}
              </h2>
              <p className="whitespace-pre-line leading-relaxed text-on-surface-variant">
                {page.herbalBody}
              </p>
              {page.herbalIngredients && page.herbalIngredients.length > 0 && (
                <>
                  <h3 className="mb-3 mt-8 font-serif text-xl text-primary">
                    Các thảo dược chính trong bài thuốc
                  </h3>
                  <ul className="divide-y divide-outline-variant border-y border-outline-variant">
                    {page.herbalIngredients.map((ingredient) => (
                      <li key={ingredient} className="py-3 text-on-surface">
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {page.herbalBenefits && (
                <p className="mt-8 whitespace-pre-line leading-relaxed text-on-surface-variant">
                  {page.herbalBenefits}
                </p>
              )}
            </div>
            {page.herbalImage?.asset && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-[4/5]">
                <Image
                  src={imageUrl(page.herbalImage, 1600)}
                  alt="Phòng trị liệu nhìn ra vườn cây tại Lá Dao Spa"
                  fill
                  sizes="(min-width: 768px) 90vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Signature treatments */}
      {services.length > 0 && (
        <section className="bg-surface-container-low py-16 md:py-28">
          <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-desktop">
            <h2 className="mb-12 text-center font-serif text-3xl text-primary md:mb-20 md:text-4xl">
              Liệu trình nổi bật
            </h2>
            <div className="space-y-16 md:space-y-24">
              {services.map((service, index) => (
                <article
                  key={service._key}
                  className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-16"
                >
                  {service.image?.asset && (
                    <div
                      className={`relative aspect-[4/3] overflow-hidden rounded-lg ${
                        index % 2 === 1 ? "md:order-2" : ""
                      }`}
                    >
                      <Image
                        src={imageUrl(service.image, 1400)}
                        alt={service.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="font-serif text-2xl leading-tight text-primary md:text-3xl">
                      {service.title}
                    </h3>
                    {(service.duration || service.price) && (
                      <p className="mt-2 text-sm text-secondary">
                        {[service.duration, service.price].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    <p className="mt-5 whitespace-pre-line leading-relaxed text-on-surface-variant">
                      {service.desc}
                    </p>
                    {(service.suitableFor || service.note) && (
                      <dl className="mt-6 space-y-4 border-t border-outline-variant pt-6 text-sm leading-relaxed">
                        {service.suitableFor && (
                          <div>
                            <dt className="font-bold text-primary">Đối tượng phù hợp</dt>
                            <dd className="mt-1 text-on-surface-variant">{service.suitableFor}</dd>
                          </div>
                        )}
                        {service.note && (
                          <div>
                            <dt className="font-bold text-primary">Lưu ý</dt>
                            <dd className="mt-1 text-on-surface-variant">{service.note}</dd>
                          </div>
                        )}
                      </dl>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Team */}
      {page?.teamBody && (
        <section className="mx-auto max-w-[1280px] px-margin-mobile py-16 md:px-margin-desktop md:py-28">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16">
            {page.teamImage?.asset && (
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg md:col-span-7">
                <Image
                  src={imageUrl(page.teamImage, 1600)}
                  alt="Phòng massage tại Lá Dao Spa"
                  fill
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="md:col-span-5">
              <h2 className="mb-6 font-serif text-3xl leading-tight text-primary md:text-4xl">
                {page.teamTitle}
              </h2>
              <p className="whitespace-pre-line leading-relaxed text-on-surface-variant">
                {page.teamBody}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Spa menu */}
      {priceList.length > 0 && (
        <section
          id="menu-spa"
          className="scroll-mt-20 border-t border-outline-variant px-margin-mobile py-16 md:px-margin-desktop md:py-28"
        >
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-10 text-center font-serif text-3xl text-primary md:mb-14 md:text-4xl">
              Menu Spa
            </h2>
            {priceList.map((category, index) => (
              <details
                key={category._key}
                open={index === 0}
                className="group border-b border-outline-variant"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-serif text-xl text-primary md:text-2xl">
                    {category.category}
                  </h3>
                  <ChevronDownIcon className="h-5 w-5 shrink-0 text-secondary transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <ul className="space-y-7 pb-8 pt-2">
                  {(category.items ?? []).map((item) => (
                    <li key={item._key}>
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <h4 className="font-bold text-on-surface">{item.name}</h4>
                        <p className="shrink-0 text-sm text-secondary">
                          {[item.duration, item.price].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                      {item.desc && (
                        <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-on-surface-variant">
                          {item.desc}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <div className="mt-12 text-center md:mt-16">
              <a
                href={`tel:${bookingPhone.replace(/[.\s]/g, "")}`}
                className="inline-block bg-primary px-10 py-4 text-sm tracking-wide text-white transition-colors hover:bg-secondary"
              >
                Gọi đặt lịch: {bookingPhone}
              </a>
            </div>
          </div>
        </section>
      )}

      <QuoteSection
        quote={
          page?.quoteText ||
          "Trong sự tĩnh lặng của núi rừng, chúng ta tìm thấy liều thuốc cho tâm hồn."
        }
        cite={page?.quoteCite}
      />
    </>
  );
}
