import ImgOne from "../../assets/Homepage_imgs/icons/1.png";
import Imgtwo from "../../assets/Homepage_imgs/icons/1-2.png";
import Imgthree from "../../assets/Homepage_imgs/icons/1-3.png";
import Imgfour from "../../assets/Homepage_imgs/icons/2-1.png";
import Imgfive from "../../assets/Homepage_imgs/icons/2-2.png";
import Imgsix from "../../assets/Homepage_imgs/icons/2-3.png";
import BackgroundImg from "../../assets/Homepage_imgs/aboutus/why_choose_background.png";
export default function WhyChoose() {
    const features = [
        {
            title: "Heritage of Excellence",
            content:
                "30+ years manufacturing foundation bolts and high tensile fasteners for critical applications.",
            icon: ImgOne,
        },
        {
            title: "End-to-End Quality Control",
            content:
                "In-house metallurgical and mechanical testing ensures top-tier product quality.",
            icon: Imgtwo,
        },
        {
            title: "Diverse Product Range",
            content:
                "Customized bolts, nuts, washers, and supports compliant with global standards.",
            icon: Imgthree,
        },
        {
            title: "Advanced Infrastructure",
            content:
                "Modern forging machines and ISO-certified systems ensure precision manufacturing.",
            icon: Imgfour,
        },
        {
            title: "Trusted by Industry Leaders",
            content:
                "Collaborations with Adani, Tata Projects, L&T, Vedanta, and more.",
            icon: Imgfive,
        },
        {
            title: "Fabrication Expertise",
            content:
                "Precision fabrication of industrial structures and solar mounting systems.",
            icon: Imgsix,
        },
    ];
    return (
        <section className="relative bg-[#222334] text-white py-24 px-6 overflow-hidden">
            {/* 🔥 BACKGROUND QUESTION MARK */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-15">
                <img src={BackgroundImg} alt="" />
            </div>
            {/* <svg
                className="absolute top-1/2 left-1/2 w-[140%] h-[140%] opacity-20 blur-[1px] -translate-x-1/2 -translate-y-1/2"
                viewBox="0 0 1000 800"
            >
                <g
                    stroke="rgba(255, 200, 150, 0.25)"
                    fill="none"
                    strokeWidth="2"
                // style={{
                //     animation: "spin 120s linear infinite",
                //     transformOrigin: "center"
                // }}
                >
                    {/* Outer layers */}
            {/* <path d="M100,400 C250,100 750,100 900,400 C750,700 250,700 100,400 Z" />
                    <path d="M150,400 C280,150 720,150 850,400 C720,650 280,650 150,400 Z" />
                    <path d="M200,400 C320,200 680,200 800,400 C680,600 320,600 200,400 Z" />
                    <path d="M250,400 C350,240 650,240 750,400 C650,560 350,560 250,400 Z" />

                    {/* Mid layers */}
            {/* <path d="M300,400 C380,280 620,280 700,400 C620,520 380,520 300,400 Z" />
                    <path d="M340,400 C400,310 600,310 660,400 C600,490 400,490 340,400 Z" />
                    <path d="M380,400 C430,330 570,330 620,400 C570,470 430,470 380,400 Z" />

                    {/* Inner */}
            {/* <path d="M420,400 C460,350 540,350 580,400 C540,450 460,450 420,400 Z" />
                    <path d="M450,400 C480,370 520,370 550,400 C520,430 480,430 450,400 Z" />
                </g>
            </svg>  * */}

            {/* 🔥 CONTENT WRAPPER (IMPORTANT FIX) */}
            <div className="relative z-10">

                <h1 className="text-center font-extrabold text-2xl text-white mb-12">
                    WHY TO CHOOSE US
                </h1>

                <div className="max-w-7xl mx-auto grid sm:grid-cols-2 gap-8">

                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="text-white p-6 rounded-2xl group transition duration-300"
                        >
                            <div className="flex items-start gap-4">

                                <img
                                    src={item.icon}
                                    alt={item.title}
                                    className="w-12 h-12 object-contain filter brightness-0 invert transition-all duration-500 group-hover:brightness-100 group-hover:invert-0 group-hover:scale-x-[-1]"
                                />

                                <div>
                                    <h2 className="text-2xl font-semibold mb-1 transition-colors duration-300 group-hover:text-[#EC9145]">
                                        {item.title}
                                    </h2>

                                    <p className="text-white text-lg leading-relaxed">
                                        {item.content}
                                    </p>
                                </div>

                            </div>
                        </div>
                    ))}

                </div>

            </div>



        </section>
    );
}