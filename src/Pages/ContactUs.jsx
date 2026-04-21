import { Mail, Phone, MapPin } from "lucide-react";
import ProductsHeroMain from "../components/Hero-2";
export default function ContactUs() {
    return (
        <>
            <ProductsHeroMain />
            <section className="bg-gray-50 py-16 px-6 md:px-20">

                {/* 🔥 TOP CONTACT CARDS */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">

                    {/* EMAIL */}
                    <div className="bg-white rounded-2xl shadow-md p-6 flex items-start gap-4 hover:shadow-xl transition duration-300">
                        <div className="bg-[#EC9145]/10 p-3 rounded-xl">
                            <Mail className="text-[#EC9145]" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Email Address</h3>
                            <p className="text-gray-500 text-sm">Send mail anytime</p>
                            <p className="text-gray-700 mt-2 text-sm">linkfasteners@gmail.com</p>
                            <p className="text-gray-700 text-sm">chetanraju@gmail.com</p>
                        </div>
                    </div>

                    {/* PHONE */}
                    <div className="bg-white rounded-2xl shadow-md p-6 flex items-start gap-4 hover:shadow-xl transition duration-300">
                        <div className="bg-[#EC9145]/10 p-3 rounded-xl">
                            <Phone className="text-[#EC9145]" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Phone Number</h3>
                            <p className="text-gray-500 text-sm">Call us anytime</p>
                            <p className="text-gray-700 mt-2 text-sm">+91 9959383920</p>
                            <p className="text-gray-700 text-sm">+91 9440068908</p>
                        </div>
                    </div>

                    {/* ADDRESS */}
                    <div className="bg-white rounded-2xl shadow-md p-6 flex items-start gap-4 hover:shadow-xl transition duration-300">
                        <div className="bg-[#EC9145]/10 p-3 rounded-xl">
                            <MapPin className="text-[#EC9145]" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Office Address</h3>
                            <p className="text-gray-500 text-sm">Visit anytime</p>
                            <p className="text-gray-700 mt-2 text-sm">
                                Plot No. 105, D-Block, Auto Nagar
                            </p>
                            <p className="text-gray-700 text-sm">
                                Visakhapatnam, Andhra Pradesh
                            </p>
                        </div>
                    </div>

                </div>

                {/* 🔥 CONTACT FORM */}
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-5xl mx-auto">

                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Let’s Get In Touch
                        </h2>
                        <p className="text-gray-500 text-sm mt-2">
                            Your email address will not be published. Required fields are marked *
                        </p>
                    </div>

                    <form className="space-y-6">

                        {/* NAME + EMAIL */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <input
                                type="text"
                                placeholder="Your Name *"
                                className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EC9145]"
                            />
                            <input
                                type="email"
                                placeholder="Your Email *"
                                className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EC9145]"
                            />
                        </div>

                        {/* SUBJECT */}
                        <input
                            type="text"
                            placeholder="Subject *"
                            className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EC9145]"
                        />

                        {/* MESSAGE */}
                        <textarea
                            rows="5"
                            placeholder="Write Message *"
                            className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EC9145]"
                        ></textarea>

                        {/* BUTTON */}
                        <button
                            type="submit"
                            className="bg-gradient-to-r from-[#EC9145] to-orange-500 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:scale-105 transition duration-300"
                        >
                            Send Your Message
                        </button>

                    </form>
                </div>

                {/* 🔥 MAP SECTION */}
                <div className="mt-16 rounded-2xl overflow-hidden shadow-lg">
                    <iframe
                        title="map"
                        src="https://www.google.com/maps?q=Visakhapatnam&output=embed"
                        className="w-full h-[400px] border-0"
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>
                </div>

            </section>
        </>
    );
}