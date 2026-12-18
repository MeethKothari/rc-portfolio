import { CheckCircle2, ArrowRight } from 'lucide-react'
import { useRouter } from "next/navigation";

function ServiceCard({ service, onBookService }) {
    const router = useRouter();
        
    const onNavigate = (path) => {
        router.push(`/${path}`);
    };
    const Icon = service.icon;

    return (
        <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:border-yellow-400 hover:shadow-md">
            <div>
                <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-md bg-yellow-100 px-2.5 py-1 text-xs font-bold text-gray-900">
                        {service.category}
                    </span>
                    <span className="text-xs font-semibold text-amber-700">
                        {service.badge}
                    </span>
                </div>

                <div className="mt-5 flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-gray-900 shadow-2xs">
                        <Icon className="h-5 w-5" />
                    </div>
                    <div>
                        <h3 className="text-lg font-extrabold text-gray-900 leading-snug">
                            {service.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-gray-500">
                            {service.tagline}
                        </p>
                    </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                    {service.description}
                </p>

                <div className="mt-5 border-t border-gray-100 pt-4">
                    <p className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
                        Sales &amp; Support Coverage
                    </p>
                    <ul className="mt-3 space-y-2.5">
                        {service.highlights.map((item, idx) => (
                            <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm text-gray-800"
                            >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="mt-6 pt-3">
                <button
                    type="button"
                    // onClick={() => onBookService(service.title)}
                    onClick={() => onNavigate('contact')}
                    className="inline-flex w-full items-center justify-center gap-2 cursor-pointer rounded-xl border border-gray-900 bg-white px-4 py-2.5 text-sm font-bold text-gray-900 transition hover:border-yellow-400 hover:bg-yellow-400"
                >
                    Enquire / Book Service
                    <ArrowRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}

export default ServiceCard;