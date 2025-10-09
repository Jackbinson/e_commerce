import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import "./style.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const slides = [
  {
    src: "https://cf.shopee.vn/file/vn-11134258-7ras8-mbm50qb3zskg02_xxhdpi",
    alt: "clothes_sale",
  },
  {
    src: "https://cf.shopee.vn/file/sg-11134258-7rdx8-mdo62pml0wui21_xxhdpi",
    alt: "phone_sales",
  },
  {
    src: "https://cf.shopee.vn/file/sg-11134258-7rdvg-mdplzrk296gs3a_xxhdpi",
    alt: "laptop_sales",
  },
];

const MySwiper = () => {
  const swiperRef = useRef(null);

  return (
    <div className="homeSlider">
      <div className="container">
        <Swiper
          loop={true}
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={true}
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          className="sliderHome"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide
              key={idx}
              className="home-swiper"
              onClick={() => swiperRef.current && swiperRef.current.slideTo(idx)}
              style={{ cursor: "pointer" }}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full rounded-[20px] overflow-hidden"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default MySwiper;