function SectionHeading({ eyebrow, title, subtitle }) {
    return (
        <div className="max-w-2xl">
            {eyebrow && (
                <span className="inline-block rounded-md bg-yellow-300 px-3 py-1 text-xs font-extrabold tracking-wider text-gray-900 uppercase">
                    {eyebrow}
                </span>
            )}
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                {title}
            </h1>
            {subtitle && (
                <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">
                    {subtitle}
                </p>
            )}
        </div>
    );
}

export default SectionHeading;