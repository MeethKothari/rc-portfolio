import React from 'react'
import SectionHeading from './SectionHeading';
import ServiceCard from './ServiceCard';
import {ArrowRight} from 'lucide-react';
import { CORE_SERVICES } from '@/data/content';
import { useRouter } from "next/navigation";

const CoreOfferings = () => {
    const router = useRouter();
    
    const onNavigate = (path) => {
        router.push(`/${path}`);
    };

    return (
        <section className="bg-white py-16 sm:py-20">
            <div className="mx-auto max-w-360 px-5 lg:px-25">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <SectionHeading
                        eyebrow="Core Offerings"
                        title="Software, Hardware & Networking"
                        subtitle="Everything your business needs under one roof—from accounting ERP to office workstations and LAN setup."
                    />
                    <button
                        onClick={() => onNavigate("services")}
                        className="inline-flex w-fit items-center gap-2 cursor-pointer rounded-xl border border-gray-900 bg-white px-5 py-2.5 text-sm font-bold text-gray-900 transition hover:bg-yellow-300 hover:border-yellow-300"
                    >
                        View All 5 Divisions
                        <ArrowRight className="h-4 w-4" />
                    </button>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {CORE_SERVICES.slice(0, 3).map((service) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            // onBookService={onBookService}
                            onClick={() => onNavigate("contact")}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CoreOfferings