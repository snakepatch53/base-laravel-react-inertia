import { cn } from '@/lib/utils';
import { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';
import { PhoneIcon } from 'lucide-react';
import Button from '../button';
import Title from '../title';

export default function CtaStart({ className = '' }) {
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
                    text="Start Your Transformation Today"
                    description="Ready to transform your home like these projects? Contact us for a free estimate."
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
                        className="dark:bg-c1 dark:hover:bg-c1/80"
                    />
                </div>
            </div>
        </section>
    );
}
