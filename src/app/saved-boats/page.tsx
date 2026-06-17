import Link from "next/link";

export default function SavedBoatsPage() {
  return (
    <div className="min-h-screen relative bg-gray-100">
      {/* Top Blue Header */}
      <div className="bg-[#1f3a75] text-white relative overflow-hidden">
        <div className="max-w-5xl lg:max-w-7xl mx-auto px-6 py-15">
          <h1 className="text-xl fw-semibold">Profile</h1>

          {/* Breadcrumb */}
          <p className="text-sm text-blue-200 mt-4">
            Home <span className="mx-2">›</span> Profile{" "}
            <span className="mx-2">›</span> Saved Boats
          </p>

        </div>
        <img
          src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-2.png"
          alt="Boat"
          className="absolute right-0 -bottom-10 w-80 object-contain pointer-events-none"
        />
      </div>

      {/* Empty State Section */}
      <div className="flex items-center justify-center py-24 px-6">
        <div className="text-center">
          {/* Illustration */}
          <div className="flex justify-center  mb-6">
            <div className="rounded-lg flex items-center justify-center">
              {/* <span className="text-3xl">⚓</span> */}
              <img
                src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/no-matches-folder-with-magnifying-glass-duotone-st-2025-10-20-05-59-10-utc-1-1.svg"
                alt="No saved boats"
              // className="w-40 h-40"
              />
            </div>

          </div>

          {/* Text */}
          <h2 className="text-lg fw-semibold text-gray-800">
            You haven’t saved any boat, yet!
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Start saving boats, to get price drop alerts.
          </p>

          {/* Button */}
          <Link
            href="/shop-boats"
            className="inline-block mt-5 bg-primary text-white px-5 py-2 rounded-full text-sm hover:bg-blue-800 transition"
          >
            Browse Boats Near Me
          </Link>
        </div>
      </div>
    </div>
  );
}
