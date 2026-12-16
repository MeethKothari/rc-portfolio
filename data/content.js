import { Calculator, Laptop, Network, ShieldCheck, Monitor, Printer} from 'lucide-react'


const CORE_SERVICES = [
    {
        id: "tally-busy",
        category: "Accounting Software",
        filterKey: "software",
        icon: Calculator,
        badge: "End-to-End Sales & Support",
        title: "Tally & BUSY Accounting Software",
        tagline: "Authorized Licensing, GST Implementation, Customization & Support",
        description:
            "Complete end-to-end lifecycle support for TallyPrime and BUSY Accounting Software—from new single/multi-user license sales to GST compliance, data migration, and daily troubleshooting.",
        highlights: [
            "New License Sales, Upgrades & TSS/BLS Renewals",
            "GST, E-Invoice, E-Way Bill & Banking Configuration",
            "Multi-User LAN Sync, Data Backup & Error Recovery",
            "Custom Invoice Formats & Voucher Entry Support",
        ],
    },
    {
        id: "laptop-sales-service",
        category: "Hardware",
        filterKey: "hardware",
        icon: Laptop,
        badge: "Sales & Chip-Level Repair",
        title: "Laptop Sales and Service",
        tagline: "Commercial Business Laptops, Speed Upgrades & Hardware Repairs",
        description:
            "Supply of reliable new and certified business laptops alongside fast diagnostics, SSD/RAM performance upgrades, battery/screen replacements, and OS optimization.",
        highlights: [
            "New & Refurbished Commercial Business Laptops",
            "NVMe SSD & RAM Upgrades for Faster Tally/Office Work",
            "Battery, Keyboard, Display & Hinge Replacements",
            "Windows Installation, Antivirus & Data Recovery",
        ],
    },
    {
        id: "desktop-sales-service",
        category: "Hardware",
        filterKey: "hardware",
        icon: Monitor,
        badge: "Custom Workstations & Repair",
        title: "Desktop Sales and Service",
        tagline: "High-Reliability Office & Billing PCs + Component Maintenance",
        description:
            "Custom-assembled and branded office desktops built for continuous accounting, billing, and multi-tasking workloads, backed by rapid component-level servicing.",
        highlights: [
            "Custom Accounting, Billing & Office Desktop Builds",
            "Motherboard, SMPS, RAM & Storage Troubleshooting",
            "Thermal Cleaning, OS Formatting & Driver Setup",
            "Bulk Workstation Procurement for Offices & Shops",
        ],
    },
    {
        id: "printer-sales-service",
        category: "Peripherals",
        filterKey: "hardware",
        icon: Printer,
        badge: "Sales, Repair & Sharing",
        title: "Printer Sales & Service",
        tagline: "Laser, InkTank, Multifunction & POS Thermal Billing Printers",
        description:
            "Complete printer sales, installation, and mechanical repair for office laser printers, high-volume InkTank units, and retail thermal receipt printers.",
        highlights: [
            "LaserJet, InkTank & POS Thermal Receipt Printers",
            "Paper Jam, Roller, Fuser & Printhead Servicing",
            "Toner Cartridge, Drum & Ink Refill Supply",
            "Multi-PC Network Printer & Billing Format Setup",
        ],
    },
    {
        id: "networking",
        category: "Networking",
        filterKey: "networking",
        icon: Network,
        badge: "LAN, Wi-Fi & Server Sharing",
        title: "Office Networking Solutions",
        tagline: "Structured LAN Cabling, Routers, Switches & Multi-User Tally Setup",
        description:
            "Stable, secure wired and wireless office networks designed to eliminate connection drops and keep multi-user accounting, printers, and shared drives running smoothly.",
        highlights: [
            "Structured CAT6 LAN Cabling, Patch Panels & Switches",
            "Multi-User Tally & BUSY Local Network Configuration",
            "Business Wi-Fi Access Points & Router Setup",
            "Shared Folder Permissions & Basic Firewall Security",
        ],
    },
];

