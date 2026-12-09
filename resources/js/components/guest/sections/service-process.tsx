import Title from '../title';

export default function ServiceProcess() {
    const process = [
        { name: 'Free estimate', description: 'On-site or virtual estimate within 24 hours. Photo report, line-item quote, no obligation.' },
        { name: 'Sign & schedule', description: 'Approve the quote and we lock your install date. Most projects start within 1 – 2 weeks.' },
        { name: 'We build', description: 'Our in-house crew arrives on time, every day. Daily progress photos texted to you.' },
        { name: 'Warranty & sign-off', description: 'Final walk-through, jobsite cleanup, and your labour & material warranties in hand.' },
    ];
    return (
        <section className="bg-c4 dark:bg-c1/15 px-5 py-16">
            <div className="container mx-auto">
                <Title text="A SIMPLE, NO-PRESSURE PROCESS." badge="HOW IT WORKS" number="03" />
                <div className="xs:grid-autofill-300 grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-4">
                    {process.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col gap-4 border border-transparent bg-white p-5 text-center dark:border-white/10 dark:bg-white/5"
                        >
                            <span className="text-c1 flex text-xl font-bold">{(index + 1).toString().padStart(2, '0')}</span>
                            <p className="text-c2 text-left text-2xl font-bold dark:text-gray-300">{item.name}</p>
                            <p className="text-c3 text-left dark:text-gray-400">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
