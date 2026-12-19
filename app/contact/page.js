'use client'
import React, { useState } from 'react';
import { MapPin, CheckCircle2, MessageSquare, Sparkles, PhoneCall, Wifi, Clock, Building2 } from 'lucide-react';
import SectionHeading from '@/Components/SectionHeading';

function ContactPage({ preselectedService, preselectedPlan }) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [service, setService] = useState(preselectedService || "Tally & BUSY Accounting Software");
    const [planType, setPlanType] = useState(preselectedPlan || "Independent (On-Demand)");
    const [deliveryMode, setDeliveryMode] = useState("Online Remote Support");
    const [details, setDetails] = useState("");
    const [submittedRef, setSubmittedRef] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const emailAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        const refCode = `REQ-${Math.floor(1000 + Math.random() * 9000)}`;

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                    body: JSON.stringify({
                    access_key: emailAccessKey,
                    subject: `[${refCode}] ${service} — ${planType}`,
                    from_name: name,
                    reference_id: refCode,
                    phone: phone,
                    service: service,
                    plan_type: planType,
                    delivery_mode: deliveryMode,
                    details: details,
                }),
            });

            const result = await response.json();

            if (result.success) {
                setSubmittedRef(refCode);
            } else {
                alert(result.message || "Could not send request. Please try WhatsApp or call.");
            }
        } catch (error) {
            alert("Network error while sending request. Please try WhatsApp or call.");
        } finally {
            setSubmitting(false);
        }
    };
    
    const whatsappSummary = encodeURIComponent(
        `Hello, I need assistance:\n• Name/Company: ${name || "New Inquiry"}\n• Service: ${service}\n• Plan: ${planType}\n• Mode: ${deliveryMode}\n• Details: ${details || "Please call back"}`
    );

    return (
        <div className="bg-white py-14 sm:py-20"> 
            <div className="mx-auto max-w-360 px-5 lg:px-25">
                <SectionHeading
                    eyebrow="Book Support or Sales Quote"
                    title="Request Online or Onsite Assistance"
                    subtitle="Tell us whether you need Tally/BUSY software, Laptop/Desktop/Printer sales or repair, Networking, or an AMC proposal."
                />

                <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Left 7 Columns: Interactive Booking Form */}
                    <div className="lg:col-span-7">
                        <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                            {submittedRef ? (
                                <div className="py-6 text-center">
                                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-300 text-gray-900">
                                        <CheckCircle2 className="h-7 w-7" />
                                    </div>
                                    <span className="mt-4 inline-block rounded-md bg-gray-100 px-3 py-1 font-mono text-xs font-bold text-gray-900">
                                        Reference ID: {submittedRef}
                                    </span>
                                    <h3 className="mt-3 text-2xl font-extrabold text-gray-900">
                                        Service / Quote Request Logged
                                    </h3>
                                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-600">
                                        Thank you,{" "}
                                        <strong className="text-gray-900">{name}</strong>. We have
                                        recorded your{" "}
                                        <strong className="text-gray-900">{deliveryMode}</strong>{" "}
                                        request for{" "}
                                        <strong className="text-gray-900">{service}</strong> under{" "}
                                        <strong className="text-gray-900">{planType}</strong>. Our
                                        engineer will contact you at{" "}
                                        <strong className="text-gray-900">{phone}</strong> shortly.
                                    </p>

                                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                                        <a
                                            href={`https://wa.me/?text=${whatsappSummary}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-extrabold text-gray-900 hover:bg-yellow-300"
                                        >
                                            <MessageSquare className="h-4 w-4" />
                                            Send Summary on WhatsApp
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSubmittedRef(null);
                                                setDetails("");
                                            }}
                                            className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-bold text-gray-900 hover:border-gray-900"
                                        >
                                            Submit Another Request
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name & Phone */}
                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="name"
                                                className="block text-xs font-extrabold tracking-wider text-gray-700 uppercase"
                                            >
                                                Your Name / Business Name
                                            </label>
                                            <input
                                                id="name"
                                                type="text"
                                                required
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="e.g., Sri Balaji Traders"
                                                className="mt-2 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="phone"
                                                className="block text-xs font-extrabold tracking-wider text-gray-700 uppercase"
                                            >
                                                Phone / WhatsApp Number
                                            </label>
                                            <input
                                                id="phone"
                                                type="tel"
                                                required
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="+91 98765 43210"
                                                className="mt-2 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                                            />
                                        </div>
                                    </div>

                                    {/* Service Category Dropdown */}
                                    <div>
                                        <label
                                            htmlFor="service"
                                            className="block text-xs font-extrabold tracking-wider text-gray-700 uppercase"
                                        >
                                            Select Product or Service Division
                                        </label>
                                        <select
                                            id="service"
                                            value={service}
                                            onChange={(e) => setService(e.target.value)}
                                            className="mt-2 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                                        >
                                            <option>Tally &amp; BUSY Accounting Software</option>
                                            <option>Laptop Sales &amp; Service</option>
                                            <option>Desktop Sales &amp; Service</option>
                                            <option>Printer Sales &amp; Service</option>
                                            <option>Office Networking Solutions</option>
                                        </select>
                                    </div>

                                    {/* Support Model Selector */}
                                    <div>
                                        <label className="block text-xs font-extrabold tracking-wider text-gray-700 uppercase">
                                            Support / Purchase Model
                                        </label>
                                        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                                            {[
                                                "Independent (On-Demand)",
                                                "Annual Maintenance Contract (AMC)",
                                                "New Sales / Purchase",
                                            ].map((model) => {
                                                const active = planType === model;
                                                return (
                                                    <button
                                                        key={model}
                                                        type="button"
                                                        onClick={() => setPlanType(model)}
                                                        className={`rounded-xl border px-3 py-3 text-center text-xs font-extrabold transition ${active
                                                                ? "border-gray-900 bg-yellow-400 text-gray-900 shadow-2xs"
                                                                : "border-gray-200 bg-white text-gray-700 hover:border-yellow-400"
                                                            }`}
                                                    >
                                                        {model}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Delivery Mode Toggle (Online vs Onsite) */}
                                    <div>
                                        <label className="block text-xs font-extrabold tracking-wider text-gray-700 uppercase">
                                            Preferred Support Mode
                                        </label>
                                        <div className="mt-2.5 grid grid-cols-2 gap-3">
                                            {[
                                                {
                                                    label: "Online Remote Support",
                                                    sub: "Fast screen-share assistance",
                                                    icon: Wifi,
                                                },
                                                {
                                                    label: "Onsite Engineer Visit",
                                                    sub: "Direct office / shop visit",
                                                    icon: MapPin,
                                                },
                                            ].map((mode) => {
                                                const ModeIcon = mode.icon;
                                                const active = deliveryMode === mode.label;
                                                return (
                                                    <button
                                                        key={mode.label}
                                                        type="button"
                                                        onClick={() => setDeliveryMode(mode.label)}
                                                        className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${active
                                                                ? "border-gray-900 bg-[#FFFBEB] ring-1 ring-gray-900"
                                                                : "border-gray-200 bg-white hover:border-yellow-400"
                                                            }`}
                                                    >
                                                        <div
                                                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${active
                                                                    ? "bg-yellow-400 text-gray-900"
                                                                    : "bg-gray-100 text-gray-700"
                                                                }`}
                                                        >
                                                            <ModeIcon className="h-4 w-4" />
                                                        </div>
                                                        <div>
                                                            <span className="block text-xs font-extrabold text-gray-900">
                                                                {mode.label}
                                                            </span>
                                                            <span className="block text-[11px] text-gray-500">
                                                                {mode.sub}
                                                            </span>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Requirement Details */}
                                    <div>
                                        <label
                                            htmlFor="details"
                                            className="block text-xs font-extrabold tracking-wider text-gray-700 uppercase"
                                        >
                                            Issue or Requirement Details
                                        </label>
                                        <textarea
                                            id="details"
                                            rows={4}
                                            required
                                            value={details}
                                            onChange={(e) => setDetails(e.target.value)}
                                            placeholder="Describe your Tally/BUSY query, laptop/desktop/printer issue, network requirement, or number of systems for AMC..."
                                            className="mt-2 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                                        />
                                    </div>

                                    <button
                                        disabled={submitting}
                                        type="submit"
                                        className={`
                                            ${submitting === true ? ' cursor-not-allowed' : ' cursor-pointer'}
                                            "w-full rounded-xl bg-yellow-400 px-6 py-3.5 text-sm font-extrabold text-gray-900 shadow-2xs transition hover:bg-yellow-300"
                                        `}
                                    >
                                        {submitting ? "Sending Request..." : "Submit Service / Sales Request"}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Right 5 Columns: Quick Contact & Coverage Summary Card */}
                    <div className="lg:col-span-5">
                        <div className="rounded-2xl border border-yellow-300 bg-[#FFFBEB] p-6 sm:p-8">
                            <span className="inline-flex items-center gap-2 rounded-full bg-yellow-300 px-3 py-1 text-xs font-extrabold text-gray-900">
                                <Sparkles className="h-3.5 w-3.5" />
                                Fast Response Desk
                            </span>

                            <h3 className="mt-4 text-xl font-extrabold text-gray-900">
                                Direct Sales &amp; Support Desk
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-gray-700">
                                Need immediate Tally/BUSY help or urgent hardware/network
                                dispatch? Reach us directly via phone or WhatsApp.
                            </p>

                            {/* Quick Action Buttons */}
                            <div className="mt-6 space-y-3">
                                <a
                                    href={`https://wa.me/919884182755?text=${whatsappSummary}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-gray-800"
                                >
                                    <MessageSquare className="h-4 w-4 text-yellow-400" />
                                    Chat on WhatsApp
                                </a>

                                <a
                                    href="tel:+919884182755"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-900 bg-white px-4 py-3 text-sm font-extrabold text-gray-900 transition hover:bg-yellow-300 hover:border-yellow-300"
                                >
                                    <PhoneCall className="h-4 w-4" />
                                    Call Support: +91 98841 82755
                                </a>
                            </div>

                            {/* Coverage Checklist */}
                            <div className="mt-7 space-y-3.5 border-t border-yellow-200 pt-6 text-sm">
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 font-semibold text-gray-700">
                                        <Clock className="h-4 w-4 text-amber-600" />
                                        Working Hours
                                    </span>
                                    <span className="font-bold text-gray-900">
                                        Mon–Sat • 10:00 AM – 8:00 PM
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 font-semibold text-gray-700">
                                        <Wifi className="h-4 w-4 text-amber-600" />
                                        Online Support
                                    </span>
                                    <span className="rounded bg-yellow-300 px-2 py-0.5 text-xs font-extrabold text-gray-900">
                                        Instant Remote Connect
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 font-semibold text-gray-700">
                                        <Building2 className="h-4 w-4 text-amber-600" />
                                        Onsite Visits
                                    </span>
                                    <span className="font-bold text-gray-900">
                                        Offices, Shops &amp; Homes
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ContactPage;