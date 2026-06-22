import React from "react";
import { Link } from "react-router-dom";
import logo from '../../assets/logo.png'; 

function Footer() {
    return (
        <footer className="bg-gray-800 text-gray-200 border-t border-gray-700 py-12">
            <div className="mx-auto max-w-7xl px-4">
                <div className="flex flex-wrap -mx-6">
                    {/* Logo & Copyright */}
                    <div className="w-full p-6 md:w-1/2 lg:w-5/12">
                        <div className="flex flex-col h-full justify-between">
                            <div className="mb-6 inline-flex items-center">
                                <img
                                    src={logo}
                                    alt="Logo"
                                    style={{ width: '70px', height: 'auto' }}
                                />
                            </div>
                            <p className="text-sm text-gray-400">
                                &copy; 2023 DevUI. All Rights Reserved.
                            </p>
                        </div>
                    </div>

                    {/* Company Links */}
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <h3 className="mb-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
                            Company
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Features
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Affiliate Program
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Press Kit
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <h3 className="mb-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
                            Support
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Account
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Help
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Customer Support
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div className="w-full p-6 md:w-1/2 lg:w-3/12">
                        <h3 className="mb-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
                            Legals
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-base font-medium hover:text-white transition-colors duration-200"
                                >
                                    Licensing
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
