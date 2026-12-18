"use client"
import React, { useState } from 'react'
import { QUICK_TRIAGE_TABS } from '../data/content'
import { ArrowRight } from 'lucide-react'
import { useRouter } from "next/navigation";

const RequirementSelector = () => {
    const [activeTriageId, setActiveTriageId] = useState(QUICK_TRIAGE_TABS[0].id);
    const currentTab = QUICK_TRIAGE_TABS.find((t) => t.id === activeTriageId) || QUICK_TRIAGE_TABS[0];
    const CurrentTabIcon = currentTab.icon;
    const router = useRouter()

    const onNavigate = (path) => {
        router.push(`/${path}`);
    };

    return (
        <div className="border-b border-gray-200 bg-[#FFFBEB]/70 py-16 sm:py-20">
            <div className="mx-auto max-w-360 px-5 lg:px-25">
                <div className="max-w-2xl">
                    <span className="inline-block rounded-md bg-yellow-300 px-3 py-1 text-xs font-extrabold tracking-wider text-gray-900 uppercase">
                        Quick Requirement Selector
                    </span>
                    <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                        What do you need help with today?
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 sm:text-base">
                        Select a category below to see how we handle sales, repairs, and
                        support for your office.
                    </p>
                </div>

                {/* 4 Interactive Selector Tabs */}
                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {QUICK_TRIAGE_TABS.map((tab) => {
                        const TabIcon = tab.icon;
                        const isSelected = tab.id === activeTriageId;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTriageId(tab.id)}
                                className={`flex items-center gap-3 rounded-xl cursor-pointer border p-4 text-left transition-all ${isSelected
                                    ? "border-gray-900 bg-yellow-400 text-gray-900 shadow-xs"
                                    : "border-gray-200 bg-white text-gray-800 hover:border-yellow-400"
                                    }`}
                            >
                                <div
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${isSelected
                                        ? "bg-gray-900 text-yellow-400"
                                        : "bg-yellow-100 text-gray-900"
                                        }`}
                                >
                                    <TabIcon className="h-4 w-4" />
                                </div>
                                <span className="text-sm font-extrabold">{tab.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Dynamic Requirement Details Card */}
                <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3.5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-gray-900">
                                <CurrentTabIcon className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-extrabold text-gray-900">
                                    {currentTab.title}
                                </h3>
                                <p className="text-xs font-medium text-gray-500">
                                    Recommended Delivery: {currentTab.recommendedMode}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => onNavigate('contact')}
                            className="inline-flex w-fit items-center gap-2 rounded-xl bg-gray-900 cursor-pointer px-5 py-2.5 text-xs font-bold text-white transition hover:bg-gray-800"
                        >
                            Request This Service
                            <ArrowRight className="h-3.5 w-3.5 text-yellow-400" />
                        </button>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                            <p className="text-xs font-bold tracking-wider text-gray-400 uppercase">
                                Overview
                            </p>
                            <p className="mt-2.5 text-sm leading-relaxed text-gray-700">
                                {currentTab.summary}
                            </p>
                        </div>

                        <div className="lg:col-span-7">
                            <p className="text-xs font-bold tracking-wider text-gray-400 uppercase">
                                What Is Included
                            </p>
                            <div className="mt-3 space-y-2.5">
                                {currentTab.deliverables.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50/70 p-3.5"
                                    >
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-yellow-300 text-xs font-extrabold text-gray-900">
                                            0{index + 1}
                                        </span>
                                        <p className="text-sm font-medium text-gray-800">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RequirementSelector