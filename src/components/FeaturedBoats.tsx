'use client';

import { Heart, Users, Anchor, ArrowRight, ArrowLeft, Play, ChevronLeft, ChevronRight, Pause } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
const boats: Boat[] = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  title: "2023 Sea Ray Sundancer 320",
  price: "$285,000",
  guests: 6,
  crew: 5,
  media: [
    { type: "video", src: "/video/yacht-sailing-toward-the-horizon-2026-01-06-17-12-00-utc (1).mp4" },
    { type: "image", src: "https://autoplai.s3.us-east-2.amazonaws.com/1780345468537-Vector.jpg" },
    { type: "image", src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21" },
  ],
}));
// {
//     "url": "https://autoplai.s3.us-east-2.amazonaws.com/1780345468537-Vector.jpg",
//     "file_type": "image/jpeg"
// }

type MediaItem = {
  type: "video" | "image";
  src: string;
};

type Boat = {
  id: number;
  title: string;
  price: string;
  guests: number;
  crew: number;
  media: MediaItem[];
};
type BoatCardProps = {
  boat: Boat;
  handleFilterClick?: () => void;
  handleopen: React.Dispatch<React.SetStateAction<boolean>>;

};

function BoatCard({ boat, handleFilterClick, handleopen }: BoatCardProps) {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const item = boat.media[index];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };
  const next = () => {
    setIndex((prev) => (prev + 1) % boat.media.length);
    setIsPlaying(false);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + boat.media.length) % boat.media.length);
    setIsPlaying(false);
  };



  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden">
      {/* Media */}
      <div className="relative cursor-pointer"

      >
        {item.type === "video" ? (
          <div className="relative">
            <video
              ref={videoRef}

              src={item.src}
              className="h-52 w-full object-cover"
              muted
              playsInline
              // autoPlay
              loop

            />

            {/* Center Play Button */}
            {/* {!isPlaying && (
              <button
                onClick={() => {
                  setIsPlaying(true);
                  videoRef.current?.play();
                }} className="absolute inset-0 flex items-center justify-center hover:cursor-pointer"
              >
                <div className="rounded-full p-4 shadow-md">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
              </button>
            )} */}

            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-14 h-14 rounded-full bg-white/20  flex items-center justify-center">
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white fill-white hover:cursor-pointer "
                    onMouseEnter={() => {
                      videoRef.current?.play();
                      setIsPlaying(true);
                    }}
                    onMouseLeave={() => {
                      videoRef.current?.pause();
                      setIsPlaying(false);
                    }}
                  />
                ) : (
                  <Play className="w-6 h-6 text-white fill-white hover:cursor-pointer"
                    onMouseEnter={() => {
                      videoRef.current?.play();
                      setIsPlaying(true);
                    }}
                    onMouseLeave={() => {
                      videoRef.current?.pause();
                      setIsPlaying(false);
                    }}
                  />
                )}
              </div>
            </button>
          </div>

        ) : (
          <Image
            src={item.src}
            alt={boat.title}
            width={500}
            height={208}
            className="h-52 w-full object-cover"
          />

        )}

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/15  p-2 rounded-full shadow-md hover:cursor-pointer hover:bg-primary"
        >

          <ChevronLeft className="w-4 h-4 text-white" />

        </button>
        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2  bg-white/15 rounded-full shadow-md opacity-70 hover:opacity-100 hover:cursor-pointer"
        >

          <ChevronRight className="w-4 h-4 text-white" />


        </button>

        {/* Heart */}
        <button className="absolute top-3 right-3 bg-white/90 rounded-full py-2 px-2 hover:bg-white shadow ">
          {/* <Heart className="w-4 h-4 text-blue-600" /> */}
          <Heart className="w-4 h-4 text-[#9B9EA4] hover:fill-primary hover:text-primary cursor-pointer" />

        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3 bg-gray-50">
        <div>
          <p className="text-xs text-gray-500 font-outfit">{boat.title}</p>
          <p className="text-lg fw-semibold font-outfit mt-2">{boat.price}</p>
        </div>

        <div className="flex items-center justify-between gap-4 text-xs text-gray-500 border-t border-b py-2">
          <span className="flex items-center gap-1 font-light font-outfit">
            <Users className="w-4 h-4" /> 85” ft
          </span>
          <span className="flex items-center gap-1 font-light font-outfit">
            <Anchor className="w-4 h-4" /> 6 Guest
          </span>
          <span className="flex items-center gap-1 font-light font-outfit">
            <Image
              src="https://autoplai.s3.us-east-2.amazonaws.com/1780345932479-smile (1).svg"
              alt="Crew"
              width={16}
              height={16}
            />

            Crew
          </span>
        </div>

        <p className="text-xs text-gray-500 leading-normal-custom font-light leading-relaxed font-outfit">
          Vitae nulla feugiat cursus id senectus cursus tristique lacinia ornare.
        </p>

        <div className="flex items-center justify-between pt-2 gap-1">
          <button className=" w-[-webkit-fill-available] font-light text-sm px-4 font-outfit py-3 rounded-[99px] border text-primary hover:cursor-pointer hover:bg-primary hover:text-white transition"

            onClick={handleFilterClick}
          >
            View Details
          </button>
          <button className="px-4 py-3 rounded-[99px] hover:cursor-pointer hover:bg-[#D1D8E8] border text-primary transition"
            onClick={() => handleopen(true)}


          >
            <img
              src="https://autoplai.s3.us-east-2.amazonaws.com/1780345869314-material-symbols-light_compare-arrows-rounded.svg"
              alt="icon"
            // height={'9px'}
            // width={'9px'}
            />
          </button>
        </div>
      </div>

    </div>
  );
}
interface FeaturedBoatsProps {
  title: string;
  description: string;
  columns: Number;
  handleFilterClick?: () => void;
  handleopen: React.Dispatch<React.SetStateAction<boolean>>;

}
export default function FeaturedBoats({ columns = 4, title, description, handleFilterClick, handleopen }: FeaturedBoatsProps) {
  const gridClass =
    columns === 2
      ? "lg:grid-cols-2"
      : columns === 3
        ? "lg:grid-cols-3"
        : "lg:grid-cols-4";
  return (
  
    <section className="max-w-6xl  mx-auto px-5 py-22 lg:max-w-7xl">
      {/* Header */}
      <div className="text-center mb-10">
        <img
          src="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
          alt="h"
          className="mx-auto"
        />
        <h2 className="text-2xl md:text-[40px] fw-semibold font-outfit">{title || ''}</h2>
        <p className="text-1xl text-gray-500 mt-1 fw-regular font-outfit">
          {description || ''}
        </p>
      </div>

      {/* Cards */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${gridClass} gap-6`}
      >  {boats.map((boat) => (
        <BoatCard key={boat.id} boat={boat}
          handleopen={handleopen}

          handleFilterClick={handleFilterClick}
        />
      ))}
      </div>
      <div className="pt-12 mx-auto flex w-1/4 justify-center items-center text-center">
        <button className=" bg-primary w-full text-white py-2 rounded-full font-light hover:opacity-90 transition">
          View All Inventory
        </button>
      </div>

    </section>
  );
}
