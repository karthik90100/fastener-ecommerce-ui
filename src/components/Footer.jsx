import { Link } from "react-router-dom";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import footerBg from "../assets/Homepage_imgs/footer/footer-bg.jpg"; // 🔥 your bolts image

export default function Footer() {
    return (
        <footer className="relative text-white pt-16 pb-8 overflow-hidden">

            {/* 🔥 Background Image */}
            <img
                src={footerBg}
                alt="footer background"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* 🔥 Overlay */}
            <div className="absolute inset-0 bg-black/80"></div>

            {/* 🔥 Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-10">

                {/* Company Info */}
                <div>
                    <h2 className="text-2xl font-bold text-[#F28C28]">
                        LFF Group
                    </h2>

                    <p className="mt-4 text-gray-300 leading-relaxed">
                        Empowering India’s industrial growth since 1988 with
                        high tensile fasteners, fabrication solutions,
                        and advanced electroplating services.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

                    <ul className="space-y-2 text-gray-300">
                        <li><Link to="/" className="hover:text-[#F28C28]">Home</Link></li>
                        <li><Link to="/about" className="hover:text-[#F28C28]">About</Link></li>
                        <li><Link to="/products" className="hover:text-[#F28C28]">Products</Link></li>
                        <li><Link to="/contact" className="hover:text-[#F28C28]">Contact</Link></li>
                    </ul>
                </div>

                {/* Products */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Our Products</h3>

                    <ul className="space-y-2 text-gray-300">
                        <li>High Tensile Fasteners</li>
                        <li>Foundation Bolts</li>
                        <li>Anchor Bolts</li>
                        <li>Pipe Supports</li>
                        <li>Industrial Fabrication</li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Contact Info</h3>

                    <p className="text-gray-300">Link Fasteners & Fabricators</p>

                    <p className="text-gray-300 mt-2">
                        Plot No. 105, D–Block, Autonagar
                    </p>

                    <p className="text-gray-300 mt-2">
                        Visakhapatnam, Andhra Pradesh
                    </p>

                    <p className="text-gray-300 mt-2">
                        Phone: +91 9959383920
                    </p>

                    <p className="text-gray-300 mt-2">
                        Phone: 9440608908
                    </p>

                    <p className="text-gray-300 mt-2">
                        Email: linkfasteners@gmail.com
                    </p>

                    <p className="text-gray-300 mt-2">
                        Email: chetanraju@gmail.com
                    </p>

                    {/* Social icons */}
                    <div className="flex gap-4 mt-4 text-xl">
                        <FaFacebook className="hover:text-[#F28C28] cursor-pointer" />
                        <FaLinkedin className="hover:text-[#F28C28] cursor-pointer" />
                        <FaTwitter className="hover:text-[#F28C28] cursor-pointer" />
                    </div>
                </div>

            </div>

            {/* Bottom Footer */}
            <div className="relative z-10 border-t border-white/20 mt-10 pt-6 text-center text-gray-400">
                © {new Date().getFullYear()} LFF Group. All Rights Reserved.
            </div>

        </footer>
    );
}