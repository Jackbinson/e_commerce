import React from 'react'
import {Swiper, SwiperSlide} from 'swiper/react'
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import BannerBoxV2 from '../BannerBox';
import banner1 from '../../assets/img/banner1.png';
import banner2 from '../../assets/img/banner2.png';
import banner3 from '../../assets/img/banner3.png';
import banner4 from '../../assets/img/banner4.png';
import { Link } from 'react-router-dom';
 const AdsBannerSliderV2 = (props) => {
  const banners = [
    { img: "https://down-vn.img.susercontent.com/file/vn-11134258-820l4-mf13emjv69e4c6https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mb2d9amqm314eb@resize_w900_nl.webp", linkd: '/' },
    { img: "https://down-vn.img.susercontent.com/file/2bd34964da20410f258ff9b90a4c299b", linkd: '/' },
    { img: "https://down-vn.img.susercontent.com/file/vn-11134258-820l4-mf12j590mrd69d", linkd: '/' },
    { img: "https://down-vn.img.susercontent.com/file/d4e14f20fbcb6e42c2adc631536ca1c9", linkd: '/' },
  ];

  return (
    <div className="py-3 w-auto h-auto">
      <Swiper
        slidesPerView={props.items}
        spaceBetween={10}
        navigation={true}
        modules={[Navigation]}
        className="smlBtn"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <BannerBoxV2 info="left" img={banner.img} link={banner.linkd}/>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
export default AdsBannerSliderV2;