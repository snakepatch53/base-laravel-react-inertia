import { cn } from '@/lib/utils';
import { Layout } from './layout';

// puede ser select o datalist
export function InputSelect<T>({
    as,
    label,
    error,
    onChange,
    value,
    className = '',
    classInput = '',
    children,
    ...props
}: {
    as?: 'select' | 'datalist';
    label: string;
    error?: string;
    onChange: (value: T) => void;
    value: T;
    className?: string;
    classInput?: string;
    children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<'select' | 'datalist'>, 'onChange'>) {
    const Component = (as || 'select') as any;

    return (
        <Layout label={label} error={error} className={className}>
            <div className="flex flex-1 rounded-md border px-3 focus-within:outline dark:bg-black">
                <Component
                    className={cn('w-full flex-1 outline-0 dark:bg-black', classInput)}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    {...props}
                >
                    {children}
                </Component>
            </div>
        </Layout>
    );
}
