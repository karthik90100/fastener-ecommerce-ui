import Img from "../../assets/Homepage_imgs/aboutus/5.jpg";
import Img2 from "../../assets/Homepage_imgs/aboutus/row1-1.jpeg";
import Img3 from "../../assets/Homepage_imgs/aboutus/row1-2.jpeg";
import Img4 from "../../assets/Homepage_imgs/aboutus/row1-3.jpeg";
import Img5 from "../../assets/Homepage_imgs/aboutus/row1-4.jpeg";

export default function About() {
  return (
    <section className="px-6 md:px-16 py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* 🔥 LEFT SIDE (IMAGE COLLAGE) */}
        <div className="relative">

          {/* MAIN IMAGE */}
          <img
            src={Img}
            className="w-full h-[420px] object-cover rounded-3xl shadow-xl"
          />

          {/* SMALL IMAGES */}
          <img
            src={Img2}
            className="absolute -bottom-10 left-0 w-32 h-32 object-cover rounded-xl shadow-lg border-4 border-white"
          />

          <img
            src={Img3}
            className="absolute -top-10 right-10 w-28 h-28 object-cover rounded-xl shadow-lg border-4 border-white"
          />

          <img
            src={Img4}
            className="absolute bottom-10 -right-10 w-24 h-24 object-cover rounded-xl shadow-lg border-4 border-white"
          />

          <img
            src={Img5}
            className="absolute top-1/2 -left-10 w-24 h-24 object-cover rounded-xl shadow-lg border-4 border-white"
          />
        </div>

        {/* 🔥 RIGHT SIDE (TEXT) */}
        <div>

          <p className="text-[#EC9145] font-semibold mb-2">
            About Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Empowering India’s Industrial Growth Since 1988
          </h2>

          <p className="text-gray-600 mb-5 leading-relaxed">
            Welcome to LFF – Link Fasteners & Fabricators, an industry leader with
            over 30 years of expertise in manufacturing high tensile fasteners,
            precision fabrication, and electroplating.
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            We deliver structurally superior, durable, and corrosion-resistant
            products for infrastructure, ports, and renewable energy sectors.
          </p>

          {/* CTA BUTTON */}
          <button className="bg-[#EC9145] text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-600 transition">
            Learn More
          </button>

        </div>

      </div>

    </section>
  );
}