import Image from "next/image";
import Link from "next/link";
import PhotoMosaic, { type MosaicPhoto } from "@/components/PhotoMosaic";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import type { Image as SanityImage } from "sanity";

const HOMESTAY_QUERY = `{
  "page": *[_type == "homestayPage"][0]{
    heroImage, heroTitle, heroSubtitle,
    roomTitle, roomBody, roomPrice, roomPhotos,
    amenitiesTitle, amenities, amenityPhotos,
    outdoorTitle, outdoorBody, outdoorPhotos
  },
  "contact": *[_type == "gioiThieuPage"][0]{ "phone": phoneNumbers[0], googleMapsUrl },
  "services": *[_type == "homePage"][0]{
    "restaurantImage": serviceRestaurant.image,
    "spaImage": serviceSpa.image
  }
}`;

type PhotoDoc = {
  alt?: string;
  image?: SanityImage;
};

type HomestayPageData = {
  heroImage?: SanityImage;
  heroTitle?: string;
  heroSubtitle?: string;
  roomTitle?: string;
  roomBody?: string;
  roomPrice?: string;
  roomPhotos?: PhotoDoc[];
  amenitiesTitle?: string;
  amenities?: string[];
  amenityPhotos?: PhotoDoc[];
  outdoorTitle?: string;
  outdoorBody?: string;
  outdoorPhotos?: PhotoDoc[];
};

type HomestayQueryResult = {
  page: HomestayPageData | null;
  contact: { phone?: string; googleMapsUrl?: string } | null;
  services: { restaurantImage?: SanityImage; spaImage?: SanityImage } | null;
};

const FALLBACK_PHONE = "0946.541.541";

const imageUrl = (image: SanityImage, width: number) =>
  urlFor(image).width(width).fit("max").quality(80).url();

const toPhotos = (photos: PhotoDoc[] | undefined, width: number) =>
  (photos ?? []).flatMap<MosaicPhoto>(({ alt, image }) =>
    image?.asset ? [{ src: imageUrl(image, width), alt: alt || "Homestay Lá Dao" }] : []
  );

export default async function HomestayPage() {
  const { page, contact, services } = await client.fetch<HomestayQueryResult>(HOMESTAY_QUERY);

  const roomPhotos = toPhotos(page?.roomPhotos, 2400);
  const amenityPhotos = toPhotos(page?.amenityPhotos, 1200).slice(0, 2);
  const outdoorPhotos = toPhotos(page?.outdoorPhotos, 2400);
  const amenities = page?.amenities ?? [];
  const phone = contact?.phone || FALLBACK_PHONE;
  const nearby = [
    { title: "Nhà hàng", action: "Xem thực đơn", href: "/restaurant", image: services?.restaurantImage },
    { title: "Spa", action: "Xem liệu trình", href: "/spa", image: services?.spaImage },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[70vh] w-full items-end overflow-hidden bg-primary md:h-[85vh]">
        {page?.heroImage?.asset && (
          <Image
            src={imageUrl(page.heroImage, 2400)}
            alt="Dãy phòng Lá Dao phủ dây leo xanh giữa vườn cây"
            fill
            priority
            // On phones the wide photo is cropped to a tall frame, so it needs extra pixels.
            sizes="(min-width: 768px) 100vw, 230vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-margin-mobile pb-12 text-white md:px-margin-desktop md:pb-20">
          <h1 className="mb-4 max-w-2xl text-balance font-serif text-3xl leading-tight md:mb-6 md:text-5xl">
            {page?.heroTitle || "Homestay Lá Dao"}
          </h1>
          {page?.heroSubtitle && (
            <p className="mb-8 max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
              {page.heroSubtitle}
            </p>
          )}
          <a
            href="#phong"
            className="inline-block bg-primary px-6 py-3 text-sm tracking-wide text-surface transition-colors hover:bg-secondary md:px-8 md:py-4"
          >
            Xem phòng
          </a>
        </div>
      </section>

      {/* Rooms */}
      {roomPhotos.length > 0 && (
        <section
          id="phong"
          className="mx-auto max-w-[1280px] scroll-mt-16 px-margin-mobile py-16 md:px-margin-desktop md:py-28"
        >
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-16">
            <h2 className="mb-5 text-balance font-serif text-3xl leading-tight text-primary md:mb-6 md:text-4xl">
              {page?.roomTitle}
            </h2>
            <p className="whitespace-pre-line text-pretty leading-relaxed text-on-surface-variant">
              {page?.roomBody}
            </p>
            {page?.roomPrice && <p className="mt-5 text-secondary">{page.roomPrice}</p>}
          </div>
          <PhotoMosaic photos={roomPhotos} />
        </section>
      )}

      {/* Amenities */}
      {amenities.length > 0 && (
        <section className="bg-surface-container-low py-16 md:py-28">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-margin-mobile md:grid-cols-12 md:gap-16 md:px-margin-desktop">
            <div className="md:col-span-5">
              <h2 className="mb-6 font-serif text-3xl leading-tight text-primary md:text-4xl">
                {page?.amenitiesTitle}
              </h2>
              <ul className="divide-y divide-outline-variant border-y border-outline-variant">
                {amenities.map((amenity) => (
                  <li key={amenity} className="py-3 text-on-surface">
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
            {amenityPhotos.length > 0 && (
              <div className="grid grid-cols-2 gap-3 md:col-span-7 md:gap-gutter">
                {amenityPhotos.map((photo) => (
                  <div key={photo.src} className="relative aspect-[3/4] overflow-hidden rounded-lg">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Balcony and garden */}
      {outdoorPhotos.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-margin-mobile py-16 md:px-margin-desktop md:py-28">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-16">
            <h2 className="mb-5 text-balance font-serif text-3xl leading-tight text-primary md:mb-6 md:text-4xl">
              {page?.outdoorTitle}
            </h2>
            <p className="whitespace-pre-line text-pretty leading-relaxed text-on-surface-variant">
              {page?.outdoorBody}
            </p>
          </div>
          <PhotoMosaic photos={outdoorPhotos} />
        </section>
      )}

      {/* Restaurant and spa */}
      <section className="bg-surface-container-low py-16 md:py-28">
        <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-desktop">
          <h2 className="mb-10 text-center font-serif text-3xl text-primary md:mb-16 md:text-4xl">
            Ăn ngon và thư giãn ngay tại Lá Dao
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-gutter">
            {nearby.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-lg bg-primary"
              >
                {service.image?.asset && (
                  <Image
                    src={imageUrl(service.image, 1400)}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="relative p-6 text-white md:p-10">
                  <h3 className="mb-2 font-serif text-2xl md:text-3xl">{service.title}</h3>
                  <span className="border-b border-white/70 pb-1 text-sm">{service.action}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="bg-primary px-margin-mobile py-20 text-center md:py-28">
        <h2 className="mb-4 font-serif text-3xl text-surface md:text-4xl">Đặt phòng tại Lá Dao</h2>
        <p className="mx-auto mb-10 max-w-xl leading-relaxed text-white/80">
          Gọi cho Lá Dao để hỏi phòng trống và giá theo ngày bạn muốn ở.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={`tel:${phone.replace(/[.\s]/g, "")}`}
            className="bg-secondary px-8 py-4 text-sm tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Gọi đặt phòng: {phone}
          </a>
          {contact?.googleMapsUrl && (
            <a
              href={contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/40 px-8 py-4 text-sm tracking-wide text-white transition-colors hover:bg-white/10"
            >
              Xem đường đi
            </a>
          )}
        </div>
      </section>
    </>
  );
}
