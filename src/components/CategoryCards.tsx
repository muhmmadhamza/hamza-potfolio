

'use client';
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

const categories = [
  { id: 1, name: "Pontoon", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Video-Box-1.png" },
  { id: 2, name: "Fishing", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Video-Box-1-1.png" },
  { id: 3, name: "Center Console", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Video-Box-1-2.png" },
  { id: 4, name: "Sailboats", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-1321314592.png" },
  { id: 5, name: "Yachts", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-1321314592-1.png" },
  { id: 6, name: "Jet Boats", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-1321314592-2.png" },
  { id: 7, name: "Pontoon", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Video-Box-1.png" },
  { id: 8, name: "Fishing", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Video-Box-1-1.png" },
  { id: 9, name: "Center Console", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Video-Box-1-2.png" },
  { id: 10, name: "Sailboats", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-1321314592.png" },
  { id: 11, name: "Yachts", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-1321314592-1.png" },
  { id: 12, name: "Jet Boats", listings: 107, img: "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-1321314592-2.png" },

];

export default function BoatCategories() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);


  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };


  useEffect(() => {
    checkScroll();
  }, []);


  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = 220;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });


    setTimeout(checkScroll, 300);
  };

  return (
    <div className="bg-gray-100">
      <div className="max-w-5xl lg:max-w-7xl mx-auto bg-gray-100 px-3 py-12 relative">

        <button
          onClick={() => scroll("left")}
          className={`absolute -left-2 top-[37%] -translate-y-1/2 bg-primary shadow rounded-full w-7 h-7 flex items-center justify-center z-10 transition-opacity ${canScrollLeft ? "opacity-100" : "opacity-40 pointer-events-none"
            }`}
        >

          <ChevronLeft className="w-4 h-4 text-white" />
        </button>


        {/* Slider */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-4 scroll-smooth no-scrollbar"
        >
          {categories.map((cat) => (
            <div
              key={cat.id}
              // className="min-w-[180px]  rounded-2xl  hover:shadow-md transition-shadow cursor-pointer"
              className="min-w-[180px]  rounded-2xl  cursor-pointer"
            >
              <div className="w-full h-28 rounded-2xl overflow-hidden">
                {/* <img
                  src={`${cat.img}?auto=format&fit=crop&w=400&q=60`}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                /> */}
                <Image
                  src={`${cat.img}?auto=format&fit=crop&w=400&q=60`}
                  alt={cat.name}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="py-3 px-1">
                <p className="fw-semibold text-gray-800 text-sm hover:text-primary">
                  {cat.name}
                </p>
                <p className="text-xs fw-light text-gray-500">
                  {cat.listings} Listings
                </p>
              </div>
            </div>
          ))}
        </div>


        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className={`absolute -right-2 top-[37%] -translate-y-1/2 bg-primary shadow rounded-full  w-7 h-7 flex items-center justify-center z-10 transition-opacity ${canScrollRight ? "opacity-100" : "opacity-40 pointer-events-none"
            }`}
        >
          <ChevronRight className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
}
