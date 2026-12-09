import { InfoT, ServiceAreaT } from '@/types';
import { usePage } from '@inertiajs/react';
import Title from '../title';

export default function ServiceTowns() {
    const { serviceAreas } = usePage<{ info: InfoT; serviceAreas: ServiceAreaT[] }>().props;
    return (
        <section className="dark:bg-c1/15 px-5 py-16">
            <div className="container mx-auto">
                <Title
                    number="02"
                    badge="CITIES & TOWNSHIPS"
                    text="EVERY TOWN WE COVER"
                    description="Outside the area? Call us anyway — we still travel for storm-emergency work, repeat customers and large commercial projects."
                    className="max-w-2xl text-left"
                />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {serviceAreas.map((area, index) => (
                        <div key={area.id} className="border p-6 dark:border-white/15 dark:bg-white/5">
                            <h3 className="text-c1 mb-2 text-xl font-bold dark:text-white">
                                {(index + 1).toString().padStart(2, '0')} - {area.title} Country
                            </h3>
                            <div className="grid grid-cols-2 gap-2">
                                {area.features_list.map((feature, idx) => (
                                    <div key={idx}>
                                        <p className="text-gray-600 dark:text-gray-300">{feature}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
