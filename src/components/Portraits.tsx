import CountUp from "../components/CountUp";


const portraitImages = [
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101887/VIB_4400_mmucta.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101888/MRS-FOLUKE-OLAJIDE-PORTRAIT-4-35b74d58-1000_oksspw.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101901/MISS-GLORY-PORTAIT-1_qyttvm.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101902/MISS-ADUN-PORTRAIT-3_atx24f.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780611743/BIBI_5-Portrait_bxhmhs.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101906/VIB_4383_ha8r0c.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780442590/BOVI-NO-STRINGS-ATTACHED-EVENT-_8_a0csvu.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778806997/DSC_7140_wdubag.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835968/MR-ONIFADE-PORTRAIT-3a-6ef9cb71-2500_bymwbr.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780611743/BIBI_5-Portrait-9_wmqs3v.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780611175/ABUBAKRE_ABDULQUDUS_PORTRAITS_5.jpg_compressed_tlaozw.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835969/VIB_0816_z6luxl.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780610494/VIB_2311_x6o7nj.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780610494/DSC_7906-1_r94khs.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780611174/DSC_7113.jpg_compressed_wwnxd3.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780611175/DSC_6532a.jpg_compressed_m8lhim.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780611180/ABUBAKRE_ABDULQUDUS_PORTRAITS_2.jpg_compressed_mujnko.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780610494/DSC_8530a-30a41397-2500_otyp3p.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780610494/G-_-D-PORTRAIT-8_vnk4r3.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778881161/PP_2026_RETREAT_DAY_2_25_zcjsvd.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835970/VIB_1140_wbw3dk.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835968/hh4-cc8c4b99-2500_kvf16j.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778806996/ANABELLE-OKWONG-PORTRAIT-2_xt14n5.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835968/hh_1_a6xjgu.jpg",

    
    
];

export default function Portraits() {
    return(
        <section className="max-w-7xl mx-auto text-blue-700">
                    <div className="flex flex-col /md:flex-row gap-section-gap items-center">

                        <div className="w-full p-5 md:p-20 md:w-1/2">
                                <span className="header-subtitle">Personal <span className="font-family-hola">&</span> Professional</span>
                                <h2 className="text-header-lg">Portraits</h2>
                                <p className="font-mono/ text-accent-dark text-xl mb-5">
                                    From professional and corporate headshots to personal and creative portraits, we create timeless images that reflect confidence, personality, identity, and professionalism.
                                </p>
                                <div className="grid grid-cols-2 gap-stack-md">
                                    <div className="border-l-2 border-accent-gold pl-stack-md p-5 ">
                                        <h4 className="font-mono text-3xl"><CountUp value="500+" duration={4000} /></h4>
                                        <p className="text-accent-gold uppercase tracking-widest">Faces Captured</p>
                                    </div>
                                    <div className="border-l-2  border-accent-gold p-5">
                                        <h4 className="font-mono text-3xl"><CountUp value="100%" duration={4000} /></h4>
                                        <p className="text-accent-gold uppercase tracking-widest">Authentic Stories</p>
                                    </div>
                                </div>
                            </div>

                        <div className="layout-container">
                            {portraitImages.map((src, index) => (
                                <div key={index} className="md:col-span-2 group cursor-pointer">
                                    {/* <div className="aspect-video overflow-hidden mb-stack-sm"> */}
                                        <img src={src} alt={`Portrait ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                     </div>
                                // </div>
                            ))}
                        </div>
                    </div>
                </section>
    )
}