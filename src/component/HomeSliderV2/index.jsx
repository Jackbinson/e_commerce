import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';
import Button from '@mui/material/Button';
const HomeBannerV2 = () => {
  return (
    <Swiper
      spaceBetween={30}
      effect={'fade'}
      navigation={true}
      pagination={{
        clickable: true,
      }}
      
      modules={[EffectFade, Navigation, Pagination, Autoplay]}
      Autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      className="HomeSliderV2"
    >

      <SwiperSlide>
        <div className="item w-full rounded-md overflow-hidden relative">
          <img src="https://serviceapi.spicezgold.com/download/1756273096312_1737036773579_sample-1.jpg" alt="slide1" 
          className='relative z-10'/>
          {/* Vị trí chung của văn bản (top-[1px] left-[500px]) được giữ nguyên */}
          <div className="info absolute top-[1px] left-[500px] w-[50%] h-[100%] z-50 p-2 flex items-center flex-col justify-center opacity-0 text-black transition-all duration-700"> 
            <h4 className='text-[20px] font-[500] w-full text-left mb-3 relative -right-[100%] opacity-0'>Big Saving Days Sale</h4>
            <h2 className='text-[30px] font-[700] w-full text-left relative -right-[100%] opacity-0'>Women Solid Round Green T-Shirt</h2>
            <h3 className='flex items-center gap-3 text-[18px] font-[500] w-full text-left mt-1 mb-1 relative -right-[100%] opacity-0'> Starting At Only {""} <span className='text-primary text-[40px] font-[600]'>$59.00</span></h3>
            
            {/* FIX: Thêm text-left vào div bao bọc button */}
            <div className='w-full text-left items-center justify-center '>
              {/* FIX: Xóa các lớp định vị tuyệt đối (text-left top-[1px] left-[500px]) khỏi button */}
              <Button className='btn-org mb-1 '>SHOP NOW</Button>
            </div>
          </div>
        </div>
      </SwiperSlide>
      
      <SwiperSlide>
        <div className="item w-full rounded-md overflow-hidden">
          <img src="https://serviceapi.spicezgold.com/download/1742441193376_1737037654953_New_Project_45.jpg" alt="slide2" 
          className='relative z-10'/>
          <div className="info absolute top-[1px] left-[500px] w-[50%] h-[100%] z-50 p-2 flex items-center flex-col justify-center text-black transition-all duration-700"> 
            <h4 className='text-[20px] font-[500] w-full text-left mb-3 relative -right-[100%] opacity-0'>Big Saving Days Sale</h4>
            <h2 className='text-[30px] font-[700] w-full text-left relative -right-[100%] opacity-0'>Women Solid Round Green T-Shirt</h2>
            <h3 className='flex items-center gap-3 text-[18px] font-[500] w-full text-left mt-1 mb-1 relative -right-[100%] opacity-0'> Starting At Only <span className='text-primary text-[40px] font-[600]'>$59.00</span></h3>
            
            {/* FIX: Thêm text-left vào div bao bọc button */}
            <div className='w-full text-left items-center justify-center opacity-0 btn_'>
              {/* FIX: Xóa các lớp định vị tuyệt đối (text-left top-[1px] left-[500px]) khỏi button */}
              <Button className='btn-org mb-1'>SHOP NOW</Button>
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  )
}
export default HomeBannerV2;