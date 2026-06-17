import BoatSlider from "@/components/BoatSlider";
import InquiryForm from "@/components/InquiryForm";
import Accordion from "@/components/Accordion";
import LoanCalculator from "@/components/LoanCalculator";

export default function BoatPage() {
    return (
        <div className="bg-gray-100 min-h-screen">
            {/* Top Slider */}
            <div className="max-w-5xl lg:max-w-7xl mx-auto  py-15">
                <BoatSlider />
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 pb-16">

                {/* LEFT CONTENT */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Title + Price */}
                    <div className="bg-white p-6 rounded-lg  border border-[#e5e5e5] ">
                        {/* Title */}
                        <h1 className="text-2xl font-bold">2024 REGAL 26 XO</h1>

                        {/* Price */}
                        <p className="text-primary text-xl font-semibold mt-1">$1,595,000</p>
                        <p className="text-sm text-gray-500 mt-1">
                            Own this boat for $789/mo | <span className="underline cursor-pointer text-primary">Customize</span>
                        </p>

                        {/* Location & Dealer */}
                        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">


                        </div>

                        {/* Features */}
                        <div className="flex  justify-between items-center text-[#373D49] font-semibold text-[16px] ">
                            <div className="flex  flex-col">
                                <div className="">
                                    <span className="text-[14px] fw-light">St Petersburg, FL</span>
                                </div>
                                <div className="flex flex-col lg:flex-row  gap-3 lg:gap-6">
                                    <span>1 Stateroom</span>
                                    <span>1 Heads</span>
                                    <span>2 Engines</span>
                                </div>
                            </div>
                            <span className="flex flex-col items-center gap-2">
                                <img src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/G.svg" alt="Grady-White Boats" className="w-6 h-6" />
                                Grady-White Boats
                            </span>
                        </div>

                        {/* Description */}
                        <p className="mt-4 text-gray-600 text-sm">
                            This 2021 Viking 46 Billfish is by far one of the nicest 46 Billfish on the market! “Damfino” has
                            been outfitted with many options to keep friends and family comfortable while enjoying fishing or cruising.
                            Some of these options include a Seakeeper 6, Garmin electronics, helm air conditioning, watermaker and eskimo ice chipper.
                            She is powered by MAN I-6 800HP straight shaft engines. Call today to set up a showing on this truly immaculate 2021 46 Billfish!
                        </p>

                        {/* Footer */}
                        <p className="mt-4 text-gray-400 text-xs">
                            Last updated Jan 19th, 2026 | 132 views
                        </p>
                    </div>


                    {/* Highlights */}
                    <div className="bg-primary text-white p-6 rounded-lg">
                        <h3 className="font-semibold mb-3">Highlights</h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                            <span>- Garmin Electronics</span>
                            <span>- Bow Thruster</span>
                            <span>- Electric Windlass</span>
                            <span>- Fusion Stereo</span>
                        </div>
                    </div>

                    {/* Specifications */}
                    <div className="bg-white p-6 rounded-lg  border">
                        <h3 className="font-bold mb-4">Specifications</h3>

                        <div className="text-sm">
                            <div className="flex justify-between items-center border-b border-gray-200 py-2">
                                <span className="text-[#555555]">Year</span>
                                <span className="text-[#555555]">2024</span>
                            </div>

                            <div className="flex justify-between items-center border-b border-gray-200 py-2">
                                <span className="text-[#555555]">Length</span>
                                <span className="text-[#555555]">26 ft</span>
                            </div>

                            <div className="flex justify-between items-center border-b border-gray-200 py-2">
                                <span className="text-[#555555]">Condition</span>
                                <span className="text-[#555555]">Used</span>
                            </div>

                            <div className="flex justify-between items-center border-b border-gray-200 py-2">
                                <span className="text-[#555555]">Engine Hours</span>
                                <span className="text-[#555555]">256</span>
                            </div>

                            <div className="flex justify-between items-center border-b border-gray-200 py-2">
                                <span className="text-[#555555]">Category</span>
                                <span className="text-[#555555]">Luxury</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-gray-200 py-2">
                                <span className="text-[#555555]">Condition</span>
                                <span className="text-[#555555]">Used</span>
                            </div>

                            <div className="flex justify-between items-center border-b border-gray-200 py-2">
                                <span className="text-[#555555]">Engine Hours</span>
                                <span className="text-[#555555]">256</span>
                            </div>

                            <div className="flex justify-between items-center border-b border-gray-200 py-2">
                                <span className="text-[#555555]">Category</span>
                                <span className="text-[#555555]">Luxury</span>
                            </div>
                            <div className="flex justify-between items-center  py-2">
                                <span className="text-[#555555]">Condition</span>
                                <span className="text-[#555555]">Used</span>
                            </div>

                        </div>
                    </div>



                    {/* Accordions */}
                    <Accordion title="Description">
                        Introducing the Jeanneau Sun Odyssey 39i Performance, a remarkable cruiser from 2010 that combines elegance and functionality. This 39-foot monohull is crafted from durable fiberglass, ensuring both performance and longevity on the water. Powered by a reliable Yanmar inboard diesel engine, it delivers 39 horsepower and has only 560 hours of use, promising a dependable sailing experience. The interior boasts two cozy cabins and a well-appointed head, providing ample space for relaxation and comfort. Equipped with an electric windlass, this vessel enhances your sailing convenience, making anchoring a breeze. The Sun Odyssey 39i Performance is designed for those who appreciate quality craftsmanship and a smooth sailing experience. With its sleek lines and thoughtful features, the "Beckon" is ready to take you on unforgettable adventures across the open waters.
                    </Accordion>
                    <Accordion title="Measurements">
                        <div className="space-y-4 mt-4">
                            {/* Dimensions */}
                            <div>
                                <h3 className="text-[#9B9EA4] font-semibold text-[18px] mb-2">Dimensions</h3>
                                <ul className="text-gray-700 text-sm space-y-1 ">
                                    <li className="flex justify-between  border-b border-gray-200 py-2">
                                        <span>Nominal Length</span>
                                        <span>39 ft</span>
                                    </li>
                                    <li className="flex justify-between  border-b border-gray-200 py-2">
                                        <span>Length Overall</span>
                                        <span>30 ft</span>
                                    </li>
                                    <li className="flex justify-between  border-b border-gray-200 py-2">
                                        <span>Max Draft</span>
                                        <span>7.25 ft</span>
                                    </li>
                                    <li className="flex justify-between   py-2">
                                        <span>Beam</span>
                                        <span>12.75 ft</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Miscellaneous */}
                            <div>
                                <h3 className="text-[#9B9EA4] font-semibold text-[18px] mb-2">Miscellaneous</h3>
                                <ul className="text-gray-700 text-sm space-y-1">
                                    <li className="flex justify-between  border-b border-gray-200 py-2">
                                        <span>Windlass</span>
                                        <span>Electric Windlass</span>
                                    </li>
                                    <li className="flex justify-between   py-2">
                                        <span>Electrical Circuit</span>
                                        <span>12v</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Tanks */}
                            <div>
                                <h3 className="text-[#9B9EA4] font-semibold text-[18px] mb-2">Tanks</h3>
                                <ul className="text-gray-700 text-sm space-y-1">
                                    <li className="flex justify-between  py-2">
                                        <span>Fresh Water Tanks</span>
                                        <span>94 gal</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Accordion>


                    <Accordion title="Propulsion">
                        Twin Yamaha 300HP Outboards.
                    </Accordion>

                    <Accordion title="Features">
                        GPS, Autopilot, Air Conditioning, Premium Sound System.
                    </Accordion>

                    <Accordion title="More Details">
                        Contact dealer for additional details.
                    </Accordion>

                    <Accordion title="Boat Loan Payment Calculator">
                        <LoanCalculator />
                    </Accordion>

                    {/* Loan Calculator */}


                </div>

                {/* RIGHT SIDE FORM */}
                <div>
                    <InquiryForm />
                </div>

            </div>
        </div>
    );
}
