
const eventImages = [
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778880922/BOVI-NO-STRINGS-ATTACHED-EVENT-_57_xxu9fp.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778880921/BOVI-NO-STRINGS-ATTACHED-EVENT-_103_gnkiym.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790575/VIB_4625_vhazst.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799449/DAY_1_PRADO_POWER_2026_RETREAT_4_xzv55n.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834109/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-36_wktopl.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834091/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-10_dvzava.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834098/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-15_kxoomm.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834102/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-172_rpj6le.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834106/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-2_kfejtp.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834109/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-36_wktopl.jpg",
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
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441740/VIB_4440_zni4sh.jpg"

];

const eventThumbnails = [
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790606/ATUNLESE_EDWARD_PORTFOLIO_01_s1wzh6.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790612/ATUNLESE_EDWARD_PORTFOLIO_14_wcl8aw.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441751/PAGE_13_j5kgxf.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441745/1_LEVENE_ENERGY_iTESTIFY_EVENT_13_hd3isb.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441736/PAGE_1_wzjzf2.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441735/ATUNLESE_EDWARD_PORTFOLIO_12_xrsum3.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441734/1_LEVENE_ENERGY_iTESTIFY_EVENT_3_rzeshn.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441735/1_LEVENE_ENERGY_iTESTIFY_EVENT_9_sogvmi.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441728/1_LEVENE_ENERGY_iTESTIFY_EVENT_8_zgazuk.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441729/OUR_PORTFILIO_26_judfu3.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441731/PAGE_8_fo6p8o.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441732/1_LEVENE_ENERGY_iTESTIFY_EVENT_2_vsmaga.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780441734/1_BOVI_EVENT5_vhdsl9.jpg"
    
    
];

export default function Events() {
    return(
        <section className="max-w-7xl mx-auto text-blue-700">
                    <div className="max-w-container-max p-5 mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-stack-md mb-stack-lg">
                            <div className="max-w-2xl mb-3">
                                    <h2 className="font-serif text-header-lg">Events</h2>
                                    <p className="font-mono/ text-accent-dark text-xl">
                                        We capture corporate events, birthdays, celebrations, conferences, launches, and special gatherings with clean, professional, and story-driven visuals.
                                    </p>
                                </div>
                        </div>
                        <div className="layout-container">
                            {eventImages.map((src, index) => (
                                <div key={index} className="md:col-span-2 group cursor-pointer">
                                    {/* <div className="aspect-video overflow-hidden mb-stack-sm"> */}
                                    <img src={src} alt={`Event ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                // </div>
                            ))}
                        </div>
                        <div>
                            {eventThumbnails.map((src, index) => (
                                <div key={index} className="md:col-span-2 p-3 group cursor-pointer">
                                    {/* <div className="aspect-video overflow-hidden mb-stack-sm"> */}
                                    <img src={src} alt={`Event ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                // </div>
                            ))}
                        </div>
                    </div>
                </section>
    )
}