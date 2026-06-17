export default function Step2BoatBudget({
  next,
  back,
}: {
  next: () => void;
  back: () => void;
}) {
  return (
    <>
      <h2 className="text-sm fw-semibold text-main mb-4">
        Boat & Budget Details...
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <CurrencyInput label="Boat Price" />
        <CurrencyInput label="Down Payment" />

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-600">
            Loan Term (Months)
          </label>
          <select className="h-10 px-3 rounded-md bg-[#F6F6F6] text-sm">
            <option>Select</option>
            <option>24</option>
            <option>36</option>
            <option>48</option>
            <option>60</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        {/* <button
          onClick={back}
          className="w-1/2 border border-gray-300 py-3 rounded-full"
        >
          Back
        </button> */}

        <button
          onClick={next}
          className="w-full bg-[#1E3A8A] text-white py-3 rounded-full"
        >
          Continue
        </button>
      </div>

      <p className="text-xs text-gray-400 text-center mt-3">
        Your information is shared only with relevant dealers and financing
        partners.
      </p>
    </>
  );
}

function CurrencyInput({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-600">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          $
        </span>
        <input
          type="text"
          className="h-10 pl-7 pr-3 rounded-md border border-gray-200 bg-gray-50 text-sm w-full"
        />
      </div>
    </div>
  );
}
