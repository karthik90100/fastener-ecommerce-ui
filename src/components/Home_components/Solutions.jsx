import { useState } from "react";
import { Plus } from "lucide-react";
import img from "../../assets/Homepage_imgs/aboutus/about_img_4.jpg";

export default function Solutions() {
    const [active, setActive] = useState(null);

    const items = [
        "Turnkey Project Expertise",
        "Inhouse Design Facility",
        "High Tensile Fasteners & Foundation Bolts",
        "Pipe & Structural Supports",
        "Industrial Fabrication",
        "Metallurgical Testing & Heat Treatment",
        "Electroplating Services",
    ];

    const toggle = (index) => {
        setActive(active === index ? null : index);
    };

    return (
        <section className="relative py-28 px-6">

            {/* BACKGROUND IMAGE */}
            <div className="absolute inset-0">
                <img
                    src={img}
                    alt="Industry"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60"></div>
            </div>

            {/* CONTENT */}
            <div className="relative max-w-6xl mx-auto text-white flex flex-col items-center text-center">

                <p className="text-[#EC9145] font-semibold mb-2">
                    What We Do
                </p>

                <h2 className="text-7xl md:text-5xl font-bold mb-10">
                    Our Solutions For Your Industry
                </h2>

                {/* ACCORDION */}
                <div className="space-y-4 max-w-4xl w-full">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl  hover:border-b-orange-400 overflow-hidden border-2 hover:rounded-b-none"
                        >
                            <div
                                onClick={() => toggle(index)}
                                className="flex justify-between items-center p-5 cursor-pointer"
                            >
                                <h3 className="flex-1 text-center font-semibold text-black">
                                    {item}
                                </h3>


                                <Plus
                                    className={`transition-transform text-black ${active === index ? "rotate-45 !text-[#EC9145]" : ""
                                        }`}
                                />
                            </div>

                            {active === index && (
                                <div className="px-5 pb-5 text-sm text-black">
                                    Detailed explanation about {item}.
                                </div>
                            )}
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}