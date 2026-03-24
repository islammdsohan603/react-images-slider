import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';

import { ArrowLeft, ArrowRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

// Images
import slideimage1 from './assets/img_1.jpg';
import slideimage2 from './assets/img_2.jpg';
import slideimage3 from './assets/img_3.jpg';
import slideimage4 from './assets/img_4.jpg';
import slideimage5 from './assets/img_5.jpg';
import slideimage6 from './assets/img_6.jpg';
import slideimage7 from './assets/img_7.jpg';

const slides = [
  slideimage1,
  slideimage2,
  slideimage3,
  slideimage4,
  slideimage5,
  slideimage6,
  slideimage7,
];

const App = () => {
  const swiperRef = useRef(null);

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#0f0c29,#302b63,#24243e)] flex items-center justify-center relative overflow-hidden py-10">
      {/* Background */}
      <div className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[420px] lg:h-[420px] bg-pink-300/20 blur-3xl rounded-full -top-10 -left-10 animate-pulse" />
      <div className="absolute w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-[380px] lg:h-[380px] bg-violet-400/20 blur-3xl rounded-full -bottom-10 -right-10 animate-pulse" />

      {/* Container */}
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-5 md:px-8 lg:px-12 text-center relative z-10">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
          <span className="text-pink-300">Flower</span> Gallery
        </h1>

        <p className="text-white/50 text-xs sm:text-sm mb-10 uppercase tracking-widest">
          A beautiful collection of nature's finest
        </p>

        {/* Swiper */}
        <div className="relative w-full">
          <Swiper
            onSwiper={swiper => (swiperRef.current = swiper)}
            effect="coverflow"
            centeredSlides={true}
            loop={true}
            grabCursor={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 120,
              modifier: 2.5,
              slideShadows: true,
            }}
            pagination={{
              clickable: true,
              el: '.custom-pagination',
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            modules={[EffectCoverflow, Pagination, Autoplay]}
            className="py-10"
          >
            {slides.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="h-80 sm:h-96 md:h-[400px] lg:h-[440px] rounded-2xl overflow-hidden group shadow-xl relative">
                  <img
                    src={img}
                    alt={`Flower ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.7),rgba(0,0,0,0.2),transparent)] flex items-end p-4">
                    <span className="text-white/70 text-xs tracking-widest uppercase">
                      #{String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* LEFT BUTTON */}
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white items-center justify-center hover:scale-110 transition"
          >
            <ArrowLeft size={20} />
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white items-center justify-center hover:scale-110 transition"
          >
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Pagination */}
        <div className="custom-pagination flex justify-center gap-2 mt-8"></div>

        <p className="sm:hidden text-white/40 text-xs mt-4">
          Swipe to navigate
        </p>
      </div>

      {/* Pagination Style */}
      <style>{`
        .custom-pagination .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(255,255,255,0.4);
          border-radius: 9999px;
          transition: 0.3s;
        }

        .custom-pagination .swiper-pagination-bullet-active {
          width: 28px;
          background: #f9a8d4;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
};

export default App;
