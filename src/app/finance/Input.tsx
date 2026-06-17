import React from "react";

export default function Input({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-lightgray fw-light">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="mt-1 w-full text-lightthin rounded-md bg-[#F6F6F6] px-3 py-2 text-sm focus:outline-none"
      />
    </div>
  );
}
