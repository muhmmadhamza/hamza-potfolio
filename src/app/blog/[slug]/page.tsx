

'use client';
import Image from "next/image";
import Link from "next/link";
import { blogs } from "../page";
import { useParams } from "next/navigation";
// import { blogs } from "../page";

export default function BlogDetail({
    params,
}: {
    params: { slug: string };
}) {
    const param = useParams();
    const blog = blogs.find((b) => b.slug === param.slug);
    // console.log(blog)
    if (!blog) {
        return <div className="p-10 text-center">Blog not found</div>;
    }

    const related = blogs.filter((b) => b.slug !== blog.slug).slice(0, 3);

    return (
        <div className=" min-h-screen ">
            <div className="relative">
                {/* Breadcrumb */}
                <div className="bg-[#1f3a75] text-white relative overflow-hidden">
                    <div className="max-w-5xl lg:max-w-7xl mx-auto px-6 py-15">
                        <h1 className="text-xl fw-semibold">
                            <Link href="/" className="hover:underline">
                                Home
                            </Link>
                        </h1>

                        {/* Breadcrumb */}
                        <p className="text-sm text-blue-200 mt-4">
                            <Link href="/blog" className="hover:underline">
                                Blog
                            </Link> <span className="mx-2">-</span> {blog.title}   {" "}
                            {/* <span className="mx-2">›</span> Saved Boats */}
                        </p>

                    </div>
                    <img
                        src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-2.png"
                        alt="Boat"
                        className="absolute right-0 -bottom-10 w-80 object-contain pointer-events-none"
                    />
                </div>


                {/* Hero Image */}
                {/* Hero Image */}
                <div className="relative px-14 py-8">

                    <div className="relative  w-full h-[420px] rounded-xl overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                            alt="Blog cover"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Content Card */}
                    <div className=" py-8 md:py-10   relative z-10">
                        {/* Title */}
                        <h1 className="text-3xl fw-semibold text-black mb-3">
                            Essential Gear and Gadgets for your Next Voyage
                        </h1>

                        {/* Meta info */}
                        <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
                            <span>By Admin</span>
                            <span>•</span>
                            <span>Feb 12, 2026</span>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-gray-200 mb-6" />

                        {/* Blog content */}
                        <div className="space-y-5 text-[15px] text-gray-600 leading-relaxed">
                            <p>
                                Heading out on a voyage demands more than just a well-built
                                yacht—it requires smart gear that will elevate your yachting
                                experience, ensuring safety, comfort, and unforgettable moments.
                                In this guide, we explore a variety of essential tools and
                                accessories designed to make your time on the water more
                                enjoyable.
                            </p>

                            <p>
                                From navigation systems to high-performance life vests, every
                                piece of equipment plays a vital role. Whether you are planning a
                                short coastal cruise or an extended journey across open waters,
                                being prepared with the right gadgets can make all the
                                difference.
                            </p>

                            <p>
                                Consider investing in advanced GPS devices, waterproof speakers,
                                and durable storage solutions. These items not only enhance your
                                trip but also ensure that you’re ready for unexpected situations.
                                With the right gear, every voyage becomes smoother, safer, and
                                more memorable.
                            </p>

                            <p>
                                In addition, smart onboard technology such as marine Wi-Fi
                                routers, solar charging kits, and automated lighting systems can
                                significantly enhance your journey. These tools not only provide
                                convenience but also improve efficiency and sustainability during
                                long trips.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content Card */}


                {/* Related Blogs */}

            </div>
            <div className="mt-16 bg-gray-50 px-14 py-10 ">
                <img
                    src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/yatch-svgrepo-com-1-1-1.svg"
                    alt="h"
                    className="mx-auto"
                />
                <h2 className="text-2xl lg:text-[40px]  fw-semibold font-outfit text-black text-center mb-10">
                    Related Blogs
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {related.map((item) => (
                        <div
                            key={item.slug}
                            className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition"
                        >
                            <div className="relative w-full h-44">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="p-4">
                                <h3 className="text-[14px] lg:text-[15px] fw-semibold text-black mb-2">
                                    {item.title}
                                </h3>

                                <p className="text-xs text-[#9B9EA4] mb-2">
                                    {item.desc}
                                </p>

                                <Link
                                    href={`/blog/${item.slug}`}
                                    className="inline-block text-black text-xs font-medium mt-3 underline"
                                >
                                    Read More
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
