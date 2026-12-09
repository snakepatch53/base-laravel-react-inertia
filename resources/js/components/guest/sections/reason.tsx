import Title from '../title';

export default function Reason() {
    const values = [
        {
            num: '01',
            t: 'Quality materials only',
            d: 'GAF and Owens Corning systems, James Hardie boards, energy-rated windows. No bargain-bin substitutions.',
        },
        { num: '02', t: 'In-house crew', d: 'Our crew members are on payroll — badged, background-checked, trained on every product we install.' },
        {
            num: '03',
            t: 'Documented every step',
            d: 'Photo reports, daily updates, written warranties. You always know what is happening and what to expect.',
        },
        {
            num: '04',
            t: 'Insurance-claim experts',
            d: 'We work directly with adjusters — supplements, scope review, drone documentation, all of it.',
        },
        { num: '05', t: 'Family-owned', d: 'A real local Pittsburgh business. Same owner answers the phone, same crew on the job.' },
        {
            num: '06',
            t: 'Labour & material warranty',
            d: 'Workmanship plus manufacturer warranty on every product. Spelled out in writing on every contract.',
        },
    ];

    return (
        <section className="bg-c4 dark:bg-c1/15 px-5 py-20">
            <div className="container mx-auto flex flex-col gap-x-20 gap-y-8">
                <Title number="02" badge="WHAT WE BELIEVE" text="SIX THINGS WE NEVER COMPROMISE ON." className="max-w-2xl text-left" />
                <div className="grid grid-cols-1 md:grid-cols-3">
                    {values.map((reason) => (
                        <div
                            key={reason.num}
                            className="flex flex-col gap-3 border border-gray-300 bg-transparent p-5 dark:border-white/15 dark:bg-white/5"
                        >
                            <span className="text-c1 text-lg font-bold">{reason.num}</span>
                            <h3 className="font-c2 text-lg font-bold text-gray-900 uppercase dark:text-white">{reason.t}</h3>
                            <p className="text-gray-600 dark:text-gray-300">{reason.d}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
