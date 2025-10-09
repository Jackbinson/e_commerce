import React, { useState } from 'react'; // Import useState hook
import Homeslider from '../../component/Homeslide';
import HomeCatSlider from '../../component/HomeCatSlider';
import { FaShippingFast } from "react-icons/fa";
import AddBannerSlider from '../../component/AddBannerSlider';
import AdsBannerSliderV2 from '../../component/AdsBannerSliderV2';
import ProductSlider from '../../component/ProductSlider';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Swiper, SwiperSlide } from "swiper/react";
import BlogItem from '../../component/BlogItem';
import { Navigation} from 'swiper/modules';
import Footer from '../../component/Footer';
import HomeBannerV2 from '../../component/HomeSliderV2';
import BannerBoxV2 from '../../component/bannerBoxV2';
import BannerBox from '../../component/BannerBox';
// Reusable component for the Free Shipping banner
const FreeShippingBanner = () => (
  <div className="w-full py-2 p-4 flex items-center justify-between rounded-sm mb-5 border-2">
    <div className="flex items-center gap-4">
      <FaShippingFast className="text-[100px]" />
      <span className="text-[40px] font-bold">Free Shipping</span>
    </div>
    <div className="col2">
      <p className="mb-0 font-[500] justify-center items-center">
        Enjoy free shipping on all orders over $50. Shop now and save!
      </p>
    </div>
    <p className="font-bold text-[20px]">Shop now!</p>
  </div>
);

const Home = () => {
  const [value, setValue] = useState("one"); // Define state for the Tabs component

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    
    <div className="pt-[30px] px-1 ">
      <Homeslider />
      <section>
        <div className="container flex items-center gap-5">
          <div className="part1 w-[70%]">
            <HomeBannerV2/>
          </div>
        <div className="part2 w-[30%] pl-5 flex items-center gap-5 justify-between flex-col ">
          <BannerBoxV2 info="left" image={'https://cdn.tgdd.vn//News/0//laptop-la-gi-760x427.jpg'}/>
          <BannerBoxV2 info="right" image={'https://ae01.alicdn.com/kf/S577764c53edb471e94efd771b717259dj.jpg_960x960.jpg'}/>
        </div>
        </div>
      </section>
      <HomeCatSlider />

      <section className='bg-gray-50 py-8'>
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="leftSec">
              <h3 className="text-[30px] font-bold mb-0">Today's Deal</h3>
              <p className='text-[14px] font-[500]'> Do not miss the current offers until the end of March. </p>
            </div>
            <div className='rightSec w-[60%]'>
              <Tabs
                value={value}
                onChange={handleChange}
                scrollButtons="auto"
                aria-label="product categories tabs" 
              >
                <Tab
                  value="one"
                  label="New Arrivals" 
                  wrapped
                />
                <Tab value="Fanshion" label="Fanshion" />
                <Tab value="Bags" label="Bags" />
                <Tab value="Electronic" label="Electronic" />
                <Tab value="Beauty" label="Beauty" />
                <Tab value="Footwear" label="footwear" />
                <Tab value="Watch" label="Watch" />
                <Tab value="Sports" label="Sports" />
              </Tabs>
            </div>
          </div>
        </div>
          <ProductSlider items={6} />
      </section>

      <section className="py-30 bg-gray-50">
        <div className="container">
          <FreeShippingBanner /> 
        </div>
        <AddBannerSlider items={4} />
      </section>
      <section className='py-5 pt-0 background-white'> 
        <div className="container">
          <AdsBannerSliderV2 items={4}/>
        </div>
      </section>
      <section className='py-5 pt-0 background-white'> 
        <div className="container">
          <h3 className="text-[30px] font-bold flex ">Lastest product</h3>
          <ProductSlider items={6} title="Best Selling" />
          <AddBannerSlider items={4} />
        </div>
      </section>

      <section className='py-5 pt-0 background-white'> 
        <div className="container">
          <h3 className="text-[30px] font-bold flex ">Featured Product</h3>
          <ProductSlider items={6} title="Best Selling" />
          <AddBannerSlider items={3} />
        </div>
      </section>
      
      <section className='py-5 pt-0 background-white blogSection'> 
        <div className="container">
          <h2 className='text-[20px] font-[600] mb-4 flex'> From The Blog </h2>
          <Swiper 
             slidesPerView={3}
             spaceBetween={10}
             navigation={true}
             modules={[Navigation]}
             className="blogSlider"
          >
            <SwiperSlide>
              <BlogItem/>
            </SwiperSlide>
            <SwiperSlide>
              <BlogItem/>
            </SwiperSlide>
            <SwiperSlide>
              <BlogItem/>
            </SwiperSlide>
            <SwiperSlide>
              <BlogItem/>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>
      
      <Footer> </Footer>
      <br/>
      <br/>
      <br/>
      <br/>
    </div>
  );
};

export default Home;