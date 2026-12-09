import { cn } from '@/lib/utils';
import type { GhlT } from '@/types';
import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';

type GhlReviewsProps = {
    className?: string;
};

export default function GhlReviews({ className = '' }: GhlReviewsProps) {
    const { ghl } = usePage<{ ghl: GhlT }>().props;

    useEffect(() => {
        if (!ghl?.reviews_script_url) return;
        const scriptId = 'ghl-reviews-widget-script';
        if (document.getElementById(scriptId)) return;

        const script = document.createElement('script');
        script.id = scriptId;
        script.type = 'text/javascript';
        script.src = ghl.reviews_script_url;
        script.async = true;
        document.body.appendChild(script);
    }, [ghl?.reviews_script_url]);

    if (!ghl?.reviews_enabled) return null;

    return (
        <div className={cn('w-full', className)}>
            <iframe
                className="lc_reviews_widget"
                src={ghl.reviews_widget_url}
                frameBorder={0}
                scrolling="no"
                style={{ minWidth: '100%', width: '100%' }}
                title="Google Reviews"
            />
        </div>
    );
}
