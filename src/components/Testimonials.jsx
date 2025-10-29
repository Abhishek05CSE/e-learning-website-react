// import Title from './Title'
// import { testimonialsItems } from '../constant/data.js'

// import { RiArrowLeftBoxFill, RiArrowLeftLine, RiArrowRightBoxFill } from '@remixicon/react'
// import 'swiper/css'
// import {Swiper,SwiperSlide} from 'swiper/react'
// import { Autoplay, Navigation } from 'swiper/modules'
// const Testimonials = () => {
//   return (
//   <section className='section'>
//     <div className="container">
//         {/* title  */}
//         <Title title='Our Testimonials' text='Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.'
//         link='View All' />
//         {/* card wrapper  */}
//         <Swiper
//         modules={[Navigation,Autoplay]}
//         spaceBetween={30}
//         breakpoints={{
//             640:{slidesPerView:1,},
//             768:{slidesPerView:1.5,},
//             1280:{slidesPerView:2.5,},
//         }}
//         loop={true}
//         className="mt-14 lg:mt-16">{testimonialsItems.map(item =>(
//         //    card
//         <SwiperSlide className="bg-white border border-white-95 p-8 lg:p-10 rounded-[10px] space-y-3" key={item.id}>
//             <p>{item.text}</p>
//             <div className='flex items-center justify-between flex-wrap pt-4 border-t border-t-orange-90 gap-4'>
//                 <div className='flex items-center gap-3'>
//                 {/* image  */}
//                 <div>
//                     <img src={item.img} alt={item.author}height={50} width={50} />
//                 </div>
//                 {/* aothor  */}
//                 <p className='font-medium'>{item.author}</p>
//                 </div>
//             </div>
//             <button className='secondary-btn'>Read Full Story</button>
//         </SwiperSlide>
//         ))}
//         </Swiper>
//         {/* Navigation btn  */}
//         <div className="">
//             <button className="">
//                 <RiArrowLeftBoxFill size={30}/>
//             </button>
//             <button className="">
//                 <RiArrowRightBoxFill size={30}/>
//             </button>
//         </div>

//     </div>
//   </section>
//   )
// }

// export default Testimonials

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

import { RiArrowLeftBoxFill, RiArrowRightBoxFill } from "@remixicon/react";
import Title from "./Title";
import { testimonialsItems } from "../constant/data.js";

// import motion
import { motion } from "motion/react";
import * as variants from "../motion/animations.js";

const Testimonials = () => {
  return (
    <section className="section">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        <Title
          title="Our Testimonials"
          text="Lorem ipsum dolor sit amet consectetur adipisicing elit."
          link="View All"
        />

        {/* ✅ Working Swiper */}
       <motion.div variants={variants.fadeInUp}>
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1.5 },
            1280: { slidesPerView: 2.5 },
          }}
          navigation={{
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
          }}
          autoplay={{
            delay: 3000,
            pauseOnMouseEnter: true,
            disableOnInteraction: false,
          }}
          loop={true}
          className="mt-10"
        >
          {testimonialsItems.map((item) => (
            <SwiperSlide
              key={item.id}
              className="bg-white p-8 rounded-xl shadow-md border border-gray-200"
            >
              <p className="mb-4 text-gray-700">{item.text}</p>
              <div className="flex items-center gap-3 border-t border-gray-200 pt-4">
                <img
                  src={item.img}
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <p className="font-semibold">{item.author}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
          </motion.div>
        {/* ✅ Navigation Buttons */}
        <motion.div variants={variants.fadeInUp} className="flex justify-center items-center gap-4 mt-6">
          <button className="prev-btn text-orange-500 hover:text-orange-700">
            <RiArrowLeftBoxFill size={35} />
          </button>
          <button className="next-btn text-orange-500 hover:text-orange-700">
            <RiArrowRightBoxFill size={35} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
