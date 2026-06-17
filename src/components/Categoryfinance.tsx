

'use client';
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";



const categories = [
  { id: 1, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },
  { id: 2, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },
  { id: 3, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },

  { id: 4, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },

  { id: 5, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },

  { id: 6, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },

  { id: 7, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },
  { id: 8, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },

  { id: 9, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },

  { id: 10, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },
  { id: 11, name: "Boats from trusted dealers", listings: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.", },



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

    <div className="max-w-5xl lg:max-w-7xl mx-auto  px-3 py-12 relative">
      {/* Left Arrow */}
      {/* <button
          onClick={() => scroll("left")}
          className={`absolute -left-2 top-1/2 mt-0 -translate-y-1/2 bg-primary shadow rounded-full w-10 h-10 flex items-center justify-center z-10 transition-opacity ${canScrollLeft ? "opacity-100" : "opacity-40 pointer-events-none"
            }`}
        > */}
      <button
        onClick={() => scroll("left")}
        className={`absolute -left-2 top-[45%] -translate-y-1/2 bg-primary shadow rounded-full w-7 h-7 flex items-center justify-center z-10 transition-opacity ${canScrollLeft ? "opacity-100" : "opacity-40 pointer-events-none"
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

        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="bg-[#F6F6F6] rounded-xl p-5 hover:shadow-md transition min-w-[250px]"
          >
            <div className="w-10 h-10 bg-gray-200 rounded-full mb-4" />
            <h3 className="fw-semibold text-black mb-2 font-outfit">
              {cat.name}
            </h3>
            <p className="text-sm text-[#373D49] fw-light font-outfit">{cat.listings} Listings</p>
          </div>
        ))}
      </div>



      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className={`absolute -right-2 top-[45%] -translate-y-1/2 bg-primary shadow rounded-full  w-7 h-7 flex items-center justify-center z-10 transition-opacity ${canScrollRight ? "opacity-100" : "opacity-40 pointer-events-none"
          }`}
      >
        <ChevronRight className="w-4 h-4 text-white" />
      </button>
    </div>

  );
}
