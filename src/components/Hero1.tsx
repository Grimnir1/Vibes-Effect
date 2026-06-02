"use client";

import { useState, useEffect } from "react";
import Typewriter from "../assets/Typewriter";
// import { Orbitron } from "next/font/google";

// const orbitron = Orbitron({ 
//   subsets: ["latin"], 
//   weight: ["700", "900"],
//   display: "swap",
// });

const slides = [
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790472/WISEST_COUPLE_PORTRAITS_17_wlpmoq.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778081241/tea2_arvxno.webp",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790507/VIB_3002_shyfyj.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779103444/VIB_7741_srlxj1.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834091/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-10_dvzava.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790474/VIB_7408_qyarep.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799433/DAY_1_PRADO_POWER_2026_RETREAT_12_gdxf4b.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779103443/WISEST1_smcww1.jpg"

];

export default function Hero() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative w-full h-[calc(100vh-80px)] md:h-screen overflow-hidden bg-black">
            {/* Slides */}
            {slides.map((src, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                >
                    {/* Using standard img since these are placeholder URLs. Use next/image in production */}
                    <img
                        src={src}
                        alt={`Slide ${index + 1}`}
                        className="w-full h-full object-cover"
                    />
                </div>
            ))}

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30 z-20"></div>

            {/* Hero Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none">

                <h1
                    className={`text-white text-center text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-tight px-4 tracking-wide`}
                >
                    <Typewriter text={"Vibes Effect Media"} />
                </h1>

                <p className="text-white text-center text-lg sm:text-xl md:text-2xl lg:text-3xl font-light leading-relaxed px-4">
                    <Typewriter delay={2000} text={"We Don’t Just Capture Moments."} />
                </p>


                <p className="text-white text-center text-lg sm:text-xl md:text-2xl lg:text-3xl font-light leading-relaxed px-4">
                    <Typewriter delay={4000} text={"We Preserve Stories That Matter."} />
                </p>

            </div>

            {/* Dots */}
            {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/50 px-5 py-2.5 rounded-full z-30">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className="w-3 h-3 rounded-full transition-all duration-300 hover:scale-110"
                        style={{ backgroundColor: index === current ? "#DF9931" : "#DF993166" }}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div> */}
        </section>
    );
} 