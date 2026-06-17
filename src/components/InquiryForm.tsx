import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export default function InquiryForm() {
    return (
        <>

            <div className="bg-white p-6 rounded-lg shadow space-y-4">
                <h3 className="font-semibold">Inquire about REGAL 26 XO</h3>
                <p className="text-sm text-gray-600">
                    Have questions about this boat? Fill out the form below and our team of experts will contact you soon.
                </p>

                <div className="space-y-2">
                    <p className="text-lightgray fw-light mb-1">
                        Full Name *
                    </p>
                    <input
                        placeholder="Enter Name"
                        className="rounded-md w-full bg-[#F6F6F6] shadow-none border-0 px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#F6F6F6] outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <p className="text-lightgray fw-light mb-1">
                        Email *
                    </p>
                    <input
                        placeholder="Enter Email"
                        className="rounded-md w-full bg-[#F6F6F6] shadow-none border-0 px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#F6F6F6] outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <p className="text-lightgray fw-light mb-1">
                        Phone
                    </p>
                    <input
                        placeholder="ZIP Code"
                        className="rounded-md w-full bg-[#F6F6F6] shadow-none border-0 px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#F6F6F6] outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <p className="text-lightgray fw-light mb-1">
                        Preferred Contact Method
                    </p>
                    <Select>
                        <SelectTrigger className="w-full rounded-md bg-[#F6F6F6] shadow-none border-0">
                            <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="100000">$100,000</SelectItem>
                            <SelectItem value="250000">$250,000</SelectItem>
                            <SelectItem value="500000">$500,000</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Select></Select>

                <textarea
                    placeholder="Message"
                    className="rounded-md w-full bg-[#F6F6F6] shadow-none border-0 px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#F6F6F6] outline-none"
                    rows={4}
                />

                <button className="w-full bg-primary fw-light text-white py-2 rounded-full font-medium hover:opacity-90 transition">
                    Submit Inquiry
                </button>

            </div>


            <div className="bg-white p-6 rounded-lg shadow space-y-4 mt-5">

                <p className="text-sm text-gray-600">

                    Apply for Financing
                </p>
                <button className="w-full bg-[#6BE3A2] fw-light text-black py-2 rounded-full font-medium hover:opacity-90 transition">
                    Get Pre-Approved
                </button>
            </div>

            <div className="bg-white p-6 rounded-2xl w-full max-w-md mt-5">
                <h3 className="text-center text-gray-500 text-sm font-medium mb-6">
                    Sales Professionals
                </h3>

                {/* Person 1 */}
                <div className="flex items-center gap-4">
                    <img
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="John Doe"
                        className="w-14 h-14 rounded-full object-cover"
                    />

                    <div>
                        <h4 className="font-semibold text-gray-800">John Doe</h4>
                        <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.516 2.064a2 2 0 01-.45 1.86l-1.27 1.27a16.001 16.001 0 006.586 6.586l1.27-1.27a2 2 0 011.86-.45l2.064.516A2 2 0 0121 16.72V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z"
                                />
                            </svg>
                            (813) 503-8398
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t my-5"></div>

                {/* Person 2 */}
                <div className="flex items-center gap-4">
                    <img
                        src="https://randomuser.me/api/portraits/men/45.jpg"
                        alt="John Doe"
                        className="w-14 h-14 rounded-full object-cover"
                    />

                    <div>
                        <h4 className="font-semibold text-gray-800">John Doe</h4>
                        <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.516 2.064a2 2 0 01-.45 1.86l-1.27 1.27a16.001 16.001 0 006.586 6.586l1.27-1.27a2 2 0 011.86-.45l2.064.516A2 2 0 0121 16.72V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z"
                                />
                            </svg>
                            (813) 503-8398
                        </div>
                    </div>
                </div>
            </div>



        </>

    );
}
