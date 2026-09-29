
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const galleryVideos = [
  {
    title: "Tea festival opener",
    src: "https://res.cloudinary.com/dzdnu1rsc/video/upload/v1790074528/VID-20260919-WA0020_fqxhjf.mp4",
    poster:
      "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261858/DJI_0306.JPG-compressed_dqz8jg.webp",
  },
  {
    title: "Tea festival opener",
    src: "https://res.cloudinary.com/dzdnu1rsc/video/upload/v1790075114/IMG_1345_efcgug.mkv",
    poster:
      "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261598/NBC_75-16_3_-compressed_jzz9lo-compressed_m68otr.webp",
  },
  {
    title: "Tea festival opener",
    src: "https://res.cloudinary.com/dzdnu1rsc/video/upload/v1790075116/IMG_1377_maw9pu.mkv",
    poster:
      "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261858/DJI_0306.JPG-compressed_dqz8jg.webp",
  },
  {
    title: "PradoPower",
    src: "https://res.cloudinary.com/dzdnu1rsc/video/upload/v1790716258/PradoPower1_udcjsm.mp4",
    poster:
      "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790241177/DAY_1_PRADO_POWER_2026_RETREAT_12_gdxf4b-compressed_rfvph1.webp",
  },
  {
    title: "Halhad Foundation",
    src: "https://res.cloudinary.com/dzdnu1rsc/video/upload/v1790378950/HALHAD_Foundation_2_2_ikkykw.mp4",
    poster:
      "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261858/DJI_0306.JPG-compressed_dqz8jg.webp",
  },
  {
    title: "Halhad Foundation Founder's Speech",
    src: "https://res.cloudinary.com/dzdnu1rsc/video/upload/v1790378935/HALHAD_Foundation_Founders_Speech_2_2_2_nahr7d.mp4",
    poster:
      "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790377499/Screenshot_2026-09-26_000438_ir09ok.png",
  },
  {
    title: "SOMEA 2026",
    src: "https://res.cloudinary.com/dzdnu1rsc/video/upload/v1790603962/Sequence_02_2_2_oa3qhv.mp4",
    poster:
      "https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790601920/SOMEA_EVENT_2026_10_-compressed_tx0leo.webp",
  },
  {
    title: "PradoPower",
    src: "https://res.cloudinary.com/dzdnu1rsc/video/upload/v1790716261/PradoPower2_c5qjha.mp4",
    poster:
      "/pradoPower.png",
  }
];

export default function VideoGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const thumbnailStripRef = useRef<HTMLDivElement>(null);
  const activeVideo = galleryVideos[activeIndex];

  useEffect(() => {
    const thumbnailStrip = thumbnailStripRef.current;
    const activeThumbnail = thumbnailStrip?.querySelector<HTMLButtonElement>(
      `[data-video-index="${activeIndex}"]`,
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
      current === 0 ? galleryVideos.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % galleryVideos.length);
  };

  const handleVideoEnded = () => {
    showNext();
  };

  return (
    <section className="mx-auto max-w-5xl h-full" aria-label="Video gallery">
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
        <video
          key={activeVideo.src}
          src={activeVideo.src}
          poster={activeVideo.poster}
          // autoPlay
          muted
          playsInline
          controls
          onEnded={handleVideoEnded}
          preload="metadata"
          className="h-full w-full object-cover"
        >
          Your browser does not support the video tag.
        </video>

        <button
          type="button"
          onClick={showPrevious}
          aria-label="Show previous video"
          className="absolute left-0 top-0 grid h-full w-16 place-items-center text-white transition-colors hover:bg-black/15 focus-visible:bg-black/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:w-20"
        >
          <ChevronLeft aria-hidden="true" className="size-9 stroke-[1.5]" />
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Show next video"
          className="absolute right-0 top-0 grid h-full w-16 place-items-center text-white transition-colors hover:bg-black/15 focus-visible:bg-black/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:w-20"
        >
          <ChevronRight aria-hidden="true" className="size-9 stroke-[1.5]" />
        </button>
      </div>

      <div
        ref={thumbnailStripRef}
        className="mt-5 flex snap-x overflow-x-auto justify-center mx-auto overscroll-x-contain pb-2 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {galleryVideos.map((video, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={`${video.src}-${index}`}
              type="button"
              data-video-index={index}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show video ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative w-30 flex-none snap-start aspect-[4/3] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 sm:w-52 ${
                isActive ? "ring-2 ring-neutral-900 ring-offset-2" : "opacity-55 hover:opacity-90"
              }`}
            >
              <img src={video.poster} alt={video.title} className="h-full w-full object-cover" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
