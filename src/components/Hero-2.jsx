import heroImg from "../assets/Homepage_imgs/aboutus/why_bg.jpg";

export default function ProductsHeroMain({ title = "Products" }) {
    return (
        <section className="relative h-[300px] md:h-[350px] w-full flex items-center justify-center overflow-hidden">

            {/* 🔥 BACKGROUND IMAGE */}
            <img
                src={heroImg}
                alt="Hero"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* 🔥 DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* 🔥 CONTENT */}
            <div className="relative z-10 text-center text-white">

                {/* PAGE TITLE */}
                <h1 className="text-3xl md:text-5xl font-bold mb-3">
                    {title}
                </h1>

                {/* BREADCRUMB */}
                <p className="text-sm md:text-base text-gray-200">
                    Home <span className="mx-2">›</span> {title}
                </p>

            </div>
        </section>
    );
}