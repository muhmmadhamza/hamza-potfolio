"use client";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { useState } from "react";

export default function Accordion({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    const [open, setOpen] = useState(false);

    return (
        <div className="bg-white rounded-lg border">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex justify-between items-center text-[16px] lg:text-[24px] p-4 font-semibold"
            >
                {title}
                {open ? (
                    <ChevronUpIcon className="w-5 h-5 ml-2 text-gray-600" />
                ) : (
                    <ChevronDownIcon className="w-5 h-5 ml-2 text-gray-600" />
                )}
            </button>

            {open && (
                <div className="p-4 border-t text-sm text-gray-600">
                    {children}
                </div>
            )}
        </div>
    );
}
