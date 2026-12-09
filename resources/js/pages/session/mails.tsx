import { Button } from '@/components/common/ui/button';
import { EmptyState } from '@/components/common/ui/empty-state';
import { Modal } from '@/components/common/ui/modal';
import { Pagination } from '@/components/common/ui/pagination';
import { DataTable, type DataTableColumn } from '@/components/common/ui/table';
import useCrud from '@/hooks/session/use-crud';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import { formatDateTime } from '@/lib/format';
import type { MailT, PaginationT } from '@/types';
import { Eye, Mails, Trash, X } from 'lucide-react';
import { useState } from 'react';

export default function Mailbox({ mails }: { mails: PaginationT<MailT> }) {
    const { setDeleteMode } = useCrud<MailT>('auth.mails');
    const [selected, setSelected] = useState<MailT | null>(null);

    const columns: DataTableColumn<MailT>[] = [
        {
            key: 'name',
            header: 'Remitente',
            cell: (mail) => (
                <div className="min-w-0">
                    <p className="truncate font-medium">{mail.name}</p>
                    <p className="text-foreground-muted truncate text-xs dark:text-white/40">{mail.email}</p>
                </div>
            ),
        },
        {
            key: 'phone',
            header: 'Teléfono',
            hideOnMobile: true,
            cell: (mail) => <span className="panel-value text-xs">{mail.phone || '—'}</span>,
        },
        {
            key: 'service',
            header: 'Motivo',
            cell: (mail) => mail.service || mail.servicearea || 'Consulta',
        },
        {
            key: 'date',
            header: 'Recibido',
            cell: (mail) => <span className="panel-value text-xs">{formatDateTime(mail.created_at)}</span>,
        },
    ];

    return (
        <DashboardLayout
            title="Mensajes"
            description={`${mails.total} mensaje${mails.total === 1 ? '' : 's'} recibido${mails.total === 1 ? '' : 's'}.`}
            icon={Mails}
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Mensajes', href: route('auth.mails.index') },
            ]}
        >
            {mails.data.length === 0 ? (
                <EmptyState
                    icon={Mails}
                    title="Sin mensajes"
                    description="Cuando alguien complete el formulario del sitio, la consulta va a aparecer acá."
                />
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        data={mails.data}
                        getRowKey={(mail) => mail.id}
                        emptyLabel="Todavía no hay mensajes."
                        actions={(mail) => (
                            <>
                                <Button size="sm" variant="outline" icon={Eye} label="Ver" onClick={() => setSelected(mail)} />
                                <Button size="sm" variant="danger" icon={Trash} label="Eliminar" onClick={() => setDeleteMode(mail)} />
                            </>
                        )}
                    />
                    <Pagination currentPage={mails.current_page} lastPage={mails.last_page} />
                </>
            )}

            <Modal
                open={!!selected}
                onClose={() => setSelected(null)}
                title={selected?.name}
                description={selected?.email}
                size="lg"
                footer={
                    selected && (
                        <>
                            <Button variant="outline" label="Cerrar" icon={X} onClick={() => setSelected(null)} />
                            <Button
                                variant="danger"
                                label="Eliminar mensaje"
                                icon={Trash}
                                onClick={() => {
                                    const mail = selected;
                                    setSelected(null);
                                    setDeleteMode(mail);
                                }}
                            />
                        </>
                    )
                }
            >
                {selected && (
                    <div className="flex flex-col gap-4">
                        <div className="grid gap-3 sm:grid-cols-2">
                            <Field label="Teléfono" value={selected.phone || '—'} />
                            <Field label="Recibido" value={formatDateTime(selected.created_at)} />
                            <Field label="Servicio" value={selected.service || '—'} />
                            <Field label="Zona" value={selected.servicearea || '—'} />
                            <Field label="Dirección" value={selected.address || '—'} className="sm:col-span-2" />
                        </div>
                        <div>
                            <p className="panel-label">Mensaje</p>
                            <p className="text-foreground mt-2 text-sm leading-relaxed whitespace-pre-line dark:text-white/75">
                                {selected.message || 'Sin mensaje.'}
                            </p>
                        </div>
                    </div>
                )}
            </Modal>
        </DashboardLayout>
    );
}

function Field({ label, value, className = '' }: { label: string; value: string; className?: string }) {
    return (
        <div className={className}>
            <p className="panel-label">{label}</p>
            <p className="text-foreground mt-1 text-sm dark:text-white/75">{value}</p>
        </div>
    );
}
