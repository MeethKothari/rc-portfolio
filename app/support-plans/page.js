import SectionHeading from "@/Components/SectionHeading";
import { ArrowRight, Wifi, MapPin } from 'lucide-react';
import { SUPPORT_MODELS } from "@/data/content";

function SupportPlansPage({ onBookPlan }) {
    return (
        <div className="bg-white py-14 sm:py-20">
            <div className="mx-auto max-w-360 px-5 lg:px-25">
                <SectionHeading
                    eyebrow="Support Systems & Delivery"
                    title="Independent & AMC Support Models"
                    subtitle="Flexible support tailored to your business size—choose on-demand incident support or year-round AMC coverage with Online and Onsite delivery."
                />

                {/* Side-by-Side Comparison: Independent vs. AMC */}
                <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
                    {SUPPORT_MODELS.map((plan) => (
                        <div
                            key={plan.id}
                            className={`flex flex-col justify-between rounded-2xl p-8 transition ${plan.featured
                                    ? "border-2 border-yellow-400 bg-[#FFFBEB]/80 shadow-sm"
                                    : "border border-gray-200 bg-white"
                                }`}
                        >
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span
                                        className={`inline-block rounded-full px-3.5 py-1 text-xs font-extrabold ${plan.featured
                                                ? "bg-yellow-400 text-gray-900"
                                                : "bg-gray-100 text-gray-800"
                                            }`}
                                    >
                                        {plan.badge}
                                    </span>
                                    <span className="text-xs font-semibold text-gray-500">
                                        {plan.idealFor}
                                    </span>
                                </div>

                                <h2 className="mt-5 text-2xl font-extrabold text-gray-900">
                                    {plan.title}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    {plan.subtitle}
                                </p>

                                <ul className="mt-6 space-y-3.5 border-t border-gray-200/80 pt-6">
                                    {plan.features.map((feat, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-3 text-sm text-gray-800"
                                        >
                                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-xs font-extrabold text-gray-900">
                                                ✓
                                            </span>
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-8 pt-2">
                                <button
                                    type="button"
                                    // onClick={() =>
                                    //     onBookPlan(
                                    //         plan.id === "amc"
                                    //             ? "Annual Maintenance Contract (AMC)"
                                    //             : "Independent (On-Demand)"
                                    //     )
                                    // }
                                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold transition ${plan.featured
                                            ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                                            : "bg-gray-900 text-white hover:bg-gray-800"
                                        }`}
                                >
                                    {plan.id === "amc"
                                        ? "Request Custom AMC Quote"
                                        : "Book On-Demand Support"}
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Dedicated 2-Column Section: Online Remote vs. Onsite Engineer Dispatch */}
                <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-6 sm:p-10">
                    <div className="max-w-2xl">
                        <span className="inline-block rounded-md bg-yellow-300 px-2.5 py-1 text-xs font-extrabold text-gray-900 uppercase">
                            Dual-Mode Delivery
                        </span>
                        <h3 className="mt-3 text-2xl font-extrabold text-gray-900">
                            Online Remote Support &amp; Onsite Engineer Visits
                        </h3>
                        <p className="mt-2 text-sm text-gray-600">
                            Every customer—whether Independent or AMC—gets access to both
                            instant remote assistance and physical field visits depending on
                            the issue.
                        </p>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="rounded-2xl border border-gray-200 bg-[#FFFBEB]/50 p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-gray-900">
                                    <Wifi className="h-5 w-5" />
                                </div>
                                <div>
                                    <span className="text-[11px] font-bold tracking-wider text-amber-800 uppercase">
                                        Instant Connect
                                    </span>
                                    <h4 className="text-lg font-extrabold text-gray-900">
                                        Online Remote Support
                                    </h4>
                                </div>
                            </div>
                            <p className="mt-4 text-sm leading-relaxed text-gray-700">
                                Fast screen-share troubleshooting via AnyDesk / RustDesk / TeamViewer
                                to resolve software and configuration bottlenecks within minutes:
                            </p>
                            <ul className="mt-4 space-y-2 text-sm text-gray-800">
                                <li className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                    TallyPrime &amp; BUSY GST, E-Invoice, and data sync errors
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                    Printer driver setup, spooler fixes &amp; invoice alignment
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                    Windows slow-down cleanup, email &amp; antivirus checks
                                </li>
                            </ul>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-[#FFFBEB]/50 p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 text-yellow-400">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <span className="text-[11px] font-bold tracking-wider text-amber-800 uppercase">
                                        Field Engineer Visit
                                    </span>
                                    <h4 className="text-lg font-extrabold text-gray-900">
                                        Onsite Support &amp; Installation
                                    </h4>
                                </div>
                            </div>
                            <p className="mt-4 text-sm leading-relaxed text-gray-700">
                                Direct office, shop, or home visits by our hardware &amp; network
                                engineer for hands-on installations and physical repairs:
                            </p>
                            <ul className="mt-4 space-y-2 text-sm text-gray-800">
                                <li className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                    New Laptop, Desktop &amp; Printer delivery and installation
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                    SSD/RAM upgrades, motherboard/SMPS &amp; printer roller repairs
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                    LAN cabling, Wi-Fi routers &amp; multi-user Tally LAN setup
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SupportPlansPage;