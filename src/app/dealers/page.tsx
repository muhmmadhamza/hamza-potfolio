
'use client';
import Image from "next/image";
import { Home, MapPin, Phone, Settings, Star, User } from "lucide-react";
import Link from "next/link";
import Pagination from "@/components/Pagination";
import { useState } from "react";

const dealers = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  name: "Grady-White Boats",
  location: "St Petersburg, FL",
  rating: 4.0,
}));

export default function DealersGrid() {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(16);

  const totalItems = 20;
  return (
    <div className="min-h-screen relative bg-gray-100">
      <div className="bg-[#1f3a75] text-white relative overflow-hidden">
        <div className="max-w-5xl lg:max-w-7xl mx-auto px-6 py-15">
          <h1 className="text-xl fw-semibold">Dealers</h1>

          {/* Breadcrumb */}
          <p className="text-sm text-blue-200 mt-4">
            Home <span className="mx-2">-</span> dealers{" "}
            {/* <span className="mx-2">›</span> Saved Boats */}
          </p>

        </div>
        <img
          src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-2.png"
          alt="Boat"
          className="absolute right-0 -bottom-10 w-80 object-contain pointer-events-none"
        />
      </div>
      <section className="bg-gray-50 py-10">
        <div className="max-w-5xl lg:max-w-7xl mx-auto ">
          {/* Header */}
          <div className="flex items-center   justify-between mb-6">
            <div className=" flex flex-col items-start gap-5 text-3xl mb-2">
              <img
                src="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
                alt="h"

              />
              <h2 className="text-xl fw-semibold text-black">
                Trusted Boat Dealers
              </h2>
            </div>


            {/* Search */}
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Search by keyword..."
                className="h-9 px-3 rounded-full border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="h-9 w-9 rounded-full border flex items-center justify-center">
                <Image
                  src="https://autoplai.s3.us-east-2.amazonaws.com/1780349358565-Group (2).svg"
                  alt="Phone"
                  width={15}
                  height={15}
                  className="object-contain"
                />
              </button>
              <button className="h-9 w-9 rounded-full border bg-primary flex items-center justify-center">
                <Image
                  src="https://autoplai.s3.us-east-2.amazonaws.com/1780349236385-Vector (3).svg"
                  alt="Phone"
                  width={15}
                  height={15}
                  className="object-contain"
                />
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dealers.map((dealer) => (
              <div
                key={dealer.id}
                className=" rounded-xl  border-[0.1px] border-[#F1F1F1] flex flex-col justify-between"
              >
                {/* Top */}
                <div className="flex flex-col rounded-t-xl  bg-[#F6F6F6] items-center text-center p-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-lg fw-semibold text-gray-600">
                    G
                  </div>

                  <h3 className="mt-3 font-semibold text-[14px] lg:text-[18px] text-black">
                    {dealer.name}
                  </h3>

                  <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                    <MapPin className="w-4 h-4" />
                    {dealer.location}
                  </div>

                  <div className="flex gap-2 mt-5">
                    <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                      <Image
                        src="https://autoplai.s3.us-east-2.amazonaws.com/1780349116570-Vector (1).svg"
                        alt="Phone"
                        width={15}
                        height={15}
                        className="object-contain"
                      />
                    </div>
                    <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                      <Image
                        src="https://autoplai.s3.us-east-2.amazonaws.com/1780349194395-Vector (2).svg"
                        alt="Email"
                        width={15}
                        height={15}
                        className="object-contain"
                      />
                    </div>

                    <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                      <Image
                        src="https://autoplai.s3.us-east-2.amazonaws.com/1780349236385-Vector (3).svg"
                        alt="Website"
                        width={15}
                        height={15}
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex rounded-b-xl  border-[0.1px] border-[#F1F1F1] flex-col  bg-white text-sm text-gray-600 p-4">
                  <div className=" mt-4 flex justify-between mb-2">
                    <span>Location</span>
                    <span>{dealer.location}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span>Rating</span>
                    <div className="flex items-center gap-1">
                      <span>{dealer.rating}</span>
                      <div className="flex text-yellow-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4"
                            fill={i < 4 ? "currentColor" : "none"}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div>
                    <Link
                      href={`/dealers/${dealer.id}`}
                      className="mt-4 w-full bg-[#1B3E8C] text-white text-sm py-2 rounded-full text-center block"
                    >
                      View Details
                    </Link>
                  </div>
                </div>

                {/* Button */}

              </div>
            ))}
          </div>

          {/* Footer pagination */}
          <div  >
            <Pagination
              totalItems={totalItems}
              itemsPerPage={rowsPerPage}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              onRowsPerPageChange={setRowsPerPage}
            />
          </div>
        </div>
      </section>

    </div>

  );
}
