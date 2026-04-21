import Product1 from "../../assets/Homepage_imgs/products/product1.png";
import Product2 from "../../assets/Homepage_imgs/products/product2.png";
import Product3 from "../../assets/Homepage_imgs/products/product3.png";
import Product4 from "../../assets/Homepage_imgs/products/product4.png";
import Product5 from "../../assets/Homepage_imgs/products/product5.png";
import Product6 from "../../assets/Homepage_imgs/products/product6.png";
import Product7 from "../../assets/Homepage_imgs/products/product7.png";
import Product8 from "../../assets/Homepage_imgs/products/product8.png";
import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Products() {

    const scrollRef = useRef(null);

    // 🔥 Scroll Left
    const scrollLeft = () => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({
            left: -320,
            behavior: "smooth"
        });
    };

    // 🔥 Scroll Right
    const scrollRight = () => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({
            left: 320,
            behavior: "smooth"
        });
    };

    const products = [
        { img: Product1, name: "Bolts" },
        { img: Product2, name: "Nuts / Lock Nuts" },
        { img: Product3, name: "'U' Bolts" },
        { img: Product4, name: "Foundation Bolts / Anchor Bolts" },
        { img: Product5, name: "Punched Machined Washers" },
        { img: Product6, name: "Grating" },
        { img: Product7, name: "Stud Bolts & Double Ended Studs" },
        { img: Product8, name: "Threaded Bars" }
    ];

    return (
        <div className="w-full bg-white py-16">
            <div className="max-w-[1400px] mx-auto px-6 relative">

                {/* 🔥 TITLE */}
                <h1 className="text-center text-3xl font-bold text-[#111] mb-10">
                    Our Products
                </h1>

                {/* 🔥 GRID (2 rows × 4 columns) */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                    {products.map((product, index) => (
                        <div
                            key={index}
                            className="bg-white  rounded-xl p-6 text-center group

shadow-[0_0_20px_rgba(0,0,0,0.15)]
hover:-translate-y-1 
transition-all duration-300 overflow-hidden "
                        >


                            {/* 🔥 IMAGE + GRADIENT BG */}
                            <div className="relative w-full h-40 flex items-center justify-center">

                                {/* 🟠 NORMAL (CIRCLE) */}
                                <div className="
  absolute
   left-1/2 top-[36%]
  -translate-x-1/2
  w-40 h-40
  bg-gradient-to-br from-[#EC9145]/60 to-transparent
  rounded-full
  blur-2xl
  transform scale-90
  group-hover:scale-[2]
  transition-all duration-300 ease-in-out
"></div>
                                {/* 🔥 PNG IMAGE */}
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="
                                        relative z-10 max-h-[130px] object-contain group-hover:scale-105 transition duration-300 "
                                />

                            </div>

                            {/* 🔥 TEXT */}
                            <h3 className="text-center text-[#EC9145]  group-hover:text-black font-extrabold mt-6 text-xl">
                                {product.name}
                            </h3>

                        </div>
                    ))}

                </div>

            </div>
        </div>
    );
}