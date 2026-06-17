// app/not-found.tsx

'use client';
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-primary flex items-center justify-center px-4">
            <div className="text-center">

                {/* Anchor Image */}
                <div className="flex justify-center mb-6">
                    <Image
                        src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Tag.svg"   // put your anchor image in public folder
                        alt="404 Anchor"
                        width={180}
                        height={180}
                        priority
                    />
                </div>

                {/* Heading */}
                <h1 className="text-white text-xl md:text-2xl font-semibold mb-2">
                    Oops! The page not found!
                </h1>

                {/* Description */}
                <p className="text-blue-200 text-sm md:text-base mb-6 max-w-md mx-auto">
                    We can’t find the page you’re looking for. Try checking the URL or
                    return to the homepage.
                </p>

                {/* Button */}
                <Link
                    href="/"
                    className="inline-block bg-white text-blue-900 font-medium px-6 py-2 rounded-full hover:bg-gray-200 transition duration-300"
                >
                    Back to homepage
                </Link>

            </div>
        </div>
    );
}
