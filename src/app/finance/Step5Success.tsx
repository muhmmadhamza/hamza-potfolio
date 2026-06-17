import { Check } from "lucide-react";

export default function Step5Success() {
  return (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-md px-8 py-10 text-center max-w-md w-full">
        {/* Check Icon */}
        <div className="w-14 h-14 mx-auto rounded-full bg-[#1E3A8A] flex items-center justify-center mb-4">
          <Check className="text-white" size={28} />
        </div>

        {/* Title */}
        <h2 className="text-lg fw-semibold text-[#1E3A8A] mb-2">
          Application Submitted Successfully
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-6">
          Your financing request has been sent to trusted dealers near you.
          A dealer may contact you shortly with next steps.
        </p>

        {/* Button */}
        <button className="bg-[#1E3A8A] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#16306f] transition">
          Browse Boats Near Me
        </button>
      </div>
    </div>
  );
}
