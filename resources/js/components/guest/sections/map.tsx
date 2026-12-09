import { cn } from '@/lib/utils';
import type { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';

export default function Map({ className = '' }) {
    const { info } = usePage<{ info: InfoT }>().props;

    return (
        <section className={cn('', className)}>
            <iframe title="Google Map" src={info.map_iframe_src} className="h-full w-full border-0" allowFullScreen loading="lazy" />
        </section>
    );
}
