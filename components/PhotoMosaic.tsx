import Image from "next/image";

export type MosaicPhoto = {
  src: string;
  alt: string;
};

/**
 * Repeats every four photos: one wide photo, then a tall photo on the left
 * beside two stacked landscape photos.
 */
function getLayout(index: number, total: number) {
  const slot = index % 4;
  const isLast = index === total - 1;
  if (slot === 0 || (slot === 1 && isLast)) {
    return { className: "aspect-[4/3] md:col-span-2 md:aspect-video", sizes: "(min-width: 1280px) 1152px, 133vw" };
  }
  if (slot === 1) {
    return {
      className: "aspect-[4/5] md:row-span-2 md:aspect-auto",
      sizes: "(min-width: 768px) 50vw, 100vw",
    };
  }
  return { className: "aspect-[4/3] md:aspect-video", sizes: "(min-width: 768px) 50vw, 133vw" };
}

export default function PhotoMosaic({ photos }: { photos: MosaicPhoto[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-gutter">
      {photos.map((photo, index) => {
        const { className, sizes } = getLayout(index, photos.length);
        return (
          <li
            key={`${photo.src}-${index}`}
            className={`relative overflow-hidden rounded-lg bg-surface-container ${className}`}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
          </li>
        );
      })}
    </ul>
  );
}
