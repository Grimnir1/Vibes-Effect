
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const galleryLinks = [
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790240528/VIB_6401_q3sglf-compressed_wditpm.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239464/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-180_zlmra1-compressed_ivqjik.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790601923/SOMEA_EVENT_2026_37_-compressed_xguebr.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261629/NBC_75-40-compressed_aexzg7-compressed_znx9gv.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261595/NBC_75-4_3_aw7vja-compressed_sev5zg.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261610/NBC_75-25_tat8lm-compressed_yguoee.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261597/NBC_75-13-compressed_ssymb7-compressed_wdque8.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239462/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-172_rpj6le-compressed_tqvk3z.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790283625/NBC_75-65-compressed_g8ky3d.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790263328/VIB_4324_b8oywa-compressed_pmwrvb.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261595/NBC_75-4_3_aw7vja-compressed_sev5zg.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790286058/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-26-compressed_rgeh3l.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261616/NBC_75-37_jjw6jj-compressed_bkcreo.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790601920/SOMEA_EVENT_2026_10_-compressed_tx0leo.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790283627/NBC_75-24-compressed_ewd381.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239461/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-171_h7qyvf-compressed_vfycpk.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790283625/DSC_7546-compressed_ei7bzt.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790601922/SOMEA_EVENT_2026_14_-compressed_ydnlek.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790272621/VIB_6394_xrfmfp-compressed_v1ibcf.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790241249/DAY_1_PRADO_POWER_2026_RETREAT_98_ntxymg-compressed_mldqfs.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790272602/VIB_4614_nwyyi5-compressed_vkybko.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790241229/DAY_1_PRADO_POWER_2026_RETREAT_38_a5sr2m-compressed_wof13b.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239439/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-10_dvzava-compressed_tqkllw.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790283626/NBC_75-11-compressed_w1zczk.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790240518/VIB_6171_vsnqh3-compressed_teu7to.webp",
  "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790601923/SOMEA_EVENT_2026_35_-compressed_wqmswr.webp"

  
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
    <section className="mx-auto h-full pb-10" aria-label="Image gallery">
      <div className="relative aspect-[19/10] overflow-hidden bg-neutral-100">
        <img
          key={activeImage}
          src={activeImage}
          alt={`Gallery image ${activeIndex + 1}`}
          className="h-full w-full object-cover object-top/"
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
        className="mt-5 flex justify-start snap-x overflow-x-auto overscroll-x-contain pb-2 scroll-smooth /sm:justify-center [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
              className={`relative w-27  flex-none snap-start aspect-[4/3] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900  ${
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
