import { cn } from '@/lib/utils';
import { Check, Clipboard } from 'lucide-react';
import { useState, type ReactNode } from 'react';

export type DataTableColumn<T> = {
    key: string;
    header: ReactNode;
    cell: (row: T) => ReactNode;
    className?: string;
    headerClassName?: string;
    hideOnMobile?: boolean;
};

export function DataTable<T>({
    columns,
    data,
    getRowKey,
    actions,
    header,
    emptyLabel = 'No hay registros para mostrar.',
    className = '',
}: {
    columns: DataTableColumn<T>[];
    data: T[];
    getRowKey?: (row: T, index: number) => string | number;
    actions?: (row: T) => ReactNode;
    header?: ReactNode;
    emptyLabel?: string;
    className?: string;
}) {
    const keyFor = (row: T, index: number) => getRowKey?.(row, index) ?? index;

    return (
        <section className={cn('panel-sheet overflow-hidden', className)}>
            {header && <div className="border-border-soft flex flex-wrap items-center gap-3 border-b p-4 dark:border-white/10">{header}</div>}

            <div className="scroll-style hidden overflow-x-auto lg:block">
                <table className="w-full min-w-full border-collapse">
                    <thead className="bg-background-alt/60 dark:bg-white/[0.03]">
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    scope="col"
                                    className={cn(
                                        'text-foreground-muted border-border-soft border-b px-4 py-3 text-left text-[0.5625rem] font-bold tracking-[0.16em] uppercase dark:border-white/10 dark:text-white/40',
                                        column.headerClassName,
                                    )}
                                >
                                    {column.header}
                                </th>
                            ))}
                            {actions && (
                                <th
                                    scope="col"
                                    className="text-foreground-muted border-border-soft w-0 border-b px-4 py-3 text-right text-[0.5625rem] font-bold tracking-[0.16em] uppercase dark:border-white/10 dark:text-white/40"
                                >
                                    Acciones
                                </th>
                            )}
                        </tr>
                    </thead>
                    <tbody className="divide-border-soft divide-y dark:divide-white/10">
                        {data.map((row, index) => (
                            <tr key={keyFor(row, index)} className="hover:bg-background-alt/60 transition-colors dark:hover:bg-white/5">
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        className={cn('text-foreground px-4 py-3.5 text-sm dark:text-white/75', column.className)}
                                    >
                                        {column.cell(row)}
                                    </td>
                                ))}
                                {actions && (
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center justify-end gap-2">{actions(row)}</div>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="divide-border-soft flex flex-col divide-y lg:hidden dark:divide-white/10">
                {data.map((row, index) => (
                    <div key={keyFor(row, index)} className="flex flex-col gap-3 p-4">
                        {columns.map((column) => {
                            if (column.hideOnMobile) return null;
                            return (
                                <div key={column.key} className="flex items-start gap-3">
                                    <span className="text-foreground-muted mt-0.5 w-24 shrink-0 text-[0.5625rem] font-bold tracking-[0.1em] uppercase dark:text-white/40">
                                        {column.header}
                                    </span>
                                    <div className={cn('text-foreground min-w-0 flex-1 text-sm dark:text-white/75', column.className)}>
                                        {column.cell(row)}
                                    </div>
                                </div>
                            );
                        })}
                        {actions && <div className="flex flex-wrap justify-end gap-2 border-t border-border-soft pt-3 dark:border-white/10">{actions(row)}</div>}
                    </div>
                ))}
            </div>

            {data.length === 0 && (
                <p className="text-foreground-muted px-4 py-10 text-center text-sm dark:text-white/40">{emptyLabel}</p>
            )}
        </section>
    );
}

export function TruncatedCell({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch {
            // El portapapeles puede no estar disponible.
        }
    };

    return (
        <button
            type="button"
            onClick={copy}
            title={text}
            className="panel-value text-foreground-muted hover:text-foreground inline-flex items-center gap-1 text-xs transition-colors dark:text-white/45 dark:hover:text-white"
        >
            …{text.slice(-8)}
            {copied ? <Check className="size-3 text-emerald-500" /> : <Clipboard className="size-3" />}
        </button>
    );
}
