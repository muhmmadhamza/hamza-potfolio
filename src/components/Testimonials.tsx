// import { Star } from "lucide-react";

// const reviews = [
//   {
//     rating: 3,
//     author: "Sean J",
//     date: "January 20, 2025",
//     text: "Fun to drive and fuel efficient car. CVT numbs the driving a lot but is a trade off for the increased fuel economy. Seating is decent, but could definitely use some more lumbar support to make it better.",
//   },
//   {
//     rating: 3,
//     author: "Sean J",
//     date: "January 20, 2025",
//     text: "Fun to drive and fuel efficient car. CVT numbs the driving a lot but is a trade off for the increased fuel economy. Seating is decent, but could definitely use some more lumbar support to make it better.",
//   },
// ];

// export default function Testimonials() {
//   return (
//     <section className="bg-white py-20">
//       <div className="mx-auto max-w-6xl px-4">
//         {/* Header */}
//         <div className="mb-12 text-center">
//           <div className="mb-4 flex justify-center">
//             <span className="h-1 w-10 rounded bg-blue-700" />
//           </div>
//           <h2 className="text-3xl font-bold text-black">
//             What Customers Say
//           </h2>
//           <p className="mt-3 text-gray-500">
//             Discover the perfect boat for your next adventure from our
//             extensive collection
//           </p>
//         </div>

//         {/* Reviews */}
//         <div className="grid gap-8 md:grid-cols-2">
//           {reviews.map((review, index) => (
//             <div
//               key={index}
//               className="rounded-xl bg-gray-50 p-6 shadow-sm"
//             >
//               {/* Rating */}
//               <div className="mb-3 flex items-center gap-2">
//                 <span className="text-lg fw-semibold text-black">
//                   {review.rating.toFixed(1)}
//                 </span>
//                 <div className="flex">
//                   {[...Array(5)].map((_, i) => (
//                     <Star
//                       key={i}
//                       className={`h-4 w-4 ${
//                         i < review.rating
//                           ? "fill-yellow-400 text-yellow-400"
//                           : "text-gray-300"
//                       }`}
//                     />
//                   ))}
//                 </div>
//               </div>

//               {/* Author */}
//               <p className="mb-2 text-sm text-gray-500">
//                 By {review.author} | {review.date}
//               </p>

//               {/* Text */}
//               <p className="text-gray-600">{review.text}</p>
//             </div>
//           ))}
//         </div>

//         {/* Buttons */}
//         <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
//           <button className="rounded-full bg-blue-700 px-8 py-3 text-white transition hover:bg-blue-800">
//             See All Reviews
//           </button>
//           <button className="rounded-full border border-gray-300 px-8 py-3 text-main transition hover:bg-gray-100">
//             Write a Review
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

import { useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    rating: 3,
    author: "Sean J",
    date: "January 20, 2025",
    text: "Fun to drive and fuel efficient car. CVT numbs the driving a lot but is a trade off for the increased fuel economy. Seating is decent, but could definitely use some more lumbar support to make it better.",
  },
  {
    rating: 3,
    author: "Sean J",
    date: "January 20, 2025",
    text: "Fun to drive and fuel efficient car. CVT numbs the driving a lot but is a trade off for the increased fuel economy. Seating is decent, but could definitely use some more lumbar support to make it better.",
  },
  {
    rating: 4,
    author: "Alex M",
    date: "January 18, 2025",
    text: "Very comfortable and smooth ride. Interior feels premium and overall experience is great for long trips.",
  },
  {
    rating: 3,
    author: "Sean J",
    date: "January 20, 2025",
    text: "Fun to drive and fuel efficient car. CVT numbs the driving a lot but is a trade off for the increased fuel economy. Seating is decent, but could definitely use some more lumbar support to make it better.",
  },
  {
    rating: 3,
    author: "Sean J",
    date: "January 20, 2025",
    text: "Fun to drive and fuel efficient car. CVT numbs the driving a lot but is a trade off for the increased fuel economy. Seating is decent, but could definitely use some more lumbar support to make it better.",
  },
  {
    rating: 4,
    author: "Alex M",
    date: "January 18, 2025",
    text: "Very comfortable and smooth ride. Interior feels premium and overall experience is great for long trips.",
  },
];

export default function TestimonialsCarousel() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    const width = sliderRef.current.clientWidth;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };


  return (
    <section className="bg-white ">
      <div className="mx-auto max-w-7xl px-4 py-20">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <img
              src="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
              alt="h"
              className="mx-auto"
            />          </div>
          <h2 className="text-2xl md:text-[40px] font-bold text-black font-outfit">
            What Customers Say
          </h2>
          <p className="mt-3 1xl text-gray-500 font-outfit">
            Discover the perfect boat for your next adventure from our
            extensive collection
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[#D1D8E8] p-2 shadow hover:bg-gray-100"
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-primary p-2 shadow hover:bg-gray-100"
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </button>

          {/* Slides */}
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth px-10 scrollbar-hide snap-x snap-mandatory"
          >
            {reviews.map((review, index) => (
              <div
                key={index}
                className="min-w-full snap-center md:min-w-[48%] rounded-xl bg-gray-50 p-6 shadow-sm"
              >
                {/* Rating */}
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-lg fw-semibold">
                    {review.rating.toFixed(1)}
                  </span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                          }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Author */}
                <p className="mb-2 text-sm text-gray-500">
                  By {review.author} | {review.date}
                </p>

                {/* Text */}
                <p className="text-[#373D49] text-[16px] fw-light">{review.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button className="rounded-full bg-primary px-8 py-3 text-white hover:bg-blue-800">
            See All Reviews
          </button>
          <button className="rounded-full text-[#1B3E8C] border border-gray-300 px-8 py-3 hover:bg-primary hover:text-white hover:cursor-pointer">
            Write a Review
          </button>

        </div>
      </div>
    </section>
  );
}
