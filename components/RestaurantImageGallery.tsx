"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type MouseEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export type RestaurantGalleryImage = {
  src: string;
  alt: string;
  label: string;
  /** width / height, used to fit the whole page on screen */
  aspectRatio?: number;
};

const SWIPE_THRESHOLD_PX = 40;
const TAP_TOLERANCE_PX = 8;
const DEFAULT_ASPECT_RATIO = 4 / 3;

const CONTROL_CLASS =
  "absolute z-10 flex h-12 w-12 items-center justify-center rounded-full bg-background/90 leading-none text-primary shadow-lg transition hover:bg-white disabled:opacity-30";

const FRAME_ARROW_CLASS =
  "flex h-11 w-11 items-center justify-center rounded-full border border-primary bg-background text-xl leading-none text-primary transition-colors hover:bg-primary hover:text-surface md:absolute md:top-1/2 md:-translate-y-1/2";
const PHONE_QUERY = "(max-width: 767px)";


export default function RestaurantImageGallery({
  images,
}: {
  images: RestaurantGalleryImage[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLUListElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const wasDragged = useRef(false);
  // Where the guest tapped (0-1 on each axis), so zooming lands on that dish.
  const zoomPoint = useRef({ x: 0.5, y: 0 });
  const [isOpen, setIsOpen] = useState(false);
  // `previous` keeps the outgoing photo mounted while its page is still turning.
  const [{ active, previous }, setPosition] = useState({ active: 0, previous: 0 });
  const [isZoomed, setIsZoomed] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);
  const lastIndex = images.length - 1;

  const goTo = useCallback(
    (getIndex: (current: number) => number) => {
      setIsZoomed(false);
      setPosition((position) => {
        const next = Math.min(Math.max(getIndex(position.active), 0), lastIndex);
        return next === position.active
          ? position
          : { active: next, previous: position.active };
      });
    },
    [lastIndex]
  );
  const showPrevious = useCallback(() => goTo((index) => index - 1), [goTo]);
  const showNext = useCallback(() => goTo((index) => index + 1), [goTo]);

  // Runs before the zoom effect below, which needs a visible dialog to measure.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && dialog && !dialog.open) dialog.showModal();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, showNext, showPrevious]);

  useLayoutEffect(() => {
    const scroller = pagesRef.current?.children[active]?.firstElementChild;
    if (!isOpen || !isZoomed || !scroller) return;
    const { x, y } = zoomPoint.current;
    scroller.scrollTo({
      left: x * scroller.scrollWidth - scroller.clientWidth / 2,
      top: y * scroller.scrollHeight - scroller.clientHeight / 2,
    });
  }, [active, isOpen, isZoomed]);

  if (images.length === 0) return null;

  const aspectRatio = images[0].aspectRatio ?? DEFAULT_ASPECT_RATIO;
  const hasManyImages = images.length > 1;
  const scrollFrameTo = (index: number, behavior: ScrollBehavior = "smooth") => {
    const frame = frameRef.current;
    frame?.scrollTo({ left: index * frame.clientWidth, behavior });
  };
  const openAt = (index: number, event: MouseEvent<HTMLElement>) => {
    // On phones the full page is no bigger than the frame, so go straight to the
    // tapped dish. Keyboard activation (detail 0) has no position to zoom into.
    const box = event.currentTarget.getBoundingClientRect();
    zoomPoint.current =
      event.detail === 0
        ? { x: 0.5, y: 0 }
        : {
            x: (event.clientX - box.left) / box.width,
            y: (event.clientY - box.top) / box.height,
          };
    setPosition({ active: index, previous: index });
    setIsZoomed(window.matchMedia(PHONE_QUERY).matches);
    setIsOpen(true);
  };
  const toggleZoom = (point: { x: number; y: number }) => {
    zoomPoint.current = point;
    setIsZoomed((zoomed) => !zoomed);
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <div className="mt-16 md:mt-20">
        <div className="mb-6 text-center">
          <h3 className="font-serif text-2xl text-primary md:text-3xl">Hình ảnh menu</h3>
          <p className="mt-1 text-sm text-on-surface-variant">
            Lướt ngang để xem, chạm vào món để phóng to
          </p>
        </div>
        <div
          style={{ "--ratio": aspectRatio } as CSSProperties}
          className="relative -mx-margin-mobile md:mx-auto md:w-[min(100%-9rem,100svh*var(--ratio))]"
        >
          <ul
            ref={frameRef}
            onScroll={(event) => {
              const { scrollLeft, clientWidth } = event.currentTarget;
              setFrameIndex(Math.round(scrollLeft / clientWidth));
            }}
            className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:rounded-md md:shadow-lg"
          >
            {images.map((image, index) => (
              <li
                key={`${image.src}-${index}`}
                inert={index !== frameIndex}
                className="w-full shrink-0 snap-center snap-always"
              >
                <button
                  type="button"
                  onClick={(event) => openAt(index, event)}
                  aria-haspopup="dialog"
                  aria-label={`Xem lớn: ${image.label}`}
                  style={{ aspectRatio }}
                  className="relative block w-full cursor-zoom-in"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    draggable={false}
                    sizes="(min-width: 768px) 480px, 100vw"
                    className="object-contain"
                  />
                </button>
              </li>
            ))}
          </ul>
          {hasManyImages && (
            <div className="mt-4 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => scrollFrameTo(frameIndex === 0 ? lastIndex : frameIndex - 1)}
                aria-label="Xem trang trước"
                className={`${FRAME_ARROW_CLASS} md:-left-16`}
              >
                ‹
              </button>
              <p aria-live="polite" className="text-sm text-on-surface-variant">
                {frameIndex + 1} / {images.length}
              </p>
              <button
                type="button"
                onClick={() => scrollFrameTo(frameIndex === lastIndex ? 0 : frameIndex + 1)}
                aria-label="Xem trang sau"
                className={`${FRAME_ARROW_CLASS} md:-right-16`}
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>

      {isOpen && (
        <dialog
          ref={dialogRef}
          aria-label="Hình ảnh món ăn"
          onClose={() => {
            setIsOpen(false);
            // Leave the guest on the page they were just looking at.
            scrollFrameTo(active, "instant");
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent backdrop:bg-black/80 backdrop:backdrop-blur-sm"
        >
          <div
            style={{ "--ratio": aspectRatio } as CSSProperties}
            className={`relative mx-auto flex h-full w-full flex-col justify-center pb-18 md:w-(--page-width) md:pb-0 ${
              isZoomed
                ? "[--page-width:calc(100vw-1rem)] md:[--page-width:min(100vw-9rem,42rem)]"
                : "[--page-width:min(100vw-1rem,(100dvh-5.5rem)*var(--ratio))] md:[--page-width:min(100vw-9rem,(100dvh-1.5rem)*var(--ratio))]"
            }`}
          >
            <div
              ref={pagesRef}
              style={isZoomed ? undefined : { aspectRatio }}
              className={`relative mx-auto w-(--page-width) select-none [perspective:1800px] ${
                isZoomed
                  ? "h-[calc(100%-1rem)] cursor-zoom-out md:h-[calc(100%-1.5rem)]"
                  : "cursor-zoom-in [touch-action:pan-y_pinch-zoom]"
              }`}
              onPointerDown={(event) => {
                swipeStartX.current = event.clientX;
                wasDragged.current = false;
              }}
              onPointerCancel={() => {
                swipeStartX.current = null;
              }}
              onPointerUp={(event) => {
                if (swipeStartX.current === null) return;
                const distance = event.clientX - swipeStartX.current;
                swipeStartX.current = null;
                wasDragged.current = Math.abs(distance) > TAP_TOLERANCE_PX;
                if (isZoomed) return;
                if (distance <= -SWIPE_THRESHOLD_PX) showNext();
                if (distance >= SWIPE_THRESHOLD_PX) showPrevious();
              }}
              onClick={(event) => {
                if (wasDragged.current) return;
                const box = event.currentTarget.getBoundingClientRect();
                toggleZoom({
                  x: (event.clientX - box.left) / box.width,
                  y: (event.clientY - box.top) / box.height,
                });
              }}
            >
              {images.map((image, index) => {
                const isTurned = index < active;
                const isEnlarged = isZoomed && index === active;
                const shouldLoad = Math.abs(index - active) <= 1 || index === previous;
                return (
                  <div
                    key={`${image.src}-${index}`}
                    inert={index !== active}
                    style={{
                      zIndex: images.length - index,
                      transform: isTurned ? "rotateY(-105deg)" : "rotateY(0deg)",
                    }}
                    className="absolute inset-0 origin-left overflow-hidden rounded-r-md bg-surface-container-low shadow-xl transition-transform duration-900 ease-in-out [backface-visibility:hidden] motion-reduce:transition-none"
                  >
                    <div
                      className={`h-full overscroll-contain [scrollbar-width:none] ${
                        isEnlarged ? "overflow-auto" : "overflow-hidden"
                      }`}
                    >
                      {shouldLoad && (
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={0}
                          height={0}
                          loading="eager"
                          draggable={false}
                          sizes="(min-width: 768px) 672px, 200vw"
                          // Reserves the height so zooming can scroll before the photo loads.
                          style={
                            isEnlarged
                              ? { aspectRatio: image.aspectRatio ?? aspectRatio }
                              : undefined
                          }
                          className={
                            isEnlarged
                              ? "h-auto w-[200%] max-w-none md:w-full"
                              : "h-full w-full object-contain"
                          }
                        />
                      )}
                    </div>
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/20 to-transparent" />
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="Đóng"
              className={`${CONTROL_CLASS} bottom-4 right-3 text-3xl md:-right-16 md:bottom-auto md:top-4`}
            >
              ×
            </button>
            <button
              type="button"
              onClick={showPrevious}
              disabled={active === 0}
              aria-label="Trang trước"
              className={`${CONTROL_CLASS} bottom-4 left-3 text-2xl md:-left-16 md:bottom-1/2 md:translate-y-1/2`}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={showNext}
              disabled={active === lastIndex}
              aria-label="Trang sau"
              className={`${CONTROL_CLASS} bottom-4 left-32 text-2xl md:-right-16 md:bottom-1/2 md:left-auto md:translate-y-1/2`}
            >
              ›
            </button>
            <p
              aria-live="polite"
              className="pointer-events-none absolute bottom-6 left-[4.25rem] z-10 w-13 whitespace-nowrap rounded-full bg-primary/85 py-1 text-center text-sm text-surface md:-left-16 md:bottom-auto md:top-6 md:w-12"
            >
              <span className="sr-only">{images[active].label}, trang </span>
              {active + 1}/{images.length}
            </p>
          </div>
        </dialog>
      )}
    </>
  );
}
