'use client';

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
const brands = [
  { name: "Grand Banks", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343651132-image 31 (1).png" },
  { name: "Grady-White", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343757904-image 32.jpg" },
  { name: "Pardo Yachts", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343890360-image 33 (1).png" },
  { name: "Intrepid", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343954380-image 34 (1).png" },
  { name: "Powerboat", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343990233-image 35 (1).png" },
  { name: "Martimo", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780344023203-image 36 (1).png" },
  // { name: "Grand Banks", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343651132-image 31 (1).png" },
  // { name: "Grady-White", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343757904-image 32.jpg" },
  // { name: "Pardo Yachts", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343890360-image 33 (1).png" },
  // { name: "Intrepid", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343954380-image 34 (1).png" },
  // { name: "Powerboat", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343990233-image 35 (1).png" },
  // { name: "Martimo", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780344023203-image 36 (1).png" },

    { name: "Grand Banks", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343651132-image 31 (1).png" },
  { name: "Grady-White", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343757904-image 32.jpg" },
  { name: "Pardo Yachts", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343890360-image 33 (1).png" },
  { name: "Intrepid", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343954380-image 34 (1).png" },
  { name: "Powerboat", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343990233-image 35 (1).png" },
  { name: "Martimo", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780344023203-image 36 (1).png" },
    { name: "Grand Banks", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343651132-image 31 (1).png" },
  { name: "Grady-White", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343757904-image 32.jpg" },
  { name: "Pardo Yachts", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343890360-image 33 (1).png" },
  { name: "Intrepid", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343954380-image 34 (1).png" },
  { name: "Powerboat", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343990233-image 35 (1).png" },
  { name: "Martimo", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780344023203-image 36 (1).png" },
    { name: "Grand Banks", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343651132-image 31 (1).png" },
  { name: "Grady-White", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343757904-image 32.jpg" },
  { name: "Pardo Yachts", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343890360-image 33 (1).png" },
  { name: "Intrepid", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343954380-image 34 (1).png" },
  { name: "Powerboat", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780343990233-image 35 (1).png" },
  { name: "Martimo", logo: "https://autoplai.s3.us-east-2.amazonaws.com/1780344023203-image 36 (1).png" },

];

export default function FeaturedBrands() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };


  useEffect(() => {
    checkScroll();
  }, []);
  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.offsetWidth;
    sliderRef.current.scrollBy({
      left: dir === "left" ? -width : width,
      behavior: "smooth",
    });
    setTimeout(checkScroll, 300);

  };

  return (



    <section className="bg-[#F6F6F6]">
      <div className="max-w-5xl lg:max-w-7xl mx-auto  py-16">
        {/* Header */}
        <div className="mb-10 text-center">
          {/* <p className="mb-2 text-sm text-gray-400 text-center"> */}

          <img
          src="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
            alt="h"
            className="mx-auto"
          />
          {/* </p> */}
          <h2 className="text-2xl md:text-[40px] fw-semibold font-outfit mt-1">Featured Brands</h2>
          <p className="mt-2 text-1xl text-gray-500 fw-regular  font-outfit">
            Discover the perfect boat for your next adventure from our extensive collection
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Buttons */}
          <button
            onClick={() => scroll("left")}
            className={`absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 bg-primary transition-opacity ${canScrollLeft ? "opacity-100" : "opacity-40 pointer-events-none"
              }`}
          >


            <ChevronLeft className="w-4 h-4 text-white" />

          </button>
          <button
            onClick={() => scroll("right")}
            className={`absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-primary p-2 shadow transition-opacity ${canScrollRight ? "opacity-100" : "opacity-40 pointer-events-none"
              }`}


          >
            <ChevronRight className="w-4 h-4 text-white" />

          </button>

          {/* Track */}
          <div
            ref={sliderRef}
            className="flex gap-4 overflow-x-auto scroll-smooth px-8 scrollbar-hide"
          >
            {brands.map((brand, i) => (
              <div
                key={i}
                className="min-w-[160px] flex items-center justify-center rounded-2xl bg-white p-6 transition "
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-10 object-contain grayscale transition hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
