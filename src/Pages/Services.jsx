import { Settings, Hammer, Wrench } from "lucide-react";
import ProductsHeroMain from "../components/Hero-2";
export default function Services() {
    const services = [
        {
            title: "Turnkey Project Expertise",
            desc: "End-to-end project execution with precision planning and delivery.",
            icon: <Settings size={32} />,
        },
        {
            title: "Inhouse Design Facility",
            desc: "Advanced design capabilities for customized engineering solutions.",
            icon: <Hammer size={32} />,
        },
        {
            title: "High Tensile Fasteners",
            desc: "Manufacturing durable fasteners for critical infrastructure.",
            icon: <Wrench size={32} />,
        },
        {
            title: "Pipe & Structural Supports",
            desc: "Robust structural solutions for industrial applications.",
            icon: <Settings size={32} />,
        },
        {
            title: "Industrial Fabrication",
            desc: "Precision fabrication using modern machinery and expertise.",
            icon: <Hammer size={32} />,
        },
        {
            title: "Heat Treatment & Testing",
            desc: "Ensuring strength and durability through advanced processes.",
            icon: <Wrench size={32} />,
        },
    ];

    return (<>
        <ProductsHeroMain />
        <section className="py-28 px-6 md:px-20 bg-gray-50">

            {/* 🔥 HEADER */}
            <div className="max-w-3xl mx-auto text-center mb-16">
                <p className="text-[#EC9145] font-semibold mb-2">
                    Our Services
                </p>

                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Engineering Excellence For Every Industry
                </h2>

                <p className="text-gray-600">
                    We provide high-quality industrial solutions with a focus on precision,
                    durability, and innovation across multiple sectors.
                </p>
            </div>

            {/* 🔥 GRID */}
            <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {services.map((service, index) => (
                    <div
                        key={index}
                        className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#EC9145]"
                    >

                        {/* ICON */}
                        <div className="mb-5 text-[#EC9145] group-hover:scale-110 transition">
                            {service.icon}
                        </div>

                        {/* TITLE */}
                        <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#EC9145] transition">
                            {service.title}
                        </h3>

                        {/* DESCRIPTION */}
                        <p className="text-gray-600 text-sm leading-relaxed">
                            {service.desc}
                        </p>

                        {/* LINE EFFECT */}
                        <div className="w-10 h-[2px] bg-[#EC9145] mt-5 group-hover:w-16 transition-all"></div>

                    </div>
                ))}

            </div>

        </section>
    </>
    );
}