import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ProductItem } from "../ProductItem";

const ProductSlider = (props) => {
  return (
    <div className="productsSlider py-2">
        <Swiper
          slidesPerView={props.items}
          spaceBetween={5}
          modules={[Navigation]}
          navigation={true}
          className="mySwiper"
        >
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
          
          <SwiperSlide>
            <ProductItem/>
          </SwiperSlide>
        </Swiper>
      </div>
  );
};

export default ProductSlider;