"use client";

import { MapPin, Phone, Settings, Star, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function DealerDetailsPage() {
    const [activeTab, setActiveTab] = useState<"overview" | "reviews" | "brokers">("overview");
    const param = useParams();
    const dealers = Array.from({ length: 12 }).map((_, i) => ({
        id: 1 + i,
        name: "Grady-White Boats",
        location: "St Petersburg, FL",
        rating: 4.0,
    }));
    const broker = dealers.find((b) => b.id === Number(param.id));
    // console.log(broker)
    if (!broker) {
        return <div className="p-10 text-center">Broker not found</div>;
    }
    return (
        <div className="min-h-screen ">
            <div className="bg-[#1f3a75] text-white relative overflow-hidden" >
                <div className="max-w-5xl lg:max-w-7xl mx-auto px-6 py-15">
                    <h1 className="text-xl fw-semibold">
                        <Link href="/" className="hover:underline">
                            Home
                        </Link>
                    </h1>

                    {/* Breadcrumb */}
                    <p className="text-sm text-blue-200 mt-4">
                        <Link href="/dealers" className="hover:underline">
                            Dealers
                        </Link> <span className="mx-2">-</span> {broker.name}   {" "}
                        {/* <span className="mx-2">›</span> Saved Boats */}
                    </p>

                </div>
                <img
                    src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-2.png"
                    alt="Boat"
                    className="absolute right-0 -bottom-10 w-80 object-contain pointer-events-none"
                />
            </div >
            <div className="max-w-5xl lg:max-w-7xl mx-auto rounded-xl py-8">
                {/* Dealer Header */}
                <div className="flex items-center justify-between bg-gray-100 rounded-lg p-12">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center fw-semibold">
                            G
                        </div>
                        <div>
                            <h2 className="fw-semibold">Grady-White Boats</h2>
                            <p className="text-sm text-gray-500">St Petersburg, FL</p>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <button className="bg-primary text-white px-4 py-2 rounded-full text-sm">
                            Schedule Service
                        </button>
                        {/* <div className="flex gap-2 mt-5">
                            <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                                <Image
                                    src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Vector-2.svg"
                                    alt="Phone"
                                    width={15}
                                    height={15}
                                    className="object-contain"
                                />
                            </div>
                            <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                                <Image
                                    src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Vector-3.svg"
                                    alt="Email"
                                    width={15}
                                    height={15}
                                    className="object-contain"
                                />
                            </div>

                            <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                                <Image
                                    src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/noun-web-5565703-1.svg"
                                    alt="Website"
                                    width={15}
                                    height={15}
                                    className="object-contain"
                                />
                            </div>
                        </div> */}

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
                </div>

                {/* Tabs */}
                <div className="mt-6 bg-gray-100 rounded-full flex text-sm">
                    <Tab
                        label="Overview"
                        active={activeTab === "overview"}
                        onClick={() => setActiveTab("overview")}
                    />
                    <Tab
                        label="Reviews"
                        active={activeTab === "reviews"}
                        onClick={() => setActiveTab("reviews")}
                    />
                    <Tab
                        label="Linked Brokers"
                        active={activeTab === "brokers"}
                        onClick={() => setActiveTab("brokers")}
                    />
                </div>

                {/* Content */}
                <div className="mt-6">
                    {activeTab === "overview" && <Overview />}
                    {activeTab === "reviews" && <Reviews />}
                    {activeTab === "brokers" && <Brokers

                        dealers={dealers}
                    />}
                </div>
            </div>
        </div>
    );
}

/* Tab component */
function Tab({
    label,
    active,
    onClick,
}: {
    label: string;
    active?: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={`flex-1 py-2 rounded-full transition ${active ? "bg-[#1E3A8A] text-white" : "text-gray-500"
                }`}
        >
            {label}
        </button>
    );
}

/* Tab contents */
function Overview() {
    return (
        <div>
            <h3 className="text-xl fw-semibold mb-2">Overview</h3>
            <p className="text-primary font-medium mb-3">
                This seller has been on bfs.com since May 2009.
            </p>
            <p className="text-sm text-gray-600">
                Krystal Chrysler Jeep Dodge provides the residents of Warrensburg Saratoga Clifton Park Granville Geenwich Elizabethtown Glens Falls Queensbury Indian Lake Chestertown NY and surrounding areas with up to date inventories of new and pre-owned Chrysler Dodge and Jeep vehicles. But that isn't all you'll find! Our responsive staff can help you with financial matters service your car order OEM auto parts and more! We have the knowledge and experience to ensure you quality service. Come visit us today at 3940 Main Street, Warrensburg, or call us at (518) 623 - 3405.
                Among the highest in customer satisfaction of all Chrysler Jeep and Dodge dealers in the Chicago States!
            </p>
        </div>
    );
}

function Reviews() {
    const reviews = [
        {
            id: 1,
            rating: 3,
            name: "John Smith",
            date: "June 20, 2023",
            text:
                "Fantastic staff and efficient service. Our remote closing was a breeze thanks to the knowledgeable team.",
        },
        {
            id: 2,
            rating: 3,
            name: "John Smith",
            date: "June 20, 2023",
            text:
                "Fantastic staff and efficient service. Our remote closing was a breeze thanks to the knowledgeable team.",
        },
        {
            id: 3,
            rating: 3,
            name: "John Smith",
            date: "June 20, 2023",
            text:
                "Fantastic staff and efficient service. Our remote closing was a breeze thanks to the knowledgeable team.",
        },
        {
            id: 4,
            rating: 3,
            name: "John Smith",
            date: "June 20, 2023",
            text:
                "Fantastic staff and efficient service. Our remote closing was a breeze thanks to the knowledgeable team.",
        },
    ];
    return (

        <div className="space-y-4">
            {reviews.map((review) => (
                <div
                    key={review.id}
                    className="bg-gray-100 rounded-lg p-4"
                >
                    {/* Top: rating + stars */}
                    <div className="flex items-center gap-2 text-sm font-medium">
                        <span>{review.rating}.0</span>
                        <div className="flex text-yellow-400">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <span key={i}>
                                    {i < review.rating ? "★" : "☆"}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Name + date */}
                    <p className="text-xs text-gray-500 mt-1">
                        {review.name} · {review.date}
                    </p>
                    <div className="border-t border-gray-200 my-3" />

                    {/* Review text */}
                    <p className="text-sm text-gray-600 mt-2">
                        {review.text}
                    </p>
                </div>
            ))}

            {/* Footer pagination */}
            <div className="flex justify-between items-center text-sm text-gray-600 pt-4">
                <div>
                    Rows per page:
                    <select className="ml-2 border rounded px-2 py-1">
                        <option>12</option>
                        <option>24</option>
                    </select>
                </div>
                <div>1–4 of 20</div>
            </div>
        </div>

    )
}

function Brokers({ dealers }: { dealers: { id: number; name: string; location: string; rating: number }[] }) {

    return (

        <section className=" py-10">
            <div className="max-w-5xl lg:max-w-7xl mx-auto">
                {/* Header */}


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

                                <div className="flex gap-2">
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
                <div className="flex justify-between items-center mt-8 text-sm text-gray-600">
                    <div>
                        Rows per page:
                        <select className="ml-2 border rounded px-2 py-1">
                            <option>12</option>
                            <option>24</option>
                        </select>
                    </div>
                    <div>1–12 of 20</div>
                </div>
            </div>
        </section>

    );
}
