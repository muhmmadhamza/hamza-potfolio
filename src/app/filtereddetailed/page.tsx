"use client";
import { useState } from "react";
import FeaturedBoats from "@/components/FeaturedBoats";
import FilterSidebar from "@/components/FilterSidebar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import ComparePanel from "@/components/ComparePanel";
import MyGoogleMap from "@/components/GoogleMap";


export default function Page() {
    const router = useRouter();
    const [activeFilter, setActiveFilter] = useState("Open All");
    const [sortOption, setSortOption] = useState("Best Match");
    const [open, setOpen] = useState(false);

    const filters = ["Open All", "Year 2025", "CRY", "Qty. Salon"];
    const sortOptions = ["Best Match", "Newest", "Price: Low to High", "Price: High to Low"];


    const handleRemoveFilter = (filter: any) => {
        if (filter === "Open All") {
            // you might want to prevent removing "Open All"
            return;
        }
        setActiveFilter("Open All"); // or handle multiple filters logic
    };

    const handleFilterClick = () => {
        router.push("/boat");
    }
    return (
        <div className="min-h-screen relative ">
      <MyGoogleMap/>
            <div className="flex max-w-5xl lg:max-w-7xl mx-auto  py-15">
                <FilterSidebar />
                <div className="flex-1 p-6">

                    <div className="w-full p-4 rounded-xl">
                        <div className="flex flex-col">
                            <div className="flex items-center justify-between">
                                {/* Left side */}

                                <h2 className="font-semibold text-gray-900 text-2xl">Boats For Sale</h2>
                                <div>
                                    <Select value={sortOption} onValueChange={setSortOption}>
                                        <SelectTrigger className="w-40 rounded-full border bg-white text-sm text-gray-700">
                                            <SelectValue placeholder="Sort by" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {sortOptions.map((option) => (
                                                <SelectItem key={option} value={option}>
                                                    {option}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Title */}


                            {/* Filters */}
                            <div className="flex items-center gap-2 flex-wrap mt-4">
                                {filters.map((filter) => (
                                    <button
                                        key={filter}
                                        className={`flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-medium ${activeFilter === filter
                                            ? "bg-red-500 text-white"
                                            : "bg-[#F6F6F6] text-gray-700 "
                                            }`}
                                        onClick={() => setActiveFilter(filter)}
                                    >
                                        <span>{filter}</span>
                                        {filter !== "Open All" && (
                                            <X
                                                className="w-6 h-6 cursor-pointer ml-2 bg-white rounded-full p-0.5"
                                                onClick={(e) => {
                                                    e.stopPropagation(); // prevent triggering button click
                                                    handleRemoveFilter(filter);
                                                }}
                                            />
                                        )}
                                    </button>
                                ))}





                            </div>
                        </div>
                        {/* Top bar */}

                    </div>
                    <FeaturedBoats
                        title=""
                        description=""
                        columns={3}
                        handleFilterClick={handleFilterClick}
                        handleopen={setOpen}


                    />    
                    <ComparePanel
                    open={open}
                    handleopen={setOpen}
                    />
                    
                      </div>
            </div>
        </div>
    );
}
