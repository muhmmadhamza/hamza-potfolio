import LatestBlogs from "@/components/LatestBlogs";
import WhyBuyBoats from "@/components/WhyBuyBoats";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen relative">
      <div className="bg-[#1f3a75] text-white relative overflow-hidden">
        <div className="max-w-5xl lg:max-w-7xl mx-auto  py-15">
          <h1 className="text-xl fw-semibold">Dealers</h1>

          {/* Breadcrumb */}
          <p className="text-sm text-blue-200 mt-4">
            Home <span className="mx-2">-</span> dealers{" "}
            {/* <span className="mx-2">›</span> Saved Boats */}
          </p>

        </div>
        <img
          src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-2.png"
          alt="Boat"
          className="absolute right-0 -bottom-10 w-80 object-contain pointer-events-none"
        />
      </div>
      {/* WHO WE ARE SECTION */}
      <section className="py-12 max-w-7xl mx-auto">


        <div className="mb-6">
          <div className="text-xl mb-2">
            {/* <img
            src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/yatch-svgrepo-com-1-1-1.svg"
            alt="h"
            // className="mx-auto"
          /> */}
            <Image
              src="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
              alt="alt"
              width={80}
              height={80}
            // className="mx-auto"
            />

          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl fw-semibold text-black">
            Who We Are
          </h2>
          <p className="text-1.5xl fw-light text-gray-600 mt-2 leading-[1.2rem] fw-light lg:fw-regular">
            Boats For Sale Near Me is a location-based boat marketplace
            designed to help buyers quickly discover boats available in
            their area. We partner with trusted dealers to bring together
            up-to-date listings, making the boat-buying process simple,
            fast, and more transparent. Boats For Sale Near Me is a location-based boat marketplace
            designed to help buyers quickly discover boats available in
            their area. We partner with trusted dealers to bring together
            up-to-date listings, making the boat-buying process simple,
            fast, and more transparent.
          </p>
        </div>


        <div className="rounded-lg overflow-hidden">

          <Image
            src="https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=1600&auto=format&fit=crop"
            alt="Boats"
            width={1600}
            height={650}
            className="w-full h-[600px] lg:h-[700px] object-cover"
          />

        </div>

      </section>

      {/* WHAT WE DO SECTION */}
      <section className="pb-16 py-12 bg-primary">
        <div className=" max-w-5xl lg:max-w-7xl mx-auto text-center text-white">
          <div className="text-xl mb-2">
            <img
              src="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
              alt="h"
              className="mx-auto"
            />
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl fw-semibold text-white mb-8">What We Do</h2>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <FeatureCard
              title="Local Boat Discovery"
              text="We help buyers instantly find boats available near them, making the search process fast and relevant."
            />
            <FeatureCard
              title="Trusted Dealer Listings"
              text="All listings come from verified dealers, ensuring accurate information and professional support."
            />
            <FeatureCard
              title="Smart Search Experience"
              text="Our platform offers powerful filters and location tools to create a smooth and enjoyable search."
            />
            <FeatureCard
              title="Buyer-Focused Platform"
              text="We focus on helping buyers browse, compare, and connect with dealers easily."
            />
          </div>
        </div>
      </section>
      <WhyBuyBoats
    imgSrc="https://autoplai.s3.us-east-2.amazonaws.com/1780345793986-Frame (3).png"
        icon="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
        title="Why Buy Boats With Us"
        className="display-visible"
        description="We helps you find the right boat quickly and confidently by showing real, up-to-date listings from trusted dealers near your location."
      />
      <LatestBlogs
      />
    </div>
  );
}

/* Feature Card */
function FeatureCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="bg-white text-left rounded-lg p-4 shadow-sm">
      <div className="w-8 h-8 bg-gray-200 rounded-full mb-3" />
      <h3 className="fw-semibold text-black text-[14px] lg:text-[18px] mb-1">
        {title}
      </h3>
      <p className="text-xs text-gray-600 text-[13px] leading-[1.1rem]">{text}</p>
    </div>
  );
}
