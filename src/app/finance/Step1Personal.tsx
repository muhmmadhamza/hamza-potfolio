import Input from "./Input";

export default function Step1Personal({ next }: { next: () => void }) {
  return (
    <>
      <h2 className="text-sm fw-semibold text-main mb-4">
        Personal Information...
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input label="First Name" placeholder="Enter first name" />
        <Input label="Last Name" placeholder="Enter last name" />
        <Input label="Email" placeholder="Enter email address" />
        <Input label="Phone" placeholder="Enter phone number" />
        <Input label="Zip Code" placeholder="Enter zip code" />
      </div>

      <button
        onClick={next}
        className="w-full mt-6 bg-[#1E3A8A] text-white py-3 rounded-full font-medium hover:bg-[#16306f] transition"
      >
        Continue
      </button>

      <p className="text-xs text-gray-400 text-center mt-3">
        Your information is shared only with relevant dealers and financing
        partners.
      </p>
    </>
  );
}
