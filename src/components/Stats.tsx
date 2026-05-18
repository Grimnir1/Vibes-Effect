import CountUp from "./CountUp";

const stats = [
    { n: "10+", label: "Weddings Documented" },
    { n: "04", label: "Years Behind the Lens" },
    { n: "20+", label: "Brands & Campaigns" },
    // { n: "12", label: "Countries Travelled" },
];

export default function Stats() {
    return (
        <section className="border-t text-white bg-blue-700 border-paper/10">
            <div className="max-w-7xl mx-auto px-0 md:px-10 py-0 md:py-28">
                <div className="w-full grid grid-cols-1 md:grid-cols-3  border/ gap-px bg-paper/10">
                    {stats.map((s) => (
                        <div key={s.label} className="bg-canvas text-center p-8 md:p-10">
                            <div className="font-serif text-4xl md:text-6xl tracking-tight text-paper">
                                <CountUp value={(s.n)} duration={2000} />
                            </div>
                            <div className="mt-4 text-[10px] uppercase tracking-[0.25em] text-paper/55">
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}