import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';
import BannerBox from '../BannerBox';
// Import the image at the top
import banner1 from '../../assets/img/banner1.png';
import banner2 from '../../assets/img/banner2.png';
import banner3 from '../../assets/img/banner3.png';
import banner4 from '../../assets/img/banner4.png';
const AddBannerSlider = (props) => {
  return (
    <div className="py-5 w-full">
      <Swiper
        slidesPerView={props.items}
        spaceBetween={10}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <BannerBox img={banner1} link={'/'}/>
        </SwiperSlide>
        <SwiperSlide>
          <BannerBox img={banner2} link={'/'}/>
        </SwiperSlide>
        <SwiperSlide>
          <BannerBox img={banner3} link={'/'}/>
        </SwiperSlide>
        <SwiperSlide>
          <BannerBox img={banner4} link={'/'}/>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default AddBannerSlider;