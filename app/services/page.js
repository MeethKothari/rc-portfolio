"use client"
import React, { useState } from "react";
import SectionHeading from "@/Components/SectionHeading";
import ServiceCard from "@/Components/ServiceCard";
import { SlidersHorizontal, ArrowRight } from 'lucide-react';
import { CORE_SERVICES } from "@/data/content";

function ServicesPage({ onBookService, onNavigate }) {
    const [selectedFilter, setSelectedFilter] = useState("all");

    const filters = [
        { id: "all", label: "All Divisions (5)" },
        { id: "software", label: "Tally & BUSY Software" },
        { id: "hardware", label: "Laptops, Desktops & Printers" },
        { id: "networking", label: "Networking" },
    ];

    const visibleServices = 
        selectedFilter === "all" ? CORE_SERVICES : CORE_SERVICES.filter((s) => s.filterKey === selectedFilter);

    return (
        <div className="bg-white py-14 sm:py-20">
            <div className="mx-auto max-w-360 px-5 lg:px-25 ">
                <SectionHeading
                    eyebrow="Sales & Technical Service"
                    title="Accounting Software, Hardware & Networking"
                    subtitle="End-to-end product supply, installation, upgrades, and repair services—available via Independent call-out or Annual Maintenance Contract."
                />

                {/* Category Filter Pills */}
                <div className="mt-8 flex flex-wrap items-center gap-2.5">
                    <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase">
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        Filter:
                    </span>
                    {filters.map((filter) => {
                        const active = selectedFilter === filter.id;
                        return (
                            <button
                                key={filter.id}
                                type="button"
                                onClick={() => setSelectedFilter(filter.id)}
                                className={`rounded-lg px-4 py-2 text-xs font-bold transition ${active
                                        ? "bg-yellow-400 text-gray-900 shadow-2xs"
                                        : "border border-gray-200 bg-white text-gray-700 hover:border-yellow-400"
                                    }`}
                            >
                                {filter.label}
                            </button>
                        );
                    })}
                </div>

                {/* Service Cards Grid */}
                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {visibleServices.map((service) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            onBookService={onBookService}
                        />
                    ))}
                </div>

                {/* Bottom AMC Cross-Sell Banner */}
                <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-yellow-300 bg-[#FFFBEB] p-8 sm:flex-row sm:items-center">
                    <div>
                        <span className="inline-block rounded bg-yellow-300 px-2.5 py-0.5 text-xs font-extrabold text-gray-900 uppercase">
                            Complete Office Coverage
                        </span>
                        <h3 className="mt-2 text-xl font-extrabold text-gray-900">
                            Need ongoing maintenance for all your Tally, PC, Printer &amp; Network assets?
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                            Compare our pay-as-you-go Independent support with our Annual Maintenance Contract (AMC) plans.
                        </p>
                    </div>
                    <button
                        onClick={() => onNavigate("plans")}
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-extrabold text-gray-900 transition hover:bg-yellow-300"
                    >
                        Explore AMC &amp; Support Plans
                        <ArrowRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ServicesPage;