'use client';
import { useRouter } from "next/navigation";

export default function LatestBlogs() {
    const router = useRouter();
    const blogs = [
        {
            id: 1,
            title: "What To Pack For Your Yachting Adventure.",
            desc: "Id dignissim ac ultrices sed imperdiet id. Odio velit morbi cras a magna euismod.",
            image:
                "https://autoplai.s3.us-east-2.amazonaws.com/1780345394748-Image (5).png",
        },
        {
            id: 2,
            title: "What To Pack For Your Yachting Adventure.",
            desc: "Id dignissim ac ultrices sed imperdiet id. Odio velit morbi cras a magna euismod.",
            image:
                "https://autoplai.s3.us-east-2.amazonaws.com/1780345394748-Image (5).png",
        },
        {
            id: 3,
            title: "What To Pack For Your Yachting Adventure.",
            desc: "Id dignissim ac ultrices sed imperdiet id. Odio velit morbi cras a magna euismod.",
            image:
                "https://autoplai.s3.us-east-2.amazonaws.com/1780345394748-Image (5).png",
        },
    ];


    return (
        <section className="bg-gray-100">
            <div className="mx-auto max-w-7xl  py-16">
                {/* Header */}
                <div className="text-center mb-10">
                    <img
                        src="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
                        alt="h"
                        className="mx-auto"
                    />
                    {/* <div className="w-8 h-8 mx-auto mb-3 bg-gray-300 rounded-full" /> */}
                    <h2 className="text-2xl md:text-[40px] fw-semibold text-black">
                        Latest News and Blogs
                    </h2>

                    <p className="text-sm 1xl fw-light text-gray-500 mt-2">
                        Discover the perfect boat for your next adventure from our extensive collection
                    </p>
                </div>

                {/* Blog cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="bg-white rounded-2xl overflow-hidden">
                            <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-full h-48 object-cover "
                            />

                            <div className="p-4">
                                <h3 className="text-sm fw-semibold text-black mb-2">
                                    {blog.title}
                                </h3>
                                <p className="text-xs fw-light text-gray-500 mb-3">
                                    {blog.desc}
                                </p>
                                <button className="text-xs  fw-light text-gray-800 underline hover:cursor-pointer">
                                    Read More
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* See all button */}
                <div className="flex justify-center mt-10">
                    <button className="rounded-full bg-primary px-8 py-3 text-white hover:bg-blue-800 hover:cursor-pointer"
                        onClick={() => router.push('/blog')}
                    >
                        See All Reviews
                    </button>
                </div>
            </div>
        </section>
    );
}
