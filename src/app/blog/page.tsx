import Image from "next/image";
import Link from "next/link";

export const blogs = [
  {
    slug: "blog-1",
    title: "What To Pack For Your Yachting Adventure.",
    desc: "Essential items to ensure comfort and safety.Id dignissim ac ultrices sed imperdiet id. Odio velit morbi cum a magna euismod.",
    content:
      "Heading out on a voyage demands more than just a well-built yacht—it requires smart gear that will elevate your yachting experience.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "blog-2",
    title: "Essential Gear for Your Voyage",
    desc: "Must-have equipment for smooth sailing.Id dignissim ac ultrices sed imperdiet id. Odio velit morbi cum a magna euismod.",
    content:
      "From navigation systems to high-performance life vests, every piece of equipment plays a vital role.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "blog-3",
    title: "Top Coastal Destinations",
    desc: "Explore the most beautiful coastlines.Id dignissim ac ultrices sed imperdiet id. Odio velit morbi cum a magna euismod.",
    content:
      "Discover stunning coastlines and hidden gems for your next yachting adventure.Id dignissim ac ultrices sed imperdiet id. Odio velit morbi cum a magna euismod.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function LatestBlogs() {
  return (
    <section className=" min-h-screen">
      <div className="bg-[#1f3a75] text-white relative overflow-hidden" >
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
            </Link> <span className="mx-2">-</span> Latest Blogs   {" "}
            {/* <span className="mx-2">›</span> Saved Boats */}
          </p>

        </div>
        <img
          src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-2.png"
          alt="Boat"
          className="absolute right-0 -bottom-10 w-80 object-contain pointer-events-none"
        />
      </div >
      <div className="max-w-5xl lg:max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 mt-10">
          <img
            src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/yatch-svgrepo-com-1-1-1.svg"
            alt="h"
            className="mx-auto"
          />
          <h2 className="text-2xl  lg:text-[40px] fw-semibold text-black">
            Latest News and Blogs
          </h2>
          <p className="text-[18px] fw-light text-[#373D49] mt-2">
            Discover the perfect boat for your next adventure
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <div
              key={blog.slug}

            >
              {/* Image */}
              <div className="relative  h-40 rounded-lg overflow-hidden mb-4">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className=" bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition">
                <h3 className=" text-[14px] lg:text-[15px] fw-semibold text-black mb-2">
                  {blog.title}
                </h3>

                <p className="text-xs text-[#9B9EA4] mb-2">{blog.desc}</p>

                <Link
                  href={`/blog/${blog.slug}`}
                  className="inline-block text-xs text-black font-medium  underline"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section >
  );
}
