import { AwardIcon, BadgeCheckIcon, FileCheckIcon, IdCardIcon, ShieldCheckIcon, StarIcon } from 'lucide-react';

export default function SwiperFeatures() {
    const CERTIFICATIONS = [
        { label: 'GAF Certified', sub: 'Weather Stopper Contractor', icon: ShieldCheckIcon },
        { label: 'Owens Corning', sub: 'Certified Partner', icon: AwardIcon },
        { label: 'BBB A+', sub: 'Accredited Business', icon: BadgeCheckIcon },
        { label: 'Google 5 ★', sub: 'Verified reviews', icon: StarIcon },
        { label: 'Licensed', sub: 'PA HIC-Licensed', icon: IdCardIcon },
        { label: 'Bonded & Insured', sub: 'Full coverage', icon: FileCheckIcon },
    ];
    return (
        <section className="bg-c2/95 relative mx-auto flex items-center border-t border-white/10 px-5 py-4 text-white shadow-lg backdrop-blur-md">
            <div className="container mx-auto">
                <div className="mx-auto flex w-full max-w-7xl flex-col justify-start gap-4 py-6 lg:flex-row lg:px-10">
                    <div className="text-[0.72rem] font-semibold tracking-[0.42em] text-white/45 uppercase">
                        Certified · Insured · Trusted in Pittsburgh
                    </div>
                    <div className="grid grid-cols-2 gap-5 pb-1 md:grid-cols-3 lg:grid-cols-6">
                        {CERTIFICATIONS.map((b) => {
                            const Icon = b.icon;

                            return (
                                <div key={b.label} className="flex items-center gap-3">
                                    <div className="border-c1/80 bg-c1/10 text-c1 flex size-8 shrink-0 items-center justify-center rounded-full border shadow-[0_0_0_1px_rgba(24,184,216,0.08)]">
                                        <Icon className="size-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-sm leading-none font-bold text-white uppercase">{b.label}</div>
                                        <div className="mt-1 text-xs leading-tight text-white/85">{b.sub}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
