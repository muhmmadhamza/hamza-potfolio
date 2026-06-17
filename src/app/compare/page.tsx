// import React from "react";

// const boats = [
//   {
//     name: "2023 Sea Ray Sundancer 320",
//     length: 377,
//     price: "$185,600,000",
//     modelName: "Sundancer",
//     year: 2003,
//     make: "Lurssen",
//     engineMake: "Wartsila",
//     engineModel: "12V26",
//     fuelCapacity: 104348,
//     fuelType: "diesel",
//     waterCapacity: 39943,
//     speed: "18 kn",
//     beam: "56' 5\"",
//     draft: "15' 3\"",
//     location: "Limassol, Cyprus",
//   },
//   {
//     name: "2023 Sea Ray Sundancer 320",
//     length: 377,
//     price: "$185,600,000",
//     modelName: "Sundancer",
//     year: 2010,
//     make: "Custom",
//     engineMake: "MTU",
//     engineModel: "12V26",
//     fuelCapacity: 104348,
//     fuelType: "-",
//     waterCapacity: "-",
//     speed: "16.8 kilometers per hour",
//     beam: "56' 5\"",
//     draft: "15' 3\"",
//     location: "Limassol, Cyprus",
//   },
//   {
//     name: "2023 Sea Ray Sundancer 320",
//     length: 377,
//     price: "$185,600,000",
//     modelName: "Sundancer",
//     year: 2007,
//     make: "Oceanco",
//     engineMake: "MTU",
//     engineModel: "12V26",
//     fuelCapacity: 104348,
//     fuelType: "-",
//     waterCapacity: 39943,
//     speed: "15 kilometers per hour",
//     beam: "56' 5\"",
//     draft: "15' 3\"",
//     location: "Limassol, Cyprus",
//   },
// ];

// const specLabels = {
//   length: "Length",
//   price: "Price",
//   modelName: "Name",
//   year: "Year",
//   make: "Make",
//   engineMake: "Engine Make",
//   engineModel: "Engine Model",
//   fuelCapacity: "Fuel Capacity",
//   fuelType: "Fuel Type",
//   waterCapacity: "Water Capacity",
//   speed: "Speed",
//   beam: "Beam",
//   draft: "Draft",
//   location: "Location",
// };
// // const specLabels: {
// //     length: string;
// //     price: string;
// //     modelName: string;
// //     year: string;
// //     make: string;
// //     engineMake: string;
// //     engineModel: string;
// //     fuelCapacity: string;
// //     fuelType: string;
// //     waterCapacity: string;
// //     speed: string;
// //     beam: string;
// //     draft: string;
// //     location: string;
// // }
// const ComparisonTable = () => {
//   return (
//     <div className="overflow-x-auto p-4">
//       <div className="flex space-x-4 min-w-max">
//         {boats.map((boat, idx) => (
//           <div
//             key={idx}
//             className="relative border rounded-lg shadow-lg min-w-[280px] bg-white"
//           >
//             {/* Remove button */}
//             <button className="absolute top-2 right-2 text-red-500 text-lg hover:text-red-700">
//               &times;
//             </button>

//             {/* Boat name */}
//             <div className="p-4 border-b font-semibold text-center text-gray-800">
//               {boat.name}
//             </div>

//             {/* Specifications */}
//             <div className="p-4">
//               {Object.entries(boat)
//                 .filter(([key]) => key !== "name")
//                 .map(([key, value]) => (
//                   <div
//                     key={key}
//                     className="flex justify-between border-b py-1 text-sm"
//                   >
//                     <span className="text-gray-500">{specLabels[key as keyof typeof specLabels]}</span>
//                     <span className="font-medium text-gray-700">{value}</span>
//                   </div>
//                 ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ComparisonTable;


// import React from "react";

// const boats = [
//   {
//     name: "2023 Sea Ray Sundancer 320",
//     length: 377,
//     price: "$185,600,000",
//     modelName: "Sundancer",
//     year: 2003,
//     make: "Lurssen",
//     engineMake: "Wartsila",
//     engineModel: "12V26",
//     fuelCapacity: 104348,
//     fuelType: "diesel",
//     waterCapacity: 39943,
//     speed: "18 kn",
//     beam: "56' 5\"",
//     draft: "15' 3\"",
//     location: "Limassol, Cyprus",
//   },
//   {
//     name: "2023 Sea Ray Sundancer 320",
//     length: 377,
//     price: "$185,600,000",
//     modelName: "Sundancer",
//     year: 2010,
//     make: "Custom",
//     engineMake: "MTU",
//     engineModel: "12V26",
//     fuelCapacity: 104348,
//     fuelType: "-",
//     waterCapacity: "-",
//     speed: "16.8 kilometers per hour",
//     beam: "56' 5\"",
//     draft: "15' 3\"",
//     location: "Limassol, Cyprus",
//   },
//   {
//     name: "2023 Sea Ray Sundancer 320",
//     length: 377,
//     price: "$185,600,000",
//     modelName: "Sundancer",
//     year: 2007,
//     make: "Oceanco",
//     engineMake: "MTU",
//     engineModel: "12V26",
//     fuelCapacity: 104348,
//     fuelType: "-",
//     waterCapacity: 39943,
//     speed: "15 kilometers per hour",
//     beam: "56' 5\"",
//     draft: "15' 3\"",
//     location: "Limassol, Cyprus",
//   },
// ];

