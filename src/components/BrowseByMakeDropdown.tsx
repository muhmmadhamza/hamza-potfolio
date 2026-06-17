import { FC, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { NavItem } from "./Header";

interface MenuItem {
    label: string;
    href?: string;
}

interface BrowseByMakeDropdownProps {
    menuColumns: MenuItem[][];
    itemsPerColumn: number;
}

const BrowseByMakeDropdown: FC<BrowseByMakeDropdownProps> = ({
    menuColumns,
    itemsPerColumn,
}) => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const profileRefis = useRef<HTMLDivElement | null>(null);
    const [openProfile, setOpenProfile] = useState(false);
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                profileRefis.current &&
                !profileRefis.current.contains(event.target as Node)
            ) {
                setOpenProfile(false)
                setIsMenuOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                profileRefis.current &&
                !profileRefis.current.contains(event.target as Node)
            ) {
                setIsMenuOpen(false)
                setOpenProfile(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    return (
        <div className="group relative">
            <NavItem
                label="Browse by Make"
                showIcon
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            />

            <div
                className={`
          absolute  top-10 lg:top-11 left-0 w-[380px] lg:w-[900px] bg-gray-200 shadow-lg 
          border border-gray-100 p-4 z-50 
          transition-all duration-200
          ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
          group-hover:visible group-hover:opacity-100
        `}
                ref={profileRefis}
            >
                <div className="flex flex-col lg:flex-row gap-30">

                    <div className="w-full p-6">
                        {/* Title */}
                        <h3 className="text-primary font-semibold mb-4">
                            Popular Makes
                        </h3>

                        {/* Columns */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {menuColumns.map((column, colIndex) => (
                                <ul key={colIndex} className="space-y-3 text-sm text-gray-700">
                                    {column.map((item, index) => {
                                        const currentIndex = index + colIndex * itemsPerColumn;

                                        return (
                                            <li
                                                key={index}
                                                className="flex items-center justify-between cursor-pointer hover:text-blue-700"
                                                onMouseEnter={() => setHoveredIndex(currentIndex)}
                                                onMouseLeave={() => setHoveredIndex(null)}
                                            >
                                                {item.href ? (
                                                    <Link href={item.href} className="flex items-center gap-2 hover:text-primary">{item.label}</Link>
                                                ) : (
                                                    <span>{item.label}</span>
                                                )}

                                                <ChevronRight
                                                    className={`transition-all ${hoveredIndex === currentIndex
                                                        ? "bg-[#1B3E8C] text-white rounded-xl p-1 w-5 h-5"
                                                        : "bg-transparent text-[#373D49] w-4 h-4"
                                                        }`}
                                                />
                                            </li>
                                        );
                                    })}
                                </ul>
                            ))}
                        </div>

                        {/* Bottom link */}
                        <div className="mt-6">
                            <Link
                                href="/all-makes"
                                className="text-primary text-sm font-medium hover:underline"
                            >
                                View All Makes
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrowseByMakeDropdown;