const QUICK_TRIAGE_TABS = [
    {
        id: "triage-software",
        label: "Tally & BUSY ERP",
        icon: Calculator,
        serviceValue: "Tally & BUSY Accounting Software",
        recommendedMode: "Online Remote Support (15-Min Connect)",
        title: "End-to-End TallyPrime & BUSY Sales & Support",
        summary:
            "Whether you need a fresh Tally/BUSY license, multi-user LAN setup, GST/E-Invoice configuration, or urgent data error resolution, we handle everything end to end.",
        deliverables: [
            "New license purchase, renewal, and multi-user migration",
            "Instant online troubleshooting for GST, printing, and data sync issues",
            "Covered under both Independent (On-Call) and Annual AMC plans",
        ],
    },
    {
        id: "triage-hardware",
        label: "Laptops & Desktops",
        icon: Laptop,
        serviceValue: "Laptop Sales & Service",
        recommendedMode: "Onsite Visit or Pickup/Drop",
        title: "Commercial Laptop & Desktop Sales + Rapid Repair",
        summary:
            "Upgrade slow office computers with SSDs/RAM, procure new business workstations, or get fast onsite diagnosis for boot failures, power issues, and hardware faults.",
        deliverables: [
            "New & refurbished laptops and custom office desktop builds",
            "Same-day SSD/RAM upgrades and Windows/Office configuration",
            "Preventive quarterly health checks included in AMC plans",
        ],
    },
    {
        id: "triage-printers-net",
        label: "Printers & Networking",
        icon: Network,
        serviceValue: "Office Networking Solutions",
        recommendedMode: "Onsite Engineer Dispatch",
        title: "Printer Servicing & Multi-User Office Networking",
        summary:
            "Fix paper jams, shared printer offline errors, slow LAN speeds, and multi-user Tally network disconnects with structured cabling and router optimization.",
        deliverables: [
            "Laser, InkTank & POS thermal printer sales and repairs",
            "CAT6 LAN cabling, switches, Wi-Fi routers & shared drives",
            "Seamless multi-PC Tally/BUSY and network printer sharing",
        ],
    },
    {
        id: "triage-amc",
        label: "AMC vs. On-Demand",
        icon: ShieldCheck,
        serviceValue: "Annual Maintenance Contract (AMC)",
        recommendedMode: "Online + Onsite Hybrid Coverage",
        title: "Flexible Independent & Annual Maintenance Contracts",
        summary:
            "Choose pay-as-you-go Independent support for one-off issues, or lock in year-round priority protection for your accounting software, PCs, printers, and network.",
        deliverables: [
            "Independent Support: Transparent per-visit or per-incident billing",
            "AMC Plans: Priority SLA, preventive maintenance & unlimited remote help",
            "Complete coverage across Software, Hardware, Printers & LAN",
        ],
    },
];

const SUPPORT_MODELS = [
    {
        id: "independent",
        badge: "Pay-As-You-Go",
        title: "Independent (On-Demand) Support",
        subtitle:
            "Best for single-incident troubleshooting, hardware upgrades, or one-time software & network setup.",
        featured: false,
        idealFor: "Home offices, shops & single-issue requests",
        features: [
            "Zero long-term contract or upfront lock-in",
            "Transparent per-incident or per-visit pricing",
            "Covers Tally/BUSY errors, PC/Laptop repair & Printer fixes",
            "Available via instant Online Remote session or Onsite visit",
            "Genuine spare parts & license billing with warranty",
        ],
    },
    {
        id: "amc",
        badge: "Most Popular for Offices",
        title: "Annual Maintenance Contract (AMC)",
        subtitle:
            "Comprehensive year-round protection for your Tally/BUSY software, laptops, desktops, printers, and LAN.",
        featured: true,
        idealFor: "Growing businesses, traders, clinics & offices",
        features: [
            "Priority SLA response to eliminate billing & work downtime",
            "Unlimited Online Remote support for Tally, BUSY & PC issues",
            "Scheduled preventive maintenance for Desktops, Laptops & Printers",
            "Priority Onsite engineer visits for hardware & network faults",
            "Regular Tally/BUSY data backup & antivirus health audits",
        ],
    },
];

export { CORE_SERVICES, QUICK_TRIAGE_TABS, SUPPORT_MODELS }