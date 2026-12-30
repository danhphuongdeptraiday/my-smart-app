"use client";

import { useState } from "react";
import RestaurantImageGallery, { type RestaurantGalleryImage } from "./RestaurantImageGallery";

export type MenuGallery = {
  title: string;
  images: RestaurantGalleryImage[];
};

export default function MenuGalleryTabs({ galleries }: { galleries: MenuGallery[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const available = galleries.filter((gallery) => gallery.images.length > 0);
  const active = available[activeIndex] ?? available[0];
  if (!active) return null;

  return (
    <div>
      {available.length > 1 && (
        <div className="mb-6 flex justify-center">
          <div
            role="group"
            aria-label="Chọn menu"
            className="flex w-full max-w-md rounded-full border border-outline-variant bg-surface p-1"
          >
            {available.map((gallery, index) => {
              const isActive = gallery === active;
              return (
                <button
                  key={gallery.title}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`flex-1 whitespace-nowrap rounded-full px-4 py-3 text-sm transition-colors md:text-base ${
                    isActive
                      ? "bg-primary text-on-primary"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {gallery.title}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {/* The key starts each menu from its first page. */}
      <RestaurantImageGallery key={active.title} title={active.title} images={active.images} />
    </div>
  );
}
