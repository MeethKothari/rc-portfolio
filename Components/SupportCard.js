import React from 'react'
import { Calculator, Laptop, ShieldCheck } from "lucide-react"

const SupportCard = () => {
    return (
        <div>
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold tracking-wider text-amber-700 uppercase">
                            01 • Accounting ERP
                        </span>
                        <Calculator className="h-4 w-4 text-gray-900" />
                    </div>
                    <p className="mt-2.5 text-lg font-extrabold text-gray-900">
                        Tally &amp; BUSY Sales + Support
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                        New licenses, renewals, GST/E-Invoice setup, multi-user LAN
                        sync &amp; daily troubleshooting.
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold tracking-wider text-amber-700 uppercase">
                            02 • Hardware &amp; LAN
                        </span>
                        <Laptop className="h-4 w-4 text-gray-900" />
                    </div>
                    <p className="mt-2.5 text-lg font-extrabold text-gray-900">
                        Laptops, Desktops, Printers &amp; Network
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                        Commercial system sales, SSD/RAM upgrades, printer servicing
                        &amp; structured office Wi-Fi/LAN.
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold tracking-wider text-amber-700 uppercase">
                            03 • Flexible Delivery
                        </span>
                        <ShieldCheck className="h-4 w-4 text-gray-900" />
                    </div>
                    <p className="mt-2.5 text-lg font-extrabold text-gray-900">
                        Independent &amp; AMC • Online &amp; Onsite
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                        Pay-per-call independent service or priority Annual Maintenance
                        Contracts delivered remotely or onsite.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SupportCard