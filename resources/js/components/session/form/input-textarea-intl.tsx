import useIntl from '@/hooks/common/use-intl';
import { getPart } from '@/lib/intl';
import { cn } from '@/lib/utils';
import { useMemo } from 'react';

export function InputTextareaIntl({ label, error, placeholder, value, onChange, className = '' }) {
    const { t } = useIntl();
    const val1 = useMemo(() => getPart(value, 0), [value]);
    const val2 = useMemo(() => getPart(value, 1), [value]);

    return (
        <div className={cn('', className)}>
            <span className="pl-1 text-sm font-bold">{label}</span>
            <div className="mt-1 flex flex-col gap-x-5 gap-y-1 lg:flex-row">
                <label className="flex w-full flex-1 flex-col lg:w-auto">
                    <span className="mb-1 text-xs">{t('Español: ', 'Spanish: ')}</span>
                    <textarea
                        placeholder={placeholder}
                        className={cn('block field-sizing-content min-h-20 flex-1 resize-none rounded-md border px-3 py-3')}
                        value={val1}
                        onChange={(e) => onChange(`t('${e.target.value}','${val2}')`)}
                    />
                </label>
                <label className="flex w-full flex-1 flex-col lg:w-auto">
                    <span className="mb-1 text-xs">{t('Ingles: ', 'English')}</span>
                    <textarea
                        placeholder={placeholder}
                        className={cn('block field-sizing-content min-h-20 flex-1 resize-none rounded-md border px-3 py-3')}
                        value={val2}
                        onChange={(e) => onChange(`t('${val1}','${e.target.value}')`)}
                    />
                </label>
            </div>
            <span className="mt-0.5 block h-6 truncate text-sm text-red-500">{error || ''}</span>
        </div>
    );
}
