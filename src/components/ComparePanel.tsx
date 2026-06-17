"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Boat = {
    id: number;
    name: string;
    year: number;
    price: string;
    image: string;
};

const boats: Boat[] = [
    {
        id: 1,
        name: "Ray Sundancer 320",
        year: 2023,
        price: "$285,000",
        image: "/boat.jpg",
    },
    {
        id: 2,
        name: "Ray Sundancer 320",
        year: 2023,
        price: "$285,000",
        image: "/boat.jpg",
    },
    {
        id: 3,
        name: "Ray Sundancer 320",
        year: 2023,
        price: "$285,000",
        image: "/boat.jpg",
    },
];
type ComparePanelProps = {
  open: boolean;
  handleopen: React.Dispatch<React.SetStateAction<boolean>>;
};


export default function ComparePanel({ open, handleopen }: ComparePanelProps) {
    // const [open, setOpen] = useState(false);
console.log(open,"hamza is here")
const router=useRouter();

    return (
        <>
            {/* Compare Button */}
            {/* <button
                onClick={() => setOpen(true)}
                className="fixed bottom-6 right-6 bg-blue-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-blue-700 transition"
            >
                Compare
            </button> */}

            {/* Overlay */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 z-40"
                    onClick={() => handleopen(false)}
                />
            )}

            {/* Bottom Panel */}
            <div
                className={`fixed left-0 bottom-0 w-full bg-primary text-white z-50 transform transition-transform duration-300 ${open ? "translate-y-0" : "translate-y-full"
                    }`}
            >
                <div className="max-w-6xl mx-auto p-6">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Compare (3/3)</h2>

                        <div className="flex gap-3">
                            <button
                                className="bg-red-500 px-4 py-2 rounded-full text-sm"
                                onClick={() => handleopen(false)}
                            >
                                Clear All
                            </button>

                            <button className="bg-white text-blue-800 px-4 py-2 rounded-full text-sm font-semibold"
                           onClick={() => router.push('/compare')}
                            >
                                Compare
                            </button>
                        </div>
                    </div>

                    {/* Cards */}
                    <div className="flex gap-4 overflow-x-auto relative">
                        {boats.map((boat) => (
                            <div
                                key={boat.id}
                                className="bg-white text-black rounded-lg flex items-center min-w-[260px] shadow"
                            >
                                <img
                                    src={'https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Image.png'}
                                    alt={boat.name}
                                    className="w-28 h-24 object-cover rounded-l-lg"
                                />

                                <div className="p-3">
                                    <p className="text-xs text-gray-500">{boat.year} Sea</p>
                                    <p className="font-medium">{boat.name}</p>
                                    <p className="font-bold">{boat.price}</p>
                                </div>

                                <button className="ml-auto mr-2 text-red-500 text-lg">
                                     <img
                                    src={'https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-48096924.svg'}
                                    alt={boat.name}
                                    className="w-4 h-4 object-cover rounded-l-lg"
                                />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
