import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import LogoWhite from "../assets/Homepage_imgs/navbar/logo_white.png";
import LogoRed from "../assets/Homepage_imgs/navbar/logo.png";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    // Sticky effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinkBase =
        "relative inline-block px-4 py-2 text-lg font-semibold tracking-wide transition";

    const navLinkStyle = ({ isActive }) =>
        isActive
            ? `${navLinkBase} ${scrolled ? "text-orange-500" : "text-orange-400"}
               after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:w-12 after:h-[2px] after:bg-orange-500`
            : `${navLinkBase} ${scrolled
                ? "text-gray-700 hover:text-orange-500"
                : "text-white hover:text-orange-400"
            }
               after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:w-0 hover:after:w-6 after:h-[2px] after:bg-orange-500 after:transition-all`;

    return (
        <header
            className={`w-full fixed top-0 z-[10000] transition-all duration-300 ${scrolled ? "bg-white shadow-md" : "bg-transparent"
                }`}
        >
            <div className="w-full mx-auto px-12 flex items-center justify-between h-24">

                {/* Logo */}
                <NavLink to="/" className="flex items-center">
                    <img
                        src={scrolled ? LogoRed : LogoWhite}
                        alt="LFF Group Logo"
                        className={`object-contain transition-all duration-300 
                        hover:scale-105 
                        hover:drop-shadow-[0_0_10px_rgba(236,145,69,0.5)]
                        ${scrolled ? "h-16" : "h-20"}`}
                    />
                </NavLink>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-10">
                    <NavLink to="/" className={navLinkStyle}>Home</NavLink>
                    <NavLink to="/about" className={navLinkStyle}>About Us</NavLink>
                    <NavLink to="/services" className={navLinkStyle}>Services</NavLink>
                    <NavLink to="/products" className={navLinkStyle}>Products</NavLink>
                </nav>

                {/* Desktop CTA */}
                <div className="hidden md:block">
                    <button
                        onClick={() => navigate("/contactus")}
                        className="bg-[#EC9145] text-white px-7 py-3 text-lg font-semibold rounded-xl hover:bg-orange-600 transition"
                    >
                        Contact Us
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            <div className="h-[1px] bg-gray-300"></div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white shadow-lg border-t">
                    <nav className="flex flex-col">
                        <NavLink to="/" className={navLinkStyle} onClick={() => setMenuOpen(false)}>Home</NavLink>
                        <NavLink to="/about" className={navLinkStyle} onClick={() => setMenuOpen(false)}>About Us</NavLink>
                        <NavLink to="/services" className={navLinkStyle} onClick={() => setMenuOpen(false)}>Services</NavLink>
                        <NavLink to="/products" className={navLinkStyle} onClick={() => setMenuOpen(false)}>Products</NavLink>
                    </nav>

                    {/* Mobile CTA */}
                    <div className="p-4">
                        <button
                            onClick={() => {
                                setMenuOpen(false);
                                navigate("/contactus");
                            }}
                            className="w-full bg-[#EC9145] text-white py-3 rounded-md font-semibold"
                        >
                            Contact Us
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}