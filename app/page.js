"use client"
import React from 'react';
import { Headphones, ArrowRight } from "lucide-react";
import SupportCard from '@/Components/SupportCard';
import RequirementSelector from '@/Components/RequirementSelector';
import CoreOfferings from '@/Components/CoreOfferings';
import { useRouter } from "next/navigation";

const Home = () => {
    const router = useRouter();

    const onNavigate = (path) => {
        router.push(`/${path}`);
    };

    return (
        <>
            <div className=' max-w-360 px-5 lg:px-25 mx-auto'>
                {/* Crisp White Hero with Subtle Dot Grid & Warm Yellow Highlights */}
                <div
                    className=" bg-white py-14 sm:py-22"
                    style={{
                        backgroundImage: "radial-gradient(#E5E7EB 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                    }}
                >
                    <div>
                        {/* Dual-Mode Availability Pill */}
                        <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-yellow-300 bg-[#FFFBEB] px-5 py-1.5 text-[10px] sm:text-xs font-bold text-gray-900 shadow-2xs">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                            </span>
                            <span>Online Remote &amp; Onsite Engineer Support Available</span>
                        </div>

                        <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl lg:leading-[1.12]">
                            Complete{" "}
                            <span className="relative inline-block px-2">
                                <span
                                    className="absolute inset-x-0 bottom-1.5 z-0 h-4 bg-yellow-300 sm:bottom-2 sm:h-5"
                                    aria-hidden="true"
                                ></span>
                                <span className="relative z-10">Tally &amp; BUSY</span>
                            </span>{" "}
                            Software, IT Hardware &amp; Networking Solutions.
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
                            End-to-end sales and technical support for{" "}
                            <strong className="font-semibold text-gray-900">
                                Tally, BUSY, Laptops, Desktops, Printers, and Office Networking
                            </strong>
                            {' '}backed by flexible Independent (On-Demand) visits and Annual
                            Maintenance Contracts (AMC).
                        </p>

                        {/* Primary & Secondary Action Buttons */}
                        <div className="mt-8 flex flex-wrap items-center gap-4">
                            <button
                                onClick={() => onNavigate("contact")}
                                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-sm font-extrabold text-gray-900 shadow-2xs transition hover:bg-yellow-300 cursor-pointer"
                            >
                                <Headphones className="h-4 w-4" />
                                Book Online / Onsite Support
                            </button>

                            <button
                                onClick={() => onNavigate("support-plans")}
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-bold text-gray-900 transition hover:border-gray-900 hover:bg-gray-50 cursor-pointer"
                            >
                                Compare AMC vs. On-Demand
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                    <SupportCard />
                </div>
            </div>
            <RequirementSelector />
            <CoreOfferings />
        </>
    )
}

export default Home;      