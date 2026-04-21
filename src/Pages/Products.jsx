import Product1 from "../assets/Homepage_imgs/products/product1.jpg";
import Product2 from "../assets/Homepage_imgs/products/product2.jpg";
import Product3 from "../assets/Homepage_imgs/products/product3.jpg";
import Product4 from "../assets/Homepage_imgs/products/product4.jpg";
import Product5 from "../assets/Homepage_imgs/products/product5.jpg";
import Product6 from "../assets/Homepage_imgs/products/product6.jpg";
import Product7 from "../assets/Homepage_imgs/products/product7.jpg";
import Product8 from "../assets/Homepage_imgs/products/product8.jpg";
import ProductsHeroMain from "../components/Hero-2";

export default function Productss() {

    const products = [
        { img: Product1, name: "Bolts", description: "Hexagon/ Square/ CSK/'T'/ Allen..." },
        { img: Product2, name: "Nuts / Lock Nuts", description: "6 mm to 42mm..." },
        { img: Product3, name: "'U' Bolts", description: "Any size..." },
        { img: Product4, name: "Foundation Bolts", description: "Custom sizes..." },
        { img: Product5, name: "Washers", description: "1 mm to 16 mm..." },
        { img: Product6, name: "Grating", description: "MS, SS..." },
        { img: Product7, name: "Stud Bolts", description: "ASTM A193..." },
        { img: Product8, name: "Threaded Bars", description: "Dia upto 100 mm..." }
    ];

    return (
        <>
            {/* 🔥 HERO SECTION */}
            <ProductsHeroMain />
            <div className="w-full bg-white py-16">
                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-4xl font-bold text-center mb-12">
                        Our Products
                    </h1>

                    {/* 🔥 GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                        {products.map((item, index) => (

                            <div
                                key={index}
                                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 border-b-8 hover:border-[#EE954B]"
                            >

                                {/* HEADER */}
                                <div className="p-5 flex gap-3">
                                    <div className="text-[#EC9145] text-3xl">⚙️</div>

                                    <div>
                                        <h2 className="text-lg font-bold text-gray-800">
                                            {item.name}
                                        </h2>
                                        <p className="text-sm text-gray-500">
                                            Industrial Solutions
                                        </p>
                                    </div>
                                </div>

                                {/* IMAGE */}
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full h-56 object-cover"
                                />

                                {/* CONTENT */}
                                <div className="p-5">

                                    <p className="text-gray-600 text-sm">
                                        {item.description}
                                    </p>

                                    <button className="mt-5 bg-[#EC9145] text-white px-5 py-2 text-sm font-semibold hover:bg-orange-600 transition">
                                        LEARN MORE
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>
                </div>
            </div>
        </>
    );
}