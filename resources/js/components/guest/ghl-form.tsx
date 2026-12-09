import { cn } from '@/lib/utils';
import type { GhlT } from '@/types';
import { usePage } from '@inertiajs/react';
import { useEffect, useId } from 'react';

type GhlFormProps = {
    className?: string;
    minHeight?: number;
};

export default function GhlForm({ className = '', minHeight }: GhlFormProps) {
    const { ghl } = usePage<{ ghl: GhlT }>().props;
    const iframeId = useId().replace(/:/g, '');

    useEffect(() => {
        if (!ghl?.form_embed_script) return;
        const scriptId = 'ghl-form-embed-script';
        if (document.getElementById(scriptId)) return;

        const script = document.createElement('script');
        script.id = scriptId;
        script.src = ghl.form_embed_script;
        script.async = true;
        document.body.appendChild(script);
    }, [ghl?.form_embed_script]);

    if (!ghl?.form_enabled) return null;

    const height = minHeight ?? ghl.form_height;

    return (
        <div className={cn('w-full min-w-0 overflow-hidden rounded-xs', className)} style={{ minHeight: `min(${height}px, 85dvh)` }}>
            <iframe
                src={ghl.form_embed_url}
                style={{ width: '100%', minWidth: '100%', height: `${height}px`, maxHeight: '85dvh', border: 'none', borderRadius: '10px' }}
                id={`inline-${iframeId}`}
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="Website Form"
                data-height={String(height)}
                data-layout-iframe-id={`inline-${iframeId}`}
                data-form-id={ghl.form_id}
                title="Website Form"
            />
        </div>
    );
}
