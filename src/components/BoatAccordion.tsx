'use client';
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function BoatAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  const sections = [
    {
      title: "Popular Boat Brands",
      content: [
        "Boston Whaler boats",
        "Chris-Craft boats",
        "Grady-White boats",
        "Parker boats",
        "Bayliner boats",
        "Baja boats",
        "Cobalt boats",
        " Boston Whaler boats ",
        "Chris-Craft boats",
        "Grady-White boats",
        "Parker boats",
        "Bayliner boats",
        "Baja boats",
      ],
    },
    {
      title: "Popular Boat Types",
      content: ["Center Console", "Pontoon", "Cruiser", "Yacht", "Fishing Boat", "Center Console", "Pontoon", "Cruiser", "Yacht", "Fishing Boat"],
    },
    {
      title: "Popular Boat Locations",
      content: ["Florida", "California", "Texas", "New York", "Michigan", "Center Console", "Pontoon", "Cruiser", "Yacht", "Fishing Boat"],
    },
  ];

  return (
    <section className=" bg-white ">
      <div className="max-w-5xl lg:max-w-7xl mx-auto py-16 px-4">
        {/* Header */}
        <div className="text-center mb-10">
          {/* <div className="w-8 h-8 mx-auto mb-3 bg-gray-300 rounded-full" /> */}
          <img
            src="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
            alt="h"
            className="mx-auto"
          />
          <h2 className="text-2xl lg:text-[40px] fw-semibold text-black">
            Boat For Sale Near You
          </h2>
          <p className="text-sm fw-light text-gray-500 mt-2">
            Are you looking to buy a boat? If so, you're in the right place.
          </p>
        </div>

        {/* Accordion */}
        <div className="bg-white rounded-xl divide-y divide-gray-200">
          {sections.map((section, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index}>
                {/* Header */}
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? -1 : index)
                  }
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <span className="text-sm font-medium text-black hover:cursor-pointer">
                    {section.title}
                  </span>

                  <span
                    className={`w-6 h-6 flex  items-center justify-center rounded-full bg-primary ${isOpen ? "opacity-50" : "opacity-100"
                      }`}
                  >
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-white hover:cursor-pointer" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-white hover:cursor-pointer" />
                    )}
                  </span>
                </button>

                {/* Content */}
                {isOpen && (
                  <div className="px-6 pb-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-500">
                      {section.content.map((item, i) => (
                        <p
                          key={i}
                          className={`cursor-pointer transition-all duration-200 hover:underline hover:text-primary ${item === "Grady-White boats"
                            ? "text-primary font-medium"
                            : ""
                            }`}
                        >
                          {item}
                        </p>

                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
