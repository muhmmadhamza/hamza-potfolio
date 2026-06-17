// type ColorBoxProps = {
//     color: string; // HEX or Tailwind color
//     label?: string; // Optional name of color
//     size?: number; // size in px
// };

// export default function ColorBox({ color, label, size = 40 }: ColorBoxProps) {
//     return (
//         <div className="flex flex-col items-center gap-2">
//             <div
//                 className="rounded-lg border border-gray-300"
//                 style={{
//                     backgroundColor: color,
//                     width: size,
//                     height: size,
//                 }}
//             ></div>
//             {label && <span className="text-sm text-main">{label}</span>}
//         </div>
//     );
// }


type ButtonProps = {
    children: React.ReactNode;
    onClick?: () => void;
    color?: string; // Tailwind bg color
    size?: "sm" | "md" | "lg";
    rounded?: "sm" | "md" | "full";
};

export default function Button({
    children,
    onClick,
    color = "bg-blue-700",
    size = "md",
    rounded = "full",
}: ButtonProps) {
    const sizeClasses =
        size === "sm"
            ? "px-3 py-1 text-sm"
            : size === "lg"
            ? "px-6 py-3 text-lg"
            : "px-5 py-2 text-sm";

    const roundedClasses =
        rounded === "sm" ? "rounded-sm" : rounded === "md" ? "rounded-md" : "rounded-full";

    return (
        <button
            onClick={onClick}
            className={`${color} hover:brightness-90 text-white ${sizeClasses} ${roundedClasses} font-medium transition`}
        >
            {children}
        </button>
    );
}
