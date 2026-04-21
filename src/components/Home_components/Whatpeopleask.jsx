export default function TestimonialsSection() {
    return (
        <section className="bg-gradient-to-br from-[#f5e3cd] to-[#e6d2b8] py-20 px-6 md:px-16 relative overflow-hidden">

            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                {/* 🔥 LEFT CONTENT */}
                <div>
                    <p className="text-[#EC9145] font-semibold mb-4">
                        What People Ask
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                        What Our Clients <br />
                        Say About Our Services
                    </h2>
                </div>

                {/* 🔥 RIGHT TESTIMONIALS */}
                <div className="grid sm:grid-cols-2 gap-6">

                    {/* CARD 1 */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border-b-4 border-[#EC9145]">

                        <h3 className="font-semibold text-gray-800 pb-2">
                            Adani Ports & SEZ
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                            LFF has been a reliable partner for our port infrastructure projects.
                            Their foundation bolts and fabricated structures consistently meet
                            the highest standards.
                        </p>

                    </div>

                    {/* CARD 2 */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border-b-4 border-[#EC9145]">
                       <h3 className="font-semibold text-gray-800 pb-2">
                            Larsen & Toubro (L&T)
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                            We appreciate LFF's commitment to precision and timely delivery.
                            Their technical expertise and ability to customize fasteners for
                            critical applications is outstanding.
                        </p>


                    </div>

                </div>

            </div>
        </section>
    );
}