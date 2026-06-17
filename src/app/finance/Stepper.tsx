import React from "react";
import { ChevronLeft, Check } from "lucide-react";

export default function Stepper({
  step,
  back,
}: {
  step: number;
  back: () => void;
}) {
  const steps = [
    "Personal Info",
    "Boat & Budget",
    "Financial Info",
    "Review & Consent",
  ];

  return (
    <div className="mb-6">
      <div className="flex items-center gap-4">
        {/* Back Button (hide on step 1) */}
        {step > 1 && (
          <button
            onClick={back}
            className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100"
          >
            <ChevronLeft size={16} />
          </button>
        )}

        {/* Stepper */}
        <div className="flex items-center w-full">
          {steps.map((label, index) => {
            const stepNumber = index + 1;
            const active = stepNumber === step;
            const completed = stepNumber < step;

            return (
              <div key={label} className="flex items-center w-full">
                {/* Dot or Check */}
                <div className="flex items-center gap-2">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-white ${
                      active || completed
                        ? "bg-[#1E3A8A]"
                        : "bg-gray-300"
                    }`}
                  >
                    {completed ? <Check size={12} /> : null}
                  </div>

                  <span
                    className={`text-sm ${
                      active
                        ? "text-gray-800 font-medium"
                        : "text-gray-500"
                    }`}
                  >
                    {label}
                  </span>
                </div>

                {/* Line */}
                {index !== steps.length - 1 && (
                  <div
                    className={`flex-1 h-[1px] mx-3 ${
                      completed ? "bg-[#1E3A8A]" : "bg-gray-300"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="border-t border-gray-200 mt-4" />
    </div>
  );
}


// import { ChevronLeft } from "lucide-react";
// import React from "react";

// export default function Stepper({
//   step,
//   back,
// }: {
//   step: number;
//   back: () => void;
// }) {
//   const steps = [
//     "Personal Info",
//     "Boat & Budget",
//     "Financial Info",
//     "Review & Consent",
//   ];

//   return (
//     <div className="mb-6">
//       <div className="flex items-center gap-4">
//         {/* Back Button (hide on step 1) */}
//         {step > 1 && (
//           <button
//             onClick={back}
//             className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100"
//           >
//             <ChevronLeft size={16} />
//           </button>
//         )}

//         {/* Stepper */}
//         <div className="flex items-center w-full">
//           {steps.map((label, index) => {
//             const stepNumber = index + 1;
//             const active = stepNumber === step;
//             const completed = stepNumber < step;

//             return (
//               <div key={label} className="flex items-center w-full">
//                 {/* Dot */}
//                 <div className="flex items-center gap-2">
//                   <div
//                     className={`w-3 h-3 rounded-full ${
//                       active || completed
//                         ? "bg-[#1E3A8A]"
//                         : "bg-gray-300"
//                     }`}
//                   />
//                   <span
//                     className={`text-sm ${
//                       active
//                         ? "text-gray-800 font-medium"
//                         : "text-gray-500"
//                     }`}
//                   >
//                     {label}
//                   </span>
//                 </div>

//                 {/* Line */}
//                 {index !== steps.length - 1 && (
//                   <div className="flex-1 h-[1px] bg-gray-300 mx-3" />
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Bottom divider */}
//       <div className="border-t border-gray-200 mt-4" />
//     </div>
//   );
// }

// function Step({ label, active }: { label: string; active?: boolean }) {
//   return (
//     <div className="flex items-center gap-2">
//       <div
//         className={`w-3 h-3 rounded-full ${
//           active ? "bg-[#1E3A8A]" : "bg-gray-300"
//         }`}
//       />
//       <span className={active ? "text-gray-800 font-medium" : ""}>
//         {label}
//       </span>
//     </div>
//   );
// }
