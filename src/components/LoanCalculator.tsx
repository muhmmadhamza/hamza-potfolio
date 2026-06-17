"use client";

import { useState } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function LoanCalculator() {
    const [loanType, setLoanType] = useState("");
    const [year, setYear] = useState("");
    const [price, setPrice] = useState(0);
    const [down, setDown] = useState(0);
    const [months, setMonths] = useState(60);
    const rate = 0.05;

    const calculateLoan = () => {
        const loanAmount = price - down;
        if (!loanAmount || !months) return 0;
        return ((loanAmount * (1 + rate)) / months).toFixed(0);
    };

    const loanAmount = price - down;

    return (
        <div className="max-w-4xl mx-auto  p-8 rounded-xl  space-y-6">

            {/* Row 1 */}
            <div className="grid md:grid-cols-2 gap-6">

                {/* Loan Type */}
                <div>
                    <label className="text-sm text-gray-600">Loan Type</label>
                    <Select onValueChange={setLoanType}>
                        <SelectTrigger className="w-full mt-2 bg-gray-100 rounded-md border-0 focus:ring-0">
                            <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="auto">Auto Loan</SelectItem>
                            <SelectItem value="home">Home Loan</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Year */}
                <div>
                    <label className="text-sm text-gray-600">Year</label>
                    <Select onValueChange={setYear}>
                        <SelectTrigger className="w-full mt-2 bg-gray-100 rounded-md border-0 focus:ring-0">
                            <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="2024">2024</SelectItem>
                            <SelectItem value="2025">2025</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Row 2 */}
            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label className="text-sm text-gray-600">Purchase Price</label>
                    <input
                        type="number"
                        placeholder="$ 0"
                        className="w-full mt-2 bg-gray-100 rounded-lg p-3 outline-none border-0"
                        onChange={(e) => setPrice(Number(e.target.value))}
                    />
                </div>

                <div>
                    <label className="text-sm text-gray-600">Down Payment</label>
                    <input
                        type="number"
                        placeholder="$ 0"
                        className="w-full mt-2 bg-gray-100 rounded-lg p-3 outline-none border-0"
                        onChange={(e) => setDown(Number(e.target.value))}
                    />
                </div>
            </div>

            {/* Row 3 */}
            <div className="grid md:grid-cols-2 gap-6 items-end">
                <div>
                    <label className="text-sm text-gray-600">Loan Term (Months)</label>
                    <input
                        type="number"
                        placeholder="0"
                        className="w-full mt-2 bg-gray-100 rounded-lg p-3 outline-none border-0"
                        onChange={(e) => setMonths(Number(e.target.value))}
                    />
                </div>

                <button className="w-full bg-[#24478F] text-white py-3 rounded-full font-medium hover:opacity-90 transition">
                    Calculate
                </button>
            </div>

            {/* Result Section */}
            <div className="bg-[#BFC7D9] rounded-xl p-10 text-center space-y-4">
                <p className="text-gray-700 text-lg">
                    Here is what your monthly payment might look like:
                </p>

                <h2 className="text-5xl font-bold text-[#24478F]">
                    ${calculateLoan()}
                </h2>

                <p className="uppercase text-gray-700 tracking-wide">
                    Total Loan Amount ${loanAmount || 0}
                </p>
            </div>
        </div>
    );
}
