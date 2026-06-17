"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Search, MapPin, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";
import {
    Heart,
    GitCompare,
    CreditCard,
    MessageSquare,
    ChevronRight,
} from "lucide-react";
import SimpleMenuDropdown from "./SimpleMenuDropdown";
import BrowseByMakeDropdown from "./BrowseByMakeDropdown";

export default function Header() {
    const router = useRouter();

    const [menuOpen, setMenuOpen] = useState(false);
    const [openProfile, setOpenProfile] = useState(false);
    const [openProfiles, setOpenProfiles] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMenuOpens, setIsMenuOpens] = useState(false);
    const isLoggedIn = true; // replace with auth state
    const profileRef = useRef<HTMLDivElement | null>(null);
    const profileRefs = useRef<HTMLDivElement | null>(null);

    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [hoveredIndes, setHoveredIndes] = useState<number | null>(null);
    const menuItems = [
        { label: "All Boats for Sale", href: "/filtereddetailed" },
        { label: "New Boats", href: "/filtereddetailed" },
        { label: "Used Boats", href: "/filtereddetailed" },
        { label: "Featured Boats", href: "/filtereddetailed" },
        { label: "Boat By Type", href: "/filtereddetailed" },
    ];
    const menuItem = [
        { label: "Bayliner", href: "/filtereddetailed" },
        { label: "Boston Whaler", href: "/filtereddetailed" },
        { label: "Chaparral", href: "/filtereddetailed" },
        { label: "Cobalt", href: "/filtereddetailed" },
        { label: "Grady-White", href: "/filtereddetailed" },
        { label: "Jeanneau", href: "/filtereddetailed" },
        { label: "Key West", href: "/filtereddetailed" },
        { label: "MasterCraft", href: "/filtereddetailed" },
        { label: "Regal", href: "/filtereddetailed" },
        { label: "Sea Ray", href: "/filtereddetailed" },
        { label: "Scout", href: "/filtereddetailed" },
        { label: "Yamaha", href: "/filtereddetailed" },
    ];





    const columns = 3;
    const itemsPerColumn = Math.ceil(menuItem.length / columns);
    const menuColumns = Array.from({ length: columns }, (_, i) =>
        menuItem.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn)
    );


    return (
        <header className=" bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-5xl lg:max-w-7xl mx-auto ">
                <div className="flex h-16 items-center justify-between ">

                    {/* Left: Logo */}
                    <div className="flex items-center gap-20">
                        <Link href="/">
                            <img
                                src="https://autoplai.s3.us-east-2.amazonaws.com/1780342287606-Frame (2).svg"
                                alt="Logo"
                                className="cursor-pointer"
                            />
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-9 text-sm text-main">
                            <div className="group">

                                <SimpleMenuDropdown
                                    menuItems={menuItems}
                                />

                            </div>



                            <div className="group">
                                <BrowseByMakeDropdown
                                    menuColumns={menuColumns}
                                    itemsPerColumn={itemsPerColumn}
                                />


                            </div>
                            <NavItem label="Finance" onClick={() => router.push('/finance')} />
                            <NavItem label="About" onClick={() => router.push('/about')} />
                            <NavItem label="Blog & News"
                                onClick={() => router.push('/blog')}

                            />
                            <NavItem label="Dealers" onClick={() => router.push('/dealers')} />
                            <NavItem label="Brokers" onClick={() => router.push('/brokers')} />
                            <Search
                                onClick={() => setIsSearchOpen(true)}

                                className="w-4 h-4 text-[#373D49] fw-light cursor-pointer" />

                        </nav>
                    </div>
                    {isSearchOpen && (
                        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center pt-20">
                            <div className="w-[80%] max-w-4xl bg-white rounded-2xl shadow-lg px-6 py-4 flex items-center gap-4">

                                {/* Search input */}
                                <input
                                    type="text"
                                    placeholder="Search here..."
                                    autoFocus
                                    className="flex-1 outline-none text-gray-600"
                                />

                                {/* Search icon */}
                                <Search className="w-5 h-5 text-gray-500" />

                                {/* Close button */}
                                <button
                                    onClick={() => setIsSearchOpen(false)}
                                    className="w-6 h-6 flex items-center justify-center rounded-full border border-red-500 text-red-500"
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    )}
                    {/* Right Actions */}
                    <div className="flex items-center gap-7">

                        <div className="text-[#373D49] fw-light  hidden md:flex items-center cursor-pointer gap-1  ">
                            <MapPin className="w-4 h-4" />
                            Miami, FL
                        </div>
                        {isLoggedIn ? (
                            // Profile icon + popover
                            <div className="relative" ref={profileRef}>
                                {/* Profile Icon */}
                                <button
                                    onClick={() => setOpenProfile(!openProfile)}
                                    className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200"
                                >
                                    <User className="w-5 h-5 text-main" />
                                </button>

                                {/* Popover */}
                                {openProfile && (
                                    <div className="absolute right-0 mt-3 w-64 bg-gray-200 rounded-xl shadow-lg border border-gray-100 p-4 z-50">
                                        <div className="mb-3">
                                            <p className="text-sm fw-semibold text-blue-900">
                                                Hi, John Doe!
                                            </p>
                                        </div>
                                        <ul className="space-y-4 text-sm text-main">
                                            <li className="flex items-center justify-between cursor-pointer hover:text-blue-700">
                                                <div className="flex items-center gap-2">
                                                    <Link
                                                        href="/saved-boats"
                                                        className="flex items-center gap-2 text-sm text-main hover:text-blue-700"
                                                    >
                                                        <Heart className="w-4 h-4" />
                                                        Saved Boats
                                                    </Link>
                                                </div>
                                                <ChevronRight className="w-4 h-4" />
                                            </li>

                                            <li className="flex items-center justify-between cursor-pointer hover:text-blue-700">
                                                <div className="flex items-center gap-2">
                                                    <Search className="w-4 h-4" />
                                                    <Link href='/savedsearches'>
                                                        Saved Searches
                                                    </Link>
                                                </div>
                                                <ChevronRight className="w-4 h-4" />
                                            </li>

                                            <li className="flex items-center justify-between cursor-pointer hover:text-blue-700">
                                                <div className="flex items-center gap-2">
                                                    <GitCompare className="w-4 h-4" />
                                                    Saved Comparisons
                                                </div>
                                                <ChevronRight className="w-4 h-4" />
                                            </li>

                                            <li className="flex items-center justify-between cursor-pointer hover:text-blue-700">
                                                <div className="flex items-center gap-2">
                                                    <CreditCard className="w-4 h-4" />
                                                    Financing
                                                </div>
                                                <ChevronRight className="w-4 h-4" />
                                            </li>

                                            <li className="flex items-center justify-between cursor-pointer hover:text-blue-700">
                                                <div className="flex items-center gap-2">
                                                    <MessageSquare className="w-4 h-4" />
                                                    Messages
                                                </div>
                                                <ChevronRight className="w-4 h-4" />
                                            </li>
                                        </ul>

                                        {/* <ul className="space-y-2 text-sm text-main">
                                            <li className="flex justify-between items-center cursor-pointer hover:text-blue-700">
                                                Saved Boats <span>›</span>
                                            </li>
                                            <li className="flex justify-between items-center cursor-pointer hover:text-blue-700">
                                                Saved Searches <span>›</span>
                                            </li>
                                            <li className="flex justify-between items-center cursor-pointer hover:text-blue-700">
                                                Saved Comparisons <span>›</span>
                                            </li>
                                            <li className="flex justify-between items-center cursor-pointer hover:text-blue-700">
                                                Financing <span>›</span>
                                            </li>
                                            <li className="flex justify-between items-center cursor-pointer hover:text-blue-700">
                                                Messages <span>›</span>
                                            </li>
                                        </ul> */}

                                        <button className="w-full mt-4 bg-red-500 text-white py-2 rounded-full text-sm"
                                            onClick={() => router.push("/login")}

                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>

                        ) : (
                            <button
                                onClick={() => router.push("/login")}
                                className="hidden md:block bg-blue-900 text-white px-5 py-2 rounded-full"
                            >
                                Sign In
                            </button>
                        )}
                        {/* <button
                        onClick={() => router.push("/login")}
                        className="hidden md:block bg-blue-900 text-white px-5 py-2 rounded-full">
                         Sign In
                        </button> */}

                        {/* Burger Button (mobile only) */}
                        <button
                            className="lg:hidden"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {menuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="lg:hidden bg-white border-t shadow-md">
                    <nav className="flex flex-col p-4 gap-4 text-main">
                        <div className="group">

                            <SimpleMenuDropdown
                                menuItems={menuItems}
                            />

                        </div>
                        <div className="group">
                            <BrowseByMakeDropdown
                                menuColumns={menuColumns}
                                itemsPerColumn={itemsPerColumn}
                            />


                        </div>

                        <NavItem label="Finance" onClick={() => router.push('/finance')} />
                        <NavItem label="About" onClick={() => router.push('/about')} />
                        <NavItem label="Blog & News"
                            onClick={() => router.push('/blog')}

                        />
                        <NavItem label="Dealers" onClick={() => router.push('/dealers')} />
                        <NavItem label="Brokers" onClick={() => router.push('/brokers')} />

                        <div className="flex items-center gap-2 pt-2 border-t">
                            <MapPin className="w-4 h-4" />
                            Miami, FL
                        </div>

                        <button
                            onClick={() => router.push("/login")}
                            className="bg-blue-900 text-white px-5 py-2 rounded-full mt-2 hover:cursor-pointer"
                        >
                            Sign Up
                        </button>
                    </nav>
                </div>
            )}
        </header>
    );
}

type NavItemProps = {
    label: string;
    href?: string;
    onClick?: () => void;
    showIcon?: boolean; // new prop

};

export function NavItem({ label, href, onClick, showIcon }: NavItemProps) {
    const content = (
        <>
            <span>{label}</span>
            {showIcon && <ChevronDown className="w-4 h-4 mt-[2px]" />}
        </>
    );

    if (onClick) {
        return (
            <button
                onClick={onClick}
                className="flex items-center gap-1 fw-light text-[#373D49] hover:text-primary cursor-pointer"
            >
                {content}
            </button>
        );
    }

    if (href) {
        return (
            <Link
                href={href}
                className="flex items-center gap-1 hover:text-primary transition cursor-pointer"
            >
                {content}
            </Link>
        );
    }

    return (
        <div className="flex items-center gap-1 hover:text-primary transition cursor-pointer">
            {content}
        </div>
    );
}