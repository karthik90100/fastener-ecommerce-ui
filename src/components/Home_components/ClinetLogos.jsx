import ImgOne from "../../assets/Homepage_imgs/clients/client1.jpg";
import ImgTwo from "../../assets/Homepage_imgs/clients/client2.jpg";
import ImgThree from "../../assets/Homepage_imgs/clients/client3.jpg";
import ImgFour from "../../assets/Homepage_imgs/clients/client4.jpg";
import ImgFive from "../../assets/Homepage_imgs/clients/client5.jpg";
import ImgSix from "../../assets/Homepage_imgs/clients/client6.jpg";
import ImgSeven from "../../assets/Homepage_imgs/clients/client7.jpg";
import ImgEight from "../../assets/Homepage_imgs/clients/client8.jpg";
import ImgNine from "../../assets/Homepage_imgs/clients/client9.jpg";
import ImgTen from "../../assets/Homepage_imgs/clients/client10.jpg";
import ImgEleven from "../../assets/Homepage_imgs/clients/client11.jpg";
import ImgTwelve from "../../assets/Homepage_imgs/clients/client12.jpg";
import ImgThirteen from "../../assets/Homepage_imgs/clients/client13.jpg";
import ImgFourteen from "../../assets/Homepage_imgs/clients/client14.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";// 👈 IMPORTANT

export default function ClientsCarousel() {
    const clients = [
        ImgOne, ImgTwo, ImgThree, ImgFour,
        ImgFive, ImgSix, ImgSeven, ImgEight,
        ImgNine, ImgTen, ImgEleven, ImgTwelve,
        ImgThirteen, ImgFourteen,
    ];

    return (
        <section className="bg-white mt-16">
            <div className="w-full ">
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={20}
                    slidesPerView={7}              // 🔥 IMPORTANT FIX
                    centeredSlides={true}
                    loop={true}
                    speed={1000}
                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 5 },
                    }}
                >
                    {clients.map((img, index) => (
                        <SwiperSlide key={index} className="py-14 flex justify-center">
                            <div className="card">
                                <img src={img} alt={`client-${index}`} />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section >
    )
}