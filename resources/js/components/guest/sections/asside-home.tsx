import { ServiceAreaT, ServiceT } from '@/types';
import { usePage } from '@inertiajs/react';

export default function AssideHome() {
    const { allServices, serviceAreas } = usePage<{ allServices: ServiceT[]; serviceAreas: ServiceAreaT[] }>().props;

    const projects = allServices.map((s) => s.projects).reduce((a, b) => a + b, 0);
    const areas = serviceAreas.map((s, index) => index + 1);

    const features = [
        { name: `${projects}`, desc: '+', value: 'Projects done' },
        { name: '5.0', desc: '★', value: 'Google verified' },
        { name: `${areas.length}`, desc: 'cnty', value: 'PA counties' },
        { name: '24', desc: 'h', value: 'Emergency' },
    ];
    return (
        <div className="relative mt-auto w-full overflow-hidden border border-white/10 bg-[linear-gradient(180deg,rgba(21,24,29,0.96),rgba(12,14,18,0.96))] shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl xl:max-w-none xl:min-w-xl">
            <div className="bg-c1 absolute inset-x-0 top-0 h-0.75" />
            <div className="px-6 pt-5 pb-6 sm:px-7 sm:pb-7">
                <div className="text-c1 mb-4 text-[0.7rem] font-semibold tracking-[0.42em] uppercase">Locally rooted · Owner-operated</div>
                <h3 className="max-w-sm text-3xl leading-[0.95] font-black tracking-tight text-white uppercase">Experience you can't fake.</h3>
            </div>
            <div className="grid grid-cols-2 border-t border-white/10 sm:grid-cols-2">
                {features.map((feature, index) => (
                    <div key={index} className="border-r border-b border-white/10 px-6 py-6 sm:px-7">
                        <div className="flex items-end gap-1 text-3xl leading-none font-black tracking-tight text-white">
                            {feature.name}
                            <span className="text-c1 pb-1">{feature.desc}</span>
                        </div>
                        <div className="mt-2 text-[0.72rem] tracking-[0.34em] text-white/55 uppercase">{feature.value}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
