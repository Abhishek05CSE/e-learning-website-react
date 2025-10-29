// import React from "react";
// import Title from "./Title";
// import { coursesSecItems } from "../constant/data";
// import { span } from "motion/react-client";

// const Courses = () => {
//   return (
//     <div>
//       <section className="section">
//         <div className="">
//           <Title
//             title="Our Courses"
//             text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
//             link="View All"
//           />
//           {/* card wrapper */}
//           <div className="grid gap-5 lg:grid-cols-2 mt-8 lg:mt-16">
//             {coursesSecItems.map((items) => (
//               //  card
//               <div
//                 className="bg-white p-7 lg:p-10 rounded-[10px]"
//                 key={items.id}
//               >
//                 {/* image */}
//                 <div className="w-full h-full object-cover rounded-[10px]">
//                   <img
//                     src={items.img}
//                     alt={items.title}
//                     width={560}
//                     height={266}
//                   />
//                 </div>
//                 {/* content  */}
//                 <div className="mt-6">
//                   {/* Tags  */}
//                   <div className="flex items-center flex-wrap gap-2.5">
//                     {items.tags.map((tag, index) => (
//                       <span
//                         className="border border-orange-75 p-2 rounded-md bg-orange-97 mr-2 "
//                         key={index}
//                       >
//                         {tag.tag}
//                       </span>
//                     ))}
//                     <p className="ml-auto font-medium">{items.instructor}</p>
//                   </div>
//                   {/* meta data  */}
//                   <div className="my-6 space-y-1.5 ">
//                     <h4>{items.title}</h4>
//                     <p>{items.text}</p>
//                   </div>
//                 </div>
//                 {/* btn */}
//                 <button className="bg-white-97 w-full p-3.5 rounded-md hover:text-orange-50 hover:border-orange-50 transition border border-white-97">
//                   Get it now
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Courses;

import React from "react";
import Title from "./Title";
import { coursesSecItems } from "../constant/data";
// import motion 
import { motion } from "motion/react";
import * as variants from "../motion/animations.js"




const Courses = () => {
  return (
    <section className="section">
      <motion.div  variants={variants.staggerContainer} 
              initial='hidden' 
              whileInView='show' 
              viewport={{ once:true }} className="container mx-auto">
        <Title
          title="Our Courses"
          text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
          link="View All"
        />

        {/* card wrapper */}
        <div className="grid gap-5 lg:grid-cols-2 mt-8 lg:mt-16">
          {coursesSecItems.map((items) => (
            // card 
            <motion.div variants={variants.fadeInUp}
              className="bg-white p-7 lg:p-10 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-100"
              key={items.id}
            >
              {/* image */}
              <div className="w-full overflow-hidden rounded-lg">
                <img
                  src={items.img}
                  alt={items.title}
                  width={560}
                  height={266}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>

              {/* content */}
              <div className="mt-6">
                {/* Tags */}
                <div className="flex items-center flex-wrap gap-2.5">
                  {items.tags.map((tag, index) => (
                    <span
                      className="border border-orange-400 text-orange-700 px-3 py-1 rounded-md bg-orange-50 text-sm font-medium"
                      key={index}
                    >
                      {tag.tag}
                    </span>
                  ))}
                  <p className="ml-auto font-semibold text-gray-700">
                    {items.instructor}
                  </p>
                </div>

                {/* meta data */}
                <div className="my-6 space-y-2">
                  <h4 className="text-lg font-bold text-gray-800">
                    {items.title}
                  </h4>
                  <p className="text-gray-600">{items.text}</p>
                </div>
              </div>

              {/* ✅ Button */}
              <button className="w-full py-3.5 rounded-md bg-orange-500 text-white font-semibold hover:bg-orange-600 transition">
                Get it now
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Courses;
