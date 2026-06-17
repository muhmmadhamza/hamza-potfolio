export default function Step4Review({
    back,
    next,
}: {
    back: () => void;
    next: () => void;

}) {
    return (
        <>
            {/* Personal Info */}
            <SectionTitle title="Personal Information..." />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Input label="First Name" placeholder="Enter first name" />
                <Input label="Last Name" placeholder="Enter last name" />
                <Input label="Email" placeholder="Enter email address" />
                <Input label="Phone" placeholder="Enter phone number" />
                <Input label="Zip Code" placeholder="Enter zip code" />
            </div>

            <Divider />

            {/* Boat & Budget */}
            <SectionTitle title="Boat & Budget Details..." />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <CurrencyInput label="Boat Price" />
                <CurrencyInput label="Down Payment" />

                <SelectField
                    label="Loan Term (Months)"
                    placeholder="Select"
                    options={["24", "36", "48", "60", "72", "84"]}
                />
            </div>

            <Divider />

            {/* Financial Info */}
            <SectionTitle title="Financial Information..." />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <SelectField
                    label="Employment Status"
                    placeholder="Select"
                    options={["Employed", "Self Employed", "Unemployed", "Retired"]}
                />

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

                <SelectField
                    label="Housing Status"
                    placeholder="Select"
                    options={["Rent", "Own", "Living with family"]}
                />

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

            {/* Consent */}
            <div className="flex items-center gap-2 mb-6">
                <input type="checkbox" className="accent-[#1E3A8A]" />
                <label className="text-sm text-main">
                    I agree to the Privacy Notice
                </label>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
                {/* <button
          onClick={back}
          className="w-1/2 border border-gray-300 py-3 rounded-full"
        >
          Back
        </button> */}

                <button className="w-full bg-[#1E3A8A] text-white py-3 rounded-full"
                    onClick={next}

                >
                    Submit Financing Request
                </button>
            </div>

            {/* Footer */}
            <p className="text-xs text-gray-400 text-center mt-3">
                By submitting, you authorize BoatsForSaleNearMe.com and its partners
                to contact you regarding financing options.
            </p>
        </>
    );
}

/* ---------- Small reusable pieces ---------- */

function SectionTitle({ title }: { title: string }) {
    return (
        <h2 className="text-sm fw-semibold text-main mb-4">
            {title}
        </h2>
    );
}

function Divider() {
    return <div className="border-t border-gray-200 my-4" />;
}

function Input({
    label,
    placeholder,
}: {
    label: string;
    placeholder: string;
}) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-600">{label}</label>
            <input
                type="text"
                placeholder={placeholder}
                className="mt-1 w-full rounded-md bg-[#F6F6F6] px-3 py-2 text-sm focus:outline-none"
            />
        </div>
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
                    className="h-10 pl-7 pr-3 rounded-md bg-[#F6F6F6] text-sm w-full"
                />
            </div>
        </div>
    );
}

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
