export default function WhyBuyBoats({ title, description, icon, className, imgSrc, primaryHeading, primarydisc, startFinancing }: { title: string; description: string; icon: string; className?: string; imgSrc?: string; primaryHeading?: string; primarydisc?: string, startFinancing?: () => void }) {
  return (
    <section className="w-full bg-gray-50">
      <div className="max-w-5xl lg:max-w-7xl mx-auto   py-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex justify-center mb-3">
            <img
              src={icon}
              alt="h"
              className="mx-auto"
            />
            {/* <div className="w-8 h-8 bg-blue-100 rounded-full" /> */}
          </div>
          <h2 className="text-2xl md:text-[40px] fw-semibold  text-black mb-3 font-outfit">
            {title}

          </h2>
          <p className="text-[#373D49] 1xl fw-light text-sm font-outfit">
            {description}
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_3.5fr] gap-8 items-stretch">
          {/* <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_2.5fr] gap-8 items-stretch"> */}

          {/* Left cards */}
          {/* <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 gap-6"> */}

          <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-6"> */}

            {[
              {
                title: "Boats from trusted dealers",
                desc: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.",
              },
              {
                title: "Local listings near you",
                desc: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.",
              },
              {
                title: "Easy search & filters",
                desc: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.",
              },
              {
                title: "Direct dealer contact",
                desc: "Vitae nulla facilisi cursus in senectus cursus tristique lacus ornare.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-5 hover:shadow-md transition"
              >
                <div className="w-10 h-10 bg-gray-200 rounded-full mb-4" />
                <h3 className="fw-semibold text-black mb-2 font-outfit">
                  {item.title}
                </h3>
                <p className="text-sm text-[#373D49] fw-light font-outfit">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right CTA */}
          <div className="bg-primary  h-72 lg:h-full rounded-2xl p-6 flex flex-col items-center justify-between text-white relative overflow-hidden">
            <div className="flex flex-col items-center justify-center ">
              <h3 className="text-lg fw-semibold mb-3">
                Ready to {" "}
                <span className="text-[#D1D8E8]"> Find Your Next Boat?</span>
              </h3>
              <button className="bg-[#D1D8E8] text-blue-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-50 transition"
                onClick={startFinancing}
              >
                {primarydisc || "Search Boats Near Me"}
              </button>
            </div>

            {/* Boat illustration placeholder */}
            <div className="absolute bottom-2 right-20 lg:right-4">

              <img
                src={imgSrc}
                alt="Image"
                className=" w-72 lg:w-full  h-full object-cover rounded-lg"
              />

            </div>

          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className={`bg-primary text-white py-16 ${className}`}>
        <div className="max-w-5xl lg:max-w-7xl mx-auto  px-0 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <h4 className=" font-retro  text-3xl md:text-5xl fw-regular">25k+</h4>
            <p className="text-sm text-blue-200 font-outfit">Total boats listed</p>
          </div>
          <div>
            <h4 className=" font-retro text-3xl  md:text-5xl fw-regular">70+</h4>
            <p className="text-sm text-blue-200 font-outfit">Exclusive destinations</p>
          </div>
          <div>
            <h4 className="font-retro text-3xl md:text-5xl fw-regular">12+</h4>
            <p className="text-sm text-blue-200 font-outfit">Years of experience</p>
          </div>
          <div>
            <h4 className=" font-retro text-3xl  md:text-5xl fw-regular">12+</h4>
            <p className="text-sm text-blue-200 font-outfit">Industry awards</p>
          </div>
        </div>
      </div>
    </section>
  );
}
