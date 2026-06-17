export default function Step3Financial({
  next,
  back,
}: {
  next: () => void;
  back: () => void;
}) {
  return (
    <>
      <h2 className="text-sm fw-semibold text-main mb-4">
        Financial Information...
      </h2>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Employment Status */}
        <SelectField
          label="Employment Status"
          placeholder="Select"
          options={["Employed", "Self Employed", "Unemployed", "Retired"]}
        />

        {/* Monthly Income */}
        <SelectField
          label="Monthly Income"
          placeholder="Select"
          options={[
            "$1,000 - $2,000",
            "$2,000 - $4,000",
            "$4,000 - $6,000",
            "$6,000+",
          ]}
        />

        {/* Housing Status */}
        <SelectField
          label="Housing Status"
          placeholder="Select"
          options={["Rent", "Own", "Living with family"]}
        />

        {/* Time at Residence */}
        <SelectField
          label="Time at Current Residence"
          placeholder="Select duration"
          options={[
            "Less than 6 months",
            "6 months - 1 year",
            "1 - 2 years",
            "2+ years",
          ]}
        />
      </div>

      {/* Buttons */}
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

      {/* Footer */}
      <p className="text-xs text-gray-400 text-center mt-3">
        Your information is shared only with relevant dealers and financing
        partners.
      </p>
    </>
  );
}

/* Reusable Select Field */
function SelectField({
  label,
  placeholder,
  options,
}: {
  label: string;
  placeholder: string;
  options: string[];
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-600">{label}</label>
      <select className="h-10 px-3 rounded-md bg-[#F6F6F6] text-sm">
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
