"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FilterSidebar() {
  const [condition, setCondition] = useState("all");

  return (
    <div className="w-72 bg-white h-full overflow-y-auto border-r p-4 space-y-6">
      {/* Search */}
      <input
        type="text"
        placeholder="Search by keyword..."
        className="w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none"
      />

      {/* Condition */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm fw-semibold">Condition</h3>
        </div>

        <div className="flex bg-gray-100 rounded-full p-1">
          {["all", "new", "used"].map((item) => (
            <button
              key={item}
              onClick={() => setCondition(item)}
              className={`flex-1 text-xs py-1.5 rounded-full capitalize transition ${condition === item
                ? "bg-blue-900 text-white"
                : "text-gray-600"
                }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="space-y-3">
        <h3 className="text-sm fw-semibold">Location</h3>

        <div>
          <label className="text-xs text-gray-600">City</label>
          <input
            placeholder="Enter City"
            className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm mt-1 outline-none"
          />
        </div>

        <div>
          <label className="text-xs text-gray-600">State</label>
          <input
            placeholder="Name State"
            className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm mt-1 outline-none"
          />
        </div>

        <div>
          <label className="text-xs text-gray-600">Country</label>
          <input
            placeholder="Enter Country"
            className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm mt-1 outline-none"
          />
        </div>
      </div>

      {/* Type */}
      <FilterCheckboxGroup title="Type" />
      <FilterCheckboxGroup title="Model" />
      <RangeGroup title="Length (ft)" />
      <RangeGroup title="Year" />
      <RangeGroup title="Price ($)" />
      <FilterCheckboxGroup title="Fuel Type" />
      <FilterCheckboxGroup title="Engine Count" options={["1", "2", "3", "4", "5"]} />
    </div>
  );
}

/* Reusable checkbox section */
function FilterCheckboxGroup({
  title,
  options = [
    "Bay Boat",
    "Bay Boat",
    "Bay Boat",
    "Bay Boat",
    "Bay Boat",
    "Bay Boat",
    "Bay Boat",
    "Bay Boat",
    "Bay Boat",
    "Bay Boat",
  ],
}: {
  title: string;
  options?: string[];
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm fw-semibold">{title}</h3>
        <ChevronDown className="w-4 h-4 text-gray-500 hover:cursor-pointer" />
      </div>
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {options.map((item, i) => (
          <label key={i} className="flex items-center gap-2 text-sm">
            <input type="checkbox" className="accent-blue-900 text-[#9B9EA4]" />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
}

/* Range input section */
function RangeGroup({ title }: { title: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm fw-semibold">{title}</h3>
        <ChevronDown className="w-4 h-4 text-gray-500 hover:cursor-pointer" />
      </div>

      <div className="flex gap-2">
        <input
          placeholder="Min"
          className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm outline-none"
        />
        <input
          placeholder="Max"
          className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm outline-none"
        />
      </div>
    </div>
  );
}
