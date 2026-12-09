import { cn } from '@/lib/utils';
import { InfoT, ServiceAreaT } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRightIcon, PhoneIcon } from 'lucide-react';
import Button from '../button';
import Title from '../title';

export default function CtaStartArea({ className = '', serviceArea }: { className?: string; serviceArea: ServiceAreaT }) {
    const { info } = usePage<{ info: InfoT }>().props;

    return (
        <section className={cn('bg-c1 dark:bg-c1/15 relative px-5 py-20', className)}>
            <div className="pointer-events-none absolute inset-0">
                <div
                    className="absolute inset-0 [--bg-color:rgba(255,255,255,0.07)] dark:[--bg-color:rgba(255,255,255,0.04)]"
                    style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, var(--bg-color) 1px, transparent 0)', backgroundSize: '40px 40px' }}
                />
            </div>
            <div className={cn('container mx-auto')}>
                <Title
                    text={`Ready to Start Your ${serviceArea.title} Renovation Project?`}
                    description={`Call us today for a free estimate and discover why${serviceArea.title} homeowners trust ${info.name}`}
                    className="mx-auto mb-10 max-w-4xl"
                    invert
                    size="lg"
                />
                <div className="xs:flex-row flex flex-col items-center justify-center gap-5">
                    <Button
                        variant="solid"
                        as="a"
                        href={`tel:${info.phone.replace(/[^0-9]/g, '')}`}
                        label={`Call ${info.phone}`}
                        icon={PhoneIcon}
                        iconLeft
                        invert
                        className="dark:bg-c1 dark:hover:bg-c1/80 dark:hover:bg-white-100 bg-gray-200 hover:bg-gray-300 hover:text-black"
                    />
                    <Button
                        variant="solid"
                        as={Link}
                        label="View All Services"
                        icon={ArrowRightIcon}
                        className="dark:bg-gray-200 dark:text-black dark:hover:bg-gray-300"
                    />
                </div>
            </div>
        </section>
    );
}
