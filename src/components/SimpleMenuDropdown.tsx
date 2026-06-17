import { FC, useState, RefObject, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { NavItem } from "./Header";

interface MenuItem {
    label: string;
    href?: string;
}

interface SimpleMenuDropdownProps {
    menuItems: MenuItem[];

}

const SimpleMenuDropdown: FC<SimpleMenuDropdownProps> = ({
    menuItems,

}) => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const profileRef = useRef<HTMLDivElement>(null);
    const [openProfile, setOpenProfile] = useState(false);
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target as Node)
            ) {
                setOpenProfile(false);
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
                profileRef.current &&
                !profileRef.current.contains(event.target as Node)
            ) {
                setOpenProfile(false);

                setIsMenuOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    return (
        <div className="group relative">
            {/* Trigger (customize as needed) */}
            <NavItem
                label="Shop Boats"
                showIcon
                onClick={() => setIsMenuOpen((prev) => !prev)}
            />

            <div
                className={`
          absolute top-10 lg:top-11 left-[-32px] w-64 bg-gray-200 shadow-lg 
          border border-gray-100 p-4 z-50 
          transition-all duration-200
          ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
          group-hover:visible group-hover:opacity-100
        `}
                ref={profileRef}
            >
                <ul className="space-y-4 text-sm text-main">
                    {menuItems.map((item, index) => (
                        <li
                            key={index}
                            className="flex items-center justify-between cursor-pointer fw-light"
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {item.href ? (
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-2 hover:text-primary"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <div className="flex items-center gap-2 hover:text-primary">
                                    {item.label}
                                </div>
                            )}

                            <ChevronRight
                                className={`${hoveredIndex === index
                                    ? "bg-[#1B3E8C] text-white rounded-xl p-1 w-5 h-5"
                                    : "bg-transparent text-[#373D49] w-4 h-4"
                                    }`}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default SimpleMenuDropdown;