// const specLabels = {
//   length: "Length",
//   price: "Price",
//   modelName: "Name",
//   year: "Year",
//   make: "Make",
//   engineMake: "Engine Make",
//   engineModel: "Engine Model",
//   fuelCapacity: "Fuel Capacity",
//   fuelType: "Fuel Type",
//   waterCapacity: "Water Capacity",
//   speed: "Speed",
//   beam: "Beam",
//   draft: "Draft",
//   location: "Location",
// };

// const ComparisonTable = () => {
//   const specs = Object.keys(specLabels) as (keyof typeof specLabels)[];

//   return (
//     <div className="overflow-x-auto p-4">
//       <table className="min-w-full border border-gray-300 text-left">
//         <thead>
//           <tr className="bg-gray-100">
//             <th className="border p-2">Specification</th>
//             {boats.map((boat, idx) => (
//               <th key={idx} className="border p-2 text-center">
//                 {boat.name}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody>
//           {specs.map((spec) => (
//             <tr key={spec} className="even:bg-gray-50">
//               <td className="border p-2 font-medium">{specLabels[spec]}</td>
//               {boats.map((boat, idx) => (
//                 <td key={idx} className="border p-2 text-center">
//                   {boat[spec as keyof typeof boat]}
//                 </td>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ComparisonTable;





import React from "react";

const boats = [
  {
    name: "2023 Sea Ray Sundancer 320",
    length: 377,
    price: "$185,600,000",
    modelName: "Sundancer",
    year: 2003,
    make: "Lurssen",
    engineMake: "Wartsila",
    engineModel: "12V26",
    fuelCapacity: 104348,
    fuelType: "diesel",
    waterCapacity: 39943,
    speed: "18 kn",
    beam: "56' 5\"",
    draft: "15' 3\"",
    location: "Limassol, Cyprus",
  },
  {
    name: "2023 Sea Ray Sundancer 320",
    length: 377,
    price: "$185,600,000",
    modelName: "Sundancer",
    year: 2010,
    make: "Custom",
    engineMake: "MTU",
    engineModel: "12V26",
    fuelCapacity: 104348,
    fuelType: "-",
    waterCapacity: "-",
    speed: "16.8 kilometers per hour",
    beam: "56' 5\"",
    draft: "15' 3\"",
    location: "Limassol, Cyprus",
  },
  {
    name: "2023 Sea Ray Sundancer 320",
    length: 377,
    price: "$185,600,000",
    modelName: "Sundancer",
    year: 2007,
    make: "Oceanco",
    engineMake: "MTU",
    engineModel: "12V26",
    fuelCapacity: 104348,
    fuelType: "-",
    waterCapacity: 39943,
    speed: "15 kilometers per hour",
    beam: "56' 5\"",
    draft: "15' 3\"",
    location: "Limassol, Cyprus",
  },
];

const specLabels = {
  length: "Length",
  price: "Price",
  modelName: "Name",
  year: "Year",
  make: "Make",
  engineMake: "Engine Make",
  engineModel: "Engine Model",
  fuelCapacity: "Fuel Capacity",
  fuelType: "Fuel Type",
  waterCapacity: "Water Capacity",
  speed: "Speed",
  beam: "Beam",
  draft: "Draft",
  location: "Location",
};

const ComparisonTable = () => {
  const specs = Object.keys(specLabels) as (keyof typeof specLabels)[];

  return (
    <div className="overflow-x-auto max-w-5xl lg:max-w-7xl mx-auto  py-15">

      {/* Boat names on top */}
      <div className="flex justify-around  mb-4 ">
        <div className="flex space-x-4 mt-2">
          <img
            src={'https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-1171276498.png '}
            alt={'alt'}
            className="w-8 h-8 object-cover rounded-l-lg"
          />     <img
            src={'https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-1171276497.png'}
            alt={'alt'}
            className="w-8 h-8 object-cover rounded-l-lg"
          />
        </div>
        {boats.map((boat, idx) => (
          <div
            key={idx}
            className="min-w-[200px] px-2 py-4 text-center font-semibold text-gray-800 bg-[#F6F6F6]  rounded "
          >
            {boat.name}
          </div>
        ))}
      </div>

      {/* Table with specs */}
      <div className="overflow-hidden rounded-lg border border-gray-200">

  <table className="min-w-full ">

        <tbody>
          {specs.map((spec) => (
            <tr key={spec} >
              <td className="border-b p-3 font-medium text-gray-600">
                {specLabels[spec]}
              </td>
              {boats.map((boat, idx) => (
                <td
                  key={idx}
                  className="border-b p-3 text-center text-gray-700 font-normal"
                >
                  {boat[spec as keyof typeof boat]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
};

export default ComparisonTable;

