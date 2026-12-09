import { Button } from '@/components/common/ui/button';
import { EmptyState } from '@/components/common/ui/empty-state';
import { Modal } from '@/components/common/ui/modal';
import { Pagination } from '@/components/common/ui/pagination';
import { DataTable, type DataTableColumn } from '@/components/common/ui/table';
import { openConfirmModal } from '@/hooks/session/use-confirm-modal';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import { formatDateTime } from '@/lib/format';
import { LEAD_FIELD_LABELS } from '@/lib/info';
import type { LeadT, PaginationT } from '@/types';
import { router } from '@inertiajs/react';
import { Contact, Eye, Trash, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-toastify';

export default function Leads({ leads }: { leads: PaginationT<LeadT> }) {
    const [selected, setSelected] = useState<LeadT | null>(null);

    const deleteLead = (lead: LeadT) => {
        openConfirmModal('Eliminar lead', 'Esta acción no se puede deshacer. ¿Querés continuar?', () => {
            router.delete(route('auth.leads.destroy', lead.id), {
                preserveScroll: true,
                onSuccess: () => toast.success('Lead eliminado.'),
                onError: (errors) => toast.error(Object.values(errors)[0] as string),
            });
        });
    };

    const columns: DataTableColumn<LeadT>[] = [
        {
            key: 'lead',
            header: 'Lead',
            cell: (lead) => (
                <div className="min-w-0">
                    <p className="truncate font-medium">{lead.name}</p>
                    <p className="text-foreground-muted truncate text-xs dark:text-white/40">
                        {lead.content?.name || lead.content?.email || 'Sin datos'}
                    </p>
                </div>
            ),
        },
        {
            key: 'email',
            header: 'Contacto',
            hideOnMobile: true,
            cell: (lead) => (
                <div className="min-w-0">
                    <p className="truncate text-sm">{lead.content?.email || '—'}</p>
                    <p className="panel-value text-foreground-muted truncate text-[0.625rem] dark:text-white/35">{lead.content?.phone || '—'}</p>
                </div>
            ),
        },
        {
            key: 'service',
            header: 'Motivo',
            cell: (lead) => lead.content?.subject || lead.content?.service || lead.content?.servicearea || 'Consulta',
        },
        {
            key: 'date',
            header: 'Recibido',
            cell: (lead) => <span className="panel-value text-xs whitespace-nowrap">{formatDateTime(lead.created_at)}</span>,
        },
    ];

    return (
        <DashboardLayout
            title="Leads"
            description={`${leads.total} lead${leads.total === 1 ? '' : 's'} recibido${leads.total === 1 ? '' : 's'}.`}
            icon={Contact}
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Leads', href: route('auth.leads.index') },
            ]}
        >
            {leads.data.length === 0 ? (
                <EmptyState
                    icon={Contact}
                    title="Sin leads"
                    description="Cuando alguien complete un formulario del sitio, el lead va a aparecer acá."
                />
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        data={leads.data}
                        getRowKey={(lead) => lead.id}
                        emptyLabel="Todavía no hay leads."
                        actions={(lead) => (
                            <>
                                <Button size="sm" variant="outline" icon={Eye} label="Ver" onClick={() => setSelected(lead)} />
                                <Button size="sm" variant="danger" icon={Trash} label="Eliminar" onClick={() => deleteLead(lead)} />
                            </>
                        )}
                    />
                    <Pagination currentPage={leads.current_page} lastPage={leads.last_page} />
                </>
            )}

            <Modal
                open={!!selected}
                onClose={() => setSelected(null)}
                title={selected?.name}
                description={selected?.content?.email || selected?.content?.phone || undefined}
                size="lg"
                footer={
                    selected && (
                        <>
                            <Button variant="outline" label="Cerrar" icon={X} onClick={() => setSelected(null)} />
                            <Button
                                variant="danger"
                                label="Eliminar lead"
                                icon={Trash}
                                onClick={() => {
                                    const lead = selected;
                                    setSelected(null);
                                    deleteLead(lead);
                                }}
                            />
                        </>
                    )
                }
            >
                {selected && <LeadDetail lead={selected} />}
            </Modal>
        </DashboardLayout>
    );
}

function LeadDetail({ lead }: { lead: LeadT }) {
    const entries = Object.entries(lead.content ?? {});

    return (
        <div className="flex flex-col gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Recibido" value={formatDateTime(lead.created_at)} />
                <Field label="Etiqueta" value={lead.name} />
            </div>
            <div className="border-border-soft flex flex-col gap-4 border-t pt-4 dark:border-white/10">
                {entries.length === 0 && <p className="text-foreground-muted text-sm dark:text-white/45">El lead no tiene contenido.</p>}
                {entries.map(([key, value]) => (
                    <Field key={key} label={LEAD_FIELD_LABELS[key] || key} value={formatValue(value)} multiline={key === 'message'} />
                ))}
            </div>
        </div>
    );
}

function Field({ label, value, multiline = false }: { label: string; value: string; multiline?: boolean }) {
    return (
        <div>
            <p className="panel-label">{label}</p>
            <p className={`text-foreground mt-1 text-sm dark:text-white/75 ${multiline ? 'leading-relaxed whitespace-pre-line' : ''}`}>{value}</p>
        </div>
    );
}

function formatValue(value: unknown): string {
    if (value === null || value === undefined || value === '') return '—';
    if (Array.isArray(value)) return value.map((item) => formatValue(item)).join(', ');
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    return String(value);
}
