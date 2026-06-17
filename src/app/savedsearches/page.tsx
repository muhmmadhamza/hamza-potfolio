'use client';

import { Trash2 } from "lucide-react";

type SavedSearch = {
  id: number;
  title: string;
  date: string;
  details: string[];
};

const savedSearches: SavedSearch[] = [
  {
    id: 1,
    title: "2024 Sea Ray Sundancer 320",
    date: "December 23, 2019",
    details: ["Bay Boat", "$30,000 - $60,000", "Miami,FL"],
  },
  {
    id: 2,
    title: "2024 Sea Ray Sundancer 320",
    date: "December 23, 2019",
    details: ["Bay Boat", "$30,000 - $60,000", "Miami,FL"],
  },
  {
    id: 3,
    title: "2024 Sea Ray Sundancer 320",
    date: "December 23, 2019",
    details: ["Bay Boat", "$30,000 - $60,000", "Miami,FL"],
  },
];

export default function SavedSearches() {
  return (

    <div className="min-h-screen relative">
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
      <section className="w-full px-10 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex flex-col gap-2">
            <div className="text-xl">
              <img
                src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/yatch-svgrepo-com-1-1-1.svg"
                alt="h"
              // className="mx-auto"
              />
            </div>
            <h2 className="text-2xl fw-semibold text-black">
              Saved Searches
            </h2>

          </div>
          <button className="text-sm text-gray-500 hover:underline">
            Remove All
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedSearches.map((search) => (
            <div
              key={search.id}
              className="bg-gray-100 rounded-xl p-6 shadow-sm"
            >
              {/* Top row */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="fw-semibold text-black">
                    {search.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Saved on: {search.date}
                  </p>
                </div>

                <button className="text-red-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 my-4" />

              {/* Details */}
              <ul className="text-xs text-gray-600 space-y-1">
                {search.details.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>

              {/* Button */}
              <button className="w-full mt-5 text-xs border border-gray-300 rounded-full py-2 hover:bg-white transition">
                See 1,156 matches
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>

  );
}
