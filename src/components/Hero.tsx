"use client";

import Image from "next/image";
import { useState } from "react";
import { Sailboat, Zap, Search } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,

} from "@/components/ui/command";
import { Label, SelectLabel } from "@radix-ui/react-select";
export default function HeroSection() {
    const [type, setType] = useState("sail");
    const makes = [
        { value: "sea-ray", label: "Sea Ray" },
        { value: "bayliner", label: "Bayliner" },
        { value: "yamaha", label: "Yamaha" },
    ];
    const [value, setValue] = useState("");

    return (
        <section
            className="relative min-h-screen flex  items-center "
            style={{
                backgroundImage: 
                      "url(https://autoplai.s3.us-east-2.amazonaws.com/1780342829046-aerial-shot-of-a-yacht-sailing-on-the-sea-at-dayti-2026-01-07-23-46-32-utc%201.jpg)",

                backgroundSize: "cover",
                backgroundPosition: "center center",
            }}
        >   {/* Overlay */}
            {/* <div className="absolute inset-0 bg-blue-950/70" /> */}

            <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap:40 lg:gap-90 items-center">

                {/* Left Content */}
                <div className="text-white">
                    <h1 className="text-4xl lg:text-[64px] md:text-5xl font-retro font-bold leading-tight tracking-[3px] whitespace-nowrap">
                        Find Boats for <br />
                        Sale Near    <span className="arizonia text-[#D1D8E8] ml-1 fw-light">Me!</span>
                    </h1>

                    <p className="mt-4 text-white text-[12px] lg:text-[18px] fw-regular max-w-md">
                        Search thousands of new and used boats from trusted dealers
                        in your area.
                    </p>

                    <button className="mt-1 text-[12px] lg:text-[16px] fw-light mb-4 lg:mb-0 lg:mt-6 bg-secondary text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-full text-sm font-medium transition">
                        Explore Inventory
                    </button>

                </div>

                {/* Search Card */}
                <div className="relative bg-white  rounded-2xl shadow-xl p-6 max-w-md mb-3 lg-mb-0 w-[70%] sm:w-[90%]">
                    <div className="flex bg-gray-100 rounded-xl p-1 mb-5">
                        <button
                            onClick={() => setType("sail")}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition ${type === "sail"
                                ? "bg-blue-900 text-white shadow"
                                : "text-gray-600 hover:bg-white"
                                }`}
                        >
                            <Sailboat className="w-4 h-4" /> Sail
                        </button>
                        <button
                            onClick={() => setType("power")}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition ${type === "power"
                                ? "bg-blue-900 text-white shadow"
                                : "text-gray-600 hover:bg-white"
                                }`}
                        >
                            <Zap className="w-4 h-4" /> Power
                        </button>
                    </div>


                    {/* Form */}

                    <div className="space-y-5">
                        {/* Condition */}

                        <Select>
                            <p className="text-lightgray fw-light mb-1">
                                Condition
                            </p>
                            <SelectTrigger className="w-full rounded-md bg-[#F6F6F6] shadow-none border-0">
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="new">New</SelectItem>
                                <SelectItem value="used">Used</SelectItem>
                            </SelectContent>
                        </Select>

                        {/* Make / Model */}
                        {/* <Select>
                            <SelectTrigger className="w-full rounded-xl">
                                <SelectValue placeholder="Make / Model" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="sea-ray">Sea Ray</SelectItem>
                                <SelectItem value="bayliner">Bayliner</SelectItem>
                                <SelectItem value="yamaha">Yamaha</SelectItem>
                            </SelectContent>
                        </Select> */}
                        {/* <Select>
                            <SelectTrigger className="w-full rounded-xl">
                                <SelectValue placeholder="Make / Model" />
                            </SelectTrigger>

                            <SelectContent>
                                <Command>
                                    <CommandInput placeholder="Search make..." />
                                    <CommandEmpty>No results found.</CommandEmpty>

                                    <CommandGroup>
                                        <SelectItem value="sea-ray">Sea Ray</SelectItem>
                                        <SelectItem value="bayliner">Bayliner</SelectItem>
                                        <SelectItem value="yamaha">Yamaha</SelectItem>
                                    </CommandGroup>
                                </Command>
                            </SelectContent>
                        </Select> */}
                        <Select value={value} onValueChange={setValue}>
                            <p className="text-lightgray fw-light mb-1">
                                Make / Model
                            </p>
                            <SelectTrigger className="w-full rounded-md bg-[#F6F6F6] shadow-none border-0">
                                <SelectValue
                                    placeholder="Select"
                                >
                                    {makes.find((m) => m.value === value)?.label}
                                </SelectValue>
                            </SelectTrigger>

                            <SelectContent>
                                <Command>
                                    <CommandInput placeholder="Search make..." />
                                    <CommandEmpty>No results found.</CommandEmpty>

                                    <CommandGroup>
                                        {makes.map((make) => (
                                            <CommandItem
                                                key={make.value}
                                                value={make.label}
                                                onSelect={() => setValue(make.value)}
                                            >
                                                {make.label}
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                </Command>
                            </SelectContent>
                        </Select>
                        {/* Price */}
                        <div className="grid grid-cols-2 gap-4">
                            {/* <Select>
                        
                                <SelectTrigger className="w-full rounded-md bg-[#F6F6F6] shadow-none border-0">
                                    <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="10000">$10,000</SelectItem>
                                    <SelectItem value="25000">$25,000</SelectItem>
                                    <SelectItem value="50000">$50,000</SelectItem>
                                </SelectContent>
                            </Select> */}
                            <div className="space-y-2">
                                <p className="text-lightgray fw-light mb-1">
                                    Min Price
                                </p>
                                <Select>
                                    <SelectTrigger className="w-full rounded-md bg-[#F6F6F6] shadow-none border-0">
                                        <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="10000">$10,000</SelectItem>
                                        <SelectItem value="25000">$25,000</SelectItem>
                                        <SelectItem value="50000">$50,000</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Max Price */}
                            <div className="space-y-2">
                                <p className="text-lightgray fw-light mb-1">
                                    Max Price
                                </p>
                                <Select>
                                    <SelectTrigger className="w-full rounded-md bg-[#F6F6F6] shadow-none border-0">
                                        <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="100000">$100,000</SelectItem>
                                        <SelectItem value="250000">$250,000</SelectItem>
                                        <SelectItem value="500000">$500,000</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Select>
                                {/* <p className="text-lightgray fw-light mb-1">
Max Price                            </p> */}
                                {/* <SelectTrigger className="w-full rounded-md bg-[#F6F6F6] shadow-none border-0">
                                    <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="100000">$100,000</SelectItem>
                                    <SelectItem value="250000">$250,000</SelectItem>
                                    <SelectItem value="500000">$500,000</SelectItem>
                                </SelectContent> */}
                            </Select>
                        </div>

                        {/* Year + ZIP */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <p className="text-lightgray fw-light mb-1">
                                    Year
                                </p>
                                <Select>


                                    <SelectTrigger className="w-full rounded-md bg-[#F6F6F6] shadow-none border-0">
                                        <SelectValue placeholder="Year" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="2024">2024</SelectItem>
                                        <SelectItem value="2023">2023</SelectItem>
                                        <SelectItem value="2022">2022</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <p className="text-lightgray fw-light mb-1">
                                    Zip Code
                                </p>
                                <input
                                    placeholder="ZIP Code"
                                    className="rounded-md w-full bg-[#F6F6F6] shadow-none border-0 px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                        </div>

                        {/* CTA */}
                        <button className="w-full flex items-center rounded-3xl justify-center gap-2 bg-primary cursor-pointer hover:from-blue-700 hover:to-blue-800 transition text-white py-3  text-sm fw-light shadow-lg">
                            Search Boats
                        </button>
                    </div>
                </div>
            </div>
        </section >
    );
}
