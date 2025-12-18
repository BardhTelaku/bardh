import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import './App.css';

// import required modules
import { EffectCoverflow, Pagination } from 'swiper/modules';

export default function App() {
  return (
    <>
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src="nature-1.avif" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="nature-2.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="nature-3.webp" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="nature-4.avif" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="nature-5.jfif" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="nature-6.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="nature-7.webp" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="nature-8.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="nature-9.jpg" />
        </SwiperSlide>
      </Swiper>
    </>
  );
}
