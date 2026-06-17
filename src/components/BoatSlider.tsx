"use client";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
    "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/aerial-view-of-speed-motor-boat-on-open-blue-sea-2026-01-08-22-11-07-utc-1.jpg",
    "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/aerial-view-of-speed-motor-boat-on-open-blue-sea-2026-01-08-22-11-07-utc-1.jpg",
    "https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/aerial-view-of-speed-motor-boat-on-open-blue-sea-2026-01-08-22-11-07-utc-1.jpg",

];

export default function BoatSlider() {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrent((prev) =>
            prev === 0 ? images.length - 1 : prev - 1
        );
    };

    // Optional auto-slide
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-[450px] rounded-lg overflow-hidden">
            {/* Images */}

            {images.map((img, index) => (
                <Image
                    key={index}
                    src={img}
                    alt={`Boat ${index + 1}`}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className={`absolute inset-0 object-cover transition-opacity duration-500 ${index === current ? "opacity-100" : "opacity-0"
                        }`}
                />
            ))}

            {/* Left Button */}
            <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-primary shadow rounded-full w-9 h-9 flex items-center justify-center z-10"
                aria-label="Previous slide"
            >
                <ChevronLeft className="w-5 h-5 text-white" />
            </button>

            {/* Right Button */}
            <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary shadow rounded-full w-9 h-9 flex items-center justify-center z-10"
                aria-label="Next slide"
            >
                <ChevronRight className="w-5 h-5 text-white" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`w-2.5 h-2.5 rounded-full transition ${i === current ? "bg-white" : "bg-white/50"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
