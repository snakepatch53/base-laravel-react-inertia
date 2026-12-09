import type { InfoT, ServiceAreaT } from '@/types';
import { usePage } from '@inertiajs/react';
import { PhoneIcon } from 'lucide-react';
import Button from '../button';
import Title from '../title';

export default function CTABanner() {
    const { info, serviceAreas } = usePage<{ info: InfoT; serviceAreas: ServiceAreaT[] }>().props;

    return (
        <section className="dark:bg-c1/15 relative overflow-hidden bg-black/5 py-16 md:py-20">
            <div className="relative z-10 container mx-auto px-6 text-center">
                <Title
                    text="Our Service Coverage"
                    description={`${info.name} proudly serves homeowners in ${serviceAreas.map((area) => area.title).join(', ')}. If you don't see your city listed, please contact us to confirm service availability in your area.`}
                    size="lg"
                />

                <div className="mt-10 flex flex-col justify-center gap-5 sm:flex-row sm:items-center">
                    <Button
                        as="a"
                        href={`tel:${info.phone.replace(/[^0-9]/g, '')}`}
                        label={`Call to Confirm Service ${info.phone}`}
                        icon={PhoneIcon}
                        iconLeft
                        className="dark:bg-c1 dark:hover:bg-c1/80"
                    />
                </div>
            </div>
        </section>
    );
}
