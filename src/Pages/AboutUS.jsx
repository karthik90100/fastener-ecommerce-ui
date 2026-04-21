import Img from "../assets/Homepage_imgs/aboutus/5.jpg";
import Img2 from "../assets/Homepage_imgs/aboutus/row1-1.jpeg";
import Img3 from "../assets/Homepage_imgs/aboutus/row1-2.jpeg";
import ProductsHeroMain from "../components/Hero-2";

export default function AboutUs() {
  return (
    <>
      <ProductsHeroMain />
      <section className="relative px-6 md:px-20 py-28 bg-gradient-to-b from-white to-gray-100 overflow-hidden">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* 🔥 LEFT SIDE (MODERN IMAGE STACK) */}
          <div className="relative flex justify-center">

            {/* MAIN IMAGE */}
            <img
              src={Img}
              className="w-[85%] h-[450px] object-cover rounded-3xl shadow-2xl z-10"
            />

            {/* FLOATING IMAGE 1 */}
            <img
              src={Img2}
              className="absolute top-0 -left-5 w-40 h-40 object-cover rounded-2xl shadow-xl border-4 border-white"
            />

            {/* FLOATING IMAGE 2 */}
            <img
              src={Img3}
              className="absolute bottom-0 -right-5 w-44 h-44 object-cover rounded-2xl shadow-xl border-4 border-white"
            />

            {/* ORANGE DECOR SHAPE */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#EC9145]/20 rounded-full blur-2xl"></div>

          </div>

          {/* 🔥 RIGHT SIDE (CARD CONTENT) */}
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">

            <p className="text-[#EC9145] font-semibold mb-3 tracking-wide">
              About Us
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Building Strong Foundations Since 1988
            </h2>

            <p className="text-gray-600 mb-5 leading-relaxed">
              LFF – Link Fasteners & Fabricators is a trusted industry leader with
              over three decades of excellence in manufacturing high tensile fasteners,
              precision fabrication, and electroplating.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              We specialize in delivering durable, corrosion-resistant solutions for
              infrastructure, ports, and renewable energy sectors across India.
            </p>

            {/* STATS (NEW 🔥) */}
            <div className="flex gap-8 mb-8">
              <div>
                <h3 className="text-2xl font-bold text-[#EC9145]">30+</h3>
                <p className="text-sm text-gray-500">Years Experience</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#EC9145]">500+</h3>
                <p className="text-sm text-gray-500">Projects</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#EC9145]">100%</h3>
                <p className="text-sm text-gray-500">Quality Focus</p>
              </div>
            </div>

            {/* CTA */}
            <button className="bg-[#EC9145] text-white px-7 py-3 rounded-xl font-semibold hover:bg-orange-600 transition shadow-md">
              Learn More
            </button>

          </div>

        </div>
      </section>
    </>
  );
}