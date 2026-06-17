'use client';
import React, { useState } from "react";
import { Facebook, Instagram, Youtube, X, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    const [email, setEmail] = useState("");

    return (
        <footer className="w-full bg-[#0B1F44] text-gray-300">
            <div className="max-w-5xl lg:max-w-7xl mx-auto  py-12">
                {/* Top grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm fw-semibold text-white mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-2 text-sm text-soft-blue fw-light">
                            <li>

                                <Link href="/filtereddetailed" className="hover:text-primary transition cursor-pointer">
                                    Boat for Sale
                                </Link>
                            </li>
                            <li>
                                <Link href="/finance" className="hover:text-primary transition cursor-pointer">
                                    Finance
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="hover:text-primary transition cursor-pointer">
                                    Blog & News
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-sm fw-semibold text-white mb-4">
                            Resources
                        </h4>
                        <ul className="space-y-2 text-sm text-soft-blue fw-light">
                            <li>
                                <Link href="/about" className="hover:text-primary transition cursor-pointer">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/dealers" className="hover:text-primary transition cursor-pointer">

                                    Dealers                                </Link>
                            </li>

                            <li>
                                <Link href="/brokers" className="hover:text-primary transition cursor-pointer">
                                    Brokers
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Help */}
                    <div>
                        <h4 className="text-sm fw-semibold text-white mb-4">
                            Help
                        </h4>

                        <ul className="space-y-2 text-sm text-soft-blue fw-light">
                            <li>
                                <Link href="/support" className="hover:text-primary transition cursor-pointer">
                                    Customer Support
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="hover:text-primary transition cursor-pointer">
                                    Terms & Conditions
                                </Link>
                            </li>

                            <li>
                                <Link href="/privacy" className="hover:text-primary transition cursor-pointer">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Email box */}
                    <div>
                        <h4 className="text-sm fw-semibold text-white mb-4">
                            Get in Touch!
                        </h4>

                        <div className="flex items-center bg-[#D1D8E8] rounded-full overflow-hidden">
                            <input
                                type="email"
                                placeholder="Enter your email..."
                                value={email} // binds state to input
                                onChange={(e) => setEmail(e.target.value)} // updates state on typing
                                className="px-4 py-2 w-full bg-[#D1D8E8] text-sm text-primary outline-none placeholder:text-soft-blues placeholder:opacity-60"
                            />

                            <button className="bg-primary p-2 m-1 rounded-full">
                                <ArrowRight className="w-4 h-4 text-white" />

                            </button>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-m fw-regular">
                        <span className="text-soft-blue "> © Copyright 2025 ,</span> <span className="text-white">BFS near you.</span> <span className="text-soft-blue">All Rights Reserved.</span>
                    </p>

                    {/* Social icons */}
                    <div className="flex items-center gap-4">
                        <Facebook className="w-4 h-4" />
                        <Instagram className="w-4 h-4" />
                        <Youtube className="w-4 h-4" />
                        <X className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
