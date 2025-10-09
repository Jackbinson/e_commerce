import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import "./index.css";
const HomeCatSlider = () => {
  return (
    <div className="homeCatSlider">
      <div className="container">
        <Swiper
          slidesPerView={7}
          spaceBetween={30}
          modules={[Navigation, Pagination]}
          navigation = {true}
          pagination={{ clickable: true }}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/687f3967b7c2fe6a134a2c11894eea4b@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3> Shirt </h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/31234a27876fb89cd522d7e3db1ba5ca@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3 className="text-[15px] font-[500] mt-3"> Smart table </h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/978b9e4cb61c611aaaf58664fae133c5@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3 className="text-[15px] font-[500] mt-3"> Electronic </h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/c3f3edfaa9f6dafc4825b77d8449999d@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3 className="text-[15px] font-[500] mt-3"> Laptop & Computer </h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/ec14dd4fc238e676e43be2a911414d4d@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3 className="text-[15px] font-[500] mt-3"> Camera </h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/86c294aae72ca1db5f541790f7796260@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3 className="text-[15px] font-[500] mt-3"> Watch </h3>
            </div>
          </SwiperSlide>

        <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/74ca517e1fa74dc4d974e5d03c3139de@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3 className="text-[15px] font-[500] mt-3"> Boy shoes </h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/7abfbfee3c4844652b4a8245e473d857@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3 className="text-[15px] font-[500] mt-3"> multifunctional device </h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/6cb7e633f8b63757463b676bd19a50e4@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3 className="text-[15px] font-[500] mt-3"> Sports </h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item p-3 bg-white rounded-full overflow-hidden items-center jusitfy-center flex-col">
              <img
                src="https://down-vn.img.susercontent.com/file/3fb459e3449905545701b418e8220334@resize_w320_nl.webp"
                alt="slide_image"
                className="w-full h-full object-cover"
              />
              <h3 className="text-[15px] font-[500] mt-3"> Motorcyle / Car / Bikecyle </h3>
            </div>
          </SwiperSlide>
        </Swiper>

        
      </div>
    </div>
  );
};

export default HomeCatSlider;
