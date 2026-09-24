
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const galleryLinks = [
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262406/ABUBAKRE_ABDULQUDUS_PORTRAITS_2.jpg_compressed_mujnko-compressed_uv2afx.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262439/MRS-FOLUKE-OLAJIDE-PORTRAIT-4-35b74d58-1000_oksspw-compressed_xp097n.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262437/MR-ONIFADE-PORTRAIT-3a-6ef9cb71-2500_bymwbr-compressed_qjf6bz.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262440/NNPC_IT_LEADERSHIP_RETREAT_2026_HEADSHOT_4_-compressed_njxvsc.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262444/NNPC_IT_LEADERSHIP_RETREAT_2026_HEADSHOT_7_-compressed_kquppx.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262460/VIB_1151_pbekla-compressed_yt4ede.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262458/VIB_1140_wbw3dk-compressed_doov8s.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262456/VIB_1133_qu5lvw-compressed_b92shp.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262454/VIB_0816_z6luxl-compressed_af8h4c.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262453/NNPC_IT_LEADERSHIP_RETREAT_2026_HEADSHOT_14_-compressed_vumy48.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262450/NNPC_IT_LEADERSHIP_RETREAT_2026_HEADSHOT_12_-compressed_gtm0u9.webp"
];



export default function ImageGallery2() {
  const [activeIndex, setActiveIndex] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);
  const lastSlideIndex = galleryLinks.length - 3;

  useEffect(() => {
    const autoScroll = window.setInterval(() => {
      setActiveIndex((current) => current === lastSlideIndex ? 0 : current + 1);
    }, 3000);

    return () => window.clearInterval(autoScroll);
  }, [activeIndex]);

  useEffect(() => {
    const gallery = galleryRef.current;

    if (!gallery) {
      return;
    }

    gallery.scrollTo({
      left: activeIndex * (gallery.clientWidth / 3),
      behavior: "smooth",
    });
  }, [activeIndex]);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? lastSlideIndex : current - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((current) => current === lastSlideIndex ? 0 : current + 1);
  };

  return (
    <section className="mx-auto h-full md:py-10" aria-label="Image gallery">
      <div className="relative overflow-hidden bg-neutral-100">
        <div
          ref={galleryRef}
          className="flex overflow-hidden scroll-smooth"
          aria-live="polite"
        >
          {galleryLinks.map((link, index) => (
            <img
              key={`${link}-${index}`}
              src={link}
              alt={`Gallery image ${index + 1}`}
              className="aspect-[4/3]/ h-full min-w-[33.333333%] object-cover"
            />
          ))}
        </div>

        <button
          type="button"
          onClick={showPrevious}
          aria-label="Show previous image"
          className="absolute left-0 top-0 grid h-full w-16 place-items-center text-white transition-colors hover:bg-black/15 focus-visible:bg-black/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:w-20"
        >
          <ChevronLeft aria-hidden="true" className="size-9 stroke-[1.5]" />
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Show next image"
          className="absolute right-0 top-0 grid h-full w-16 place-items-center text-white transition-colors hover:bg-black/15 focus-visible:bg-black/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:w-20"
        >
          <ChevronRight aria-hidden="true" className="size-9 stroke-[1.5]" />
        </button>
      </div>
    </section>
  );
}
