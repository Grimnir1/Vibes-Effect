
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const galleryLinks = [
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239468/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-248_qngv5o-compressed_i8r0z5.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239464/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-180_zlmra1-compressed_ivqjik.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239462/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-172_rpj6le-compressed_tqvk3z.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239462/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-172_rpj6le-compressed_tqvk3z.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239461/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-171_h7qyvf-compressed_vfycpk.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441748/VIB_6166_jyznvz.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441745/BOVI-NO-STRINGS-ATTACHED-EVENT-_28_ilqodi.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441745/VIB_6246_iih0ga.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441746/BOVI-NO-STRINGS-ATTACHED-EVENT-_77_zq3rlu.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441748/VIB_6394_xrfmfp.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441746/VIB_6323_krxeri.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441745/BOVI-NO-STRINGS-ATTACHED-EVENT-_34_a9kgyr.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441749/VIB_6389_luxhdl.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441747/VIB_6384_mpoual.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441740/VIB_4679_y1itry.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441740/VIB_4812_nfh5ev.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441740/VIB_4812_nfh5ev.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441738/BOVI-NO-STRINGS-ATTACHED-EVENT-_86_xgf6zs.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441737/BOVI-NO-STRINGS-ATTACHED-EVENT-_56_mrmga5.jpg",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441740/VIB_4440_zni4sh.jpg",
];



export default function ImageGallery() {
  const [activeIndex, setActiveIndex] = useState(1);
  const thumbnailStripRef = useRef<HTMLDivElement>(null);
  const activeImage = galleryLinks[activeIndex];

  useEffect(() => {
    const autoScroll = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % galleryLinks.length);
    }, 3000);

    return () => window.clearInterval(autoScroll);
  }, [activeIndex]);

  useEffect(() => {
    const thumbnailStrip = thumbnailStripRef.current;
    const activeThumbnail = thumbnailStrip?.querySelector<HTMLButtonElement>(
      `[data-image-index="${activeIndex}"]`,
    );

    if (!thumbnailStrip || !activeThumbnail) {
      return;
    }

    const centeredScrollPosition =
      activeThumbnail.offsetLeft -
      (thumbnailStrip.clientWidth - activeThumbnail.offsetWidth) / 2;
    const maxScrollPosition = thumbnailStrip.scrollWidth - thumbnailStrip.clientWidth;

    thumbnailStrip.scrollTo({
      left: Math.max(0, Math.min(centeredScrollPosition, maxScrollPosition)),
      behavior: "smooth",
    });
  }, [activeIndex]);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? galleryLinks.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % galleryLinks.length);
  };

  return (
    <section className="mx-auto h-full" aria-label="Image gallery">
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
        <img
          key={activeImage}
          src={activeImage}
          alt={`Gallery image ${activeIndex + 1}`}
          className="h-full w-full object-cover"
        />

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

      <div
        ref={thumbnailStripRef}
        className="mt-5 flex justify-center snap-x overflow-x-auto overscroll-x-contain pb-2 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {galleryLinks.map((link, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={`${link}-${index}`}
              type="button"
              data-image-index={index}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative w-10  flex-none snap-start aspect-[4/3] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 sm:w-24 ${
                isActive ? "ring-2 ring-neutral-900 ring-offset-2" : "opacity-55 hover:opacity-90"
              }`}
            >
              <img src={link} alt={`Gallery thumbnail ${index + 1}`} className="h-full w-full object-cover" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
