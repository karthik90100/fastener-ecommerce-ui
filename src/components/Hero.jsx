import bg1 from "../assets/Homepage_imgs/aboutus/01.jpg";
import bg2 from "../assets/Homepage_imgs/aboutus/02.jpg";
import bg3 from "../assets/Homepage_imgs/aboutus/03.jpg";
import bg4 from "../assets/Homepage_imgs/aboutus/5.jpg";
import bg5 from "../assets/Homepage_imgs/aboutus/why_bg.jpg";
import { Layers, Wrench, MessageCircle } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

export default function Hero() {
    const slides = [bg5, bg1, bg2, bg3, bg4];
    const heroCards = [
        {
            title: "30+ Years Experience",
            desc: "Trusted industrial manufacturing expertise since 1988",
        },
        {
            title: "ISO Certified",
            desc: "ISO 9001:2015 quality management system",
        },
        {
            title: "Trusted by Industry",
            desc: "Adani, L&T, Tata Projects & more",
        },
    ];

    return (
        <section className="relative overflow-visible min-h-[90vh] bg-black">
            <Swiper
                modules={[Autoplay, EffectFade]}
                autoplay={{
                    delay: 6000,
                    disableOnInteraction: false,
                }}
                loop={true}
                speed={2000}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                className="relative z-[999] h-[90vh]"
            >
                {slides.map((bg, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative h-full flex items-center overflow-visible">

                            {/* Background Image */}
                            <img
                                src={bg}
                                alt="Industrial background"
                                className="absolute inset-0 w-full h-full object-cover zoom-img"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/75"></div>

                            {/* Content */}
                            <div className="relative z-10 h-full flex items-start pt-32 justify-center w-full">
                                <div className="text-white max-w-full mx-auto text-center px-4 mt-20">

                                    <p className="inline-block bg-white/10 backdrop-blur-md  text-orange-400 px-4 py-1 rounded-full text-md font-bold tracking-widest uppercase mb-10 ">
                                        LFF GROUP
                                    </p>

                                    <h1 className="text-7xl md:text-8xl font-semibold mb-10  ">
                                        The Link To Quality
                                    </h1>

                                    <p className="text-gray-300 text-lg md:text-xl mt-6 mb-10 leading-relaxed max-w-2xl mx-auto">
                                        30+ years manufacturing Foundation Bolts, cold and hot forged high tensile fasteners and fabrications tailored for critical, high-stress applications.
                                    </p>

                                    {/* Buttons */}
                                    <div className="flex flex-wrap justify-center gap-4 ">
                                        <button className="bg-[#EC9145] px-8 py-3.5 font-semibold rounded-md hover:bg-orange-600 transition-all duration-300 hover:scale-105 shadow-lg">
                                            Discover More
                                        </button>

                                        <button className="border border-white px-8 py-3.5 font-semibold rounded-md hover:bg-white hover:text-black transition-all duration-300 hover:scale-105">
                                            View Products
                                        </button>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* ✅ CARDS (OUTSIDE SWIPER) */}
            <div className="absolute bottom-[-80px] w-full px-6 z-[1000]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row shadow-lg rounded-lg overflow-hidden">

                    {/* Card 1 */}
                    <div className="flex items-start gap-4 p-8 bg-white flex-1">
                        <div className="border border-[#EC9145] rounded-full p-3">
                            <Layers className="text-[#EC9145] w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900">
                                What We Do
                            </h3>
                            <p className="text-gray-600 text-sm mt-2">
                                Manufacturing fasteners, fabrication, and surface treatment solutions.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="flex items-start gap-4 p-8 bg-white flex-1 gap-* ">
                        <div className="border border-[#EC9145] rounded-full p-3">
                            <Wrench className="text-[#EC9145] w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900">
                                Products & Solutions
                            </h3>
                            <p className="text-gray-600 text-sm mt-2">
                                High tensile fasteners, fabricated structures, and industrial components.
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="flex items-start gap-4 p-8 bg-[#EC9145] text-white flex-1 border-t md:border-t-0 md:border-l ">
                        <div className="border border-white rounded-full p-3">
                            <MessageCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">
                                Why Choose Us
                            </h3>
                            <p className="text-sm mt-2 text-red-100">
                                30+ years experience with trusted industrial clients and quality assurance.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

        </section>
    );
}