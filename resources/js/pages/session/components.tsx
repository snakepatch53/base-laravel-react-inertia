import { Alert } from '@/components/common/ui/alert';
import { Avatar } from '@/components/common/ui/avatar';
import { Badge, StatusBadge } from '@/components/common/ui/badge';
import { Breadcrumbs } from '@/components/common/ui/breadcrumbs';
import { Button } from '@/components/common/ui/button';
import { InputCheckbox } from '@/components/common/ui/input-checkbox';
import { InputSwitch } from '@/components/common/ui/input-switch';
import { Dropdown, DropdownItem, DropdownSeparator } from '@/components/common/ui/dropdown';
import { EmptyState } from '@/components/common/ui/empty-state';
import { FormSection } from '@/components/common/ui/form-field';
import { InputText } from '@/components/common/ui/input-text';
import { InputSearch } from '@/components/common/ui/input-search';
import { InputTextarea } from '@/components/common/ui/input-textarea';
import { Modal } from '@/components/common/ui/modal';
import { Panel, SectionHeader } from '@/components/common/ui/panel';
import { Pagination } from '@/components/common/ui/pagination';
import { InputSelect } from '@/components/common/ui/input-select';
import { Skeleton, Spinner } from '@/components/common/ui/spinner';
import { DataTable, type DataTableColumn } from '@/components/common/ui/table';
import { ThemeToggle } from '@/components/common/ui/theme-toggle';
import { StatCard } from '@/components/session/dashboard/stat-card';
import { InputTags } from '@/components/session/form/input-tags';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import { Blocks, Check, ChevronDown, FileText, Contact, Images, Plus, Save, Trash } from 'lucide-react';
import { useState } from 'react';

type DemoRow = { id: number; name: string; status: string; date: string };

const rows: DemoRow[] = [
    { id: 1, name: 'Primera entrada', status: 'Publicada', date: '12 mar' },
    { id: 2, name: 'Segunda entrada', status: 'Borrador', date: '18 mar' },
];

export default function Components() {
    const [modalOpen, setModalOpen] = useState(false);
    const [checked, setChecked] = useState(true);
    const [switched, setSwitched] = useState(false);
    const [tags, setTags] = useState('laravel\nreact');
    const [type, setType] = useState<string | number>('admin');

    const columns: DataTableColumn<DemoRow>[] = [
        { key: 'id', header: 'ID', cell: (row) => <span className="panel-value text-xs">{row.id}</span> },
        { key: 'name', header: 'Nombre', cell: (row) => row.name },
        { key: 'status', header: 'Estado', cell: (row) => <Badge tone={row.status === 'Publicada' ? 'success' : 'warning'}>{row.status}</Badge> },
        { key: 'date', header: 'Fecha', hideOnMobile: true, cell: (row) => <span className="panel-value text-xs">{row.date}</span> },
    ];

    return (
        <DashboardLayout
            title="Biblioteca UI"
            description="Componentes propios del panel para reutilizar en las próximas pantallas."
            icon={Blocks}
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Componentes', href: route('auth.components') },
            ]}
            actions={<Button variant="outline" icon={FileText} label="Ver documentación" as="a" href={route('docs.show', 'panel')} target="_blank" />}
        >
            <Panel className="flex flex-col gap-5 p-5 sm:p-7">
                <SectionHeader title="Botones" description="Variantes, tamaños, iconos y estados." />
                <div className="flex flex-wrap items-center gap-2">
                    <Button label="Primario" icon={Plus} />
                    <Button variant="accent" label="Acento" icon={Check} />
                    <Button variant="outline" label="Outline" icon={Save} />
                    <Button variant="ghost" label="Ghost" icon={ChevronDown} />
                    <Button variant="danger" label="Peligro" icon={Trash} />
                    <Button variant="link" label="Enlace" />
                    <Button label="Cargando" loading />
                    <Button label="Deshabilitado" disabled />
                    <Button size="sm" label="Pequeño" />
                    <Button size="lg" label="Grande" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Button size="icon" icon={Plus} aria-label="Agregar" />
                    <ThemeToggle />
                    <Dropdown
                        trigger={
                            <Button variant="outline" icon={ChevronDown} iconRight label="Abrir menú" />
                        }
                    >
                        <DropdownItem icon={FileText}>Editar</DropdownItem>
                        <DropdownItem icon={Images}>Cambiar portada</DropdownItem>
                        <DropdownSeparator />
                        <DropdownItem icon={Trash} danger>
                            Eliminar
                        </DropdownItem>
                    </Dropdown>
                </div>
            </Panel>

            <FormSection title="Formularios" description="Campos con etiqueta, ayuda y error." columns={2}>
                <InputText label="Nombre" placeholder="Ej. Blog del IST" />
                <InputText label="Correo" type="email" placeholder="hola@istsucua.edu.ec" />
                <InputSelect
                    label="Tipo"
                    value={type}
                    onChange={setType}
                    options={[
                        { value: 'admin', label: 'Administrador' },
                        { value: 'super', label: 'Superadministrador' },
                    ]}
                />
                <InputSearch placeholder="Buscar..." onSearch={() => {}} />
                <InputTextarea label="Descripción" placeholder="Un resumen breve..." className="lg:col-span-2" />
                <InputTags value={tags} onChange={setTags} />
                <div className="flex flex-col gap-4 lg:col-span-2 sm:flex-row sm:items-center sm:gap-10">
                    <InputCheckbox label="Publicar al guardar" checked={checked} onChange={setChecked} />
                    <InputSwitch label="Destacar en la portada" checked={switched} onChange={setSwitched} />
                </div>
            </FormSection>

            <Panel className="flex flex-col gap-5 p-5 sm:p-7">
                <SectionHeader title="Feedback" description="Mensajes, estados y carga." />
                <div className="grid gap-3 lg:grid-cols-2">
                    <Alert tone="info" title="Información">El contenido se guarda en la base de datos.</Alert>
                    <Alert tone="success" title="Listo">Los cambios se aplicaron correctamente.</Alert>
                    <Alert tone="warning" title="Atención">Revisá los campos antes de continuar.</Alert>
                    <Alert tone="danger" title="Error">No se pudo conectar con el servidor.</Alert>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Badge>Neutral</Badge>
                    <Badge tone="brand">Marca</Badge>
                    <Badge tone="success">Publicado</Badge>
                    <Badge tone="warning">Borrador</Badge>
                    <Badge tone="danger">Error</Badge>
                    <StatusBadge label="Activo" tone="success" />
                    <Spinner />
                    <Skeleton className="h-6 w-32" />
                </div>
            </Panel>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Publicaciones" value="12" hint="Entradas del blog" icon={FileText} />
                <StatCard label="Imágenes" value="48" hint="Galería" icon={Images} />
                <StatCard label="Leads" value="6" hint="Contactos" icon={Contact} />
                <StatCard label="Usuarios" value="3" hint="Cuentas" icon={Blocks} />
            </div>

            <Panel className="flex flex-col gap-4 p-5 sm:p-7">
                <SectionHeader title="Datos" description="Tabla responsive con acciones y paginación." />
                <DataTable
                    columns={columns}
                    data={rows}
                    getRowKey={(row) => row.id}
                    actions={() => (
                        <>
                            <Button size="sm" variant="outline" label="Editar" />
                            <Button size="sm" variant="danger" label="Eliminar" />
                        </>
                    )}
                />
                <Pagination currentPage={1} lastPage={3} />
            </Panel>

            <Panel className="flex flex-col gap-5 p-5 sm:p-7">
                <SectionHeader title="Navegación y superposiciones" description="Migas, avatares y modales." />
                <div className="flex flex-wrap items-center gap-4">
                    <Breadcrumbs items={[{ title: 'Panel', href: route('auth.home') }, { title: 'Componentes', href: route('auth.components') }]} />
                    <Avatar name="Admin IST" />
                    <Button variant="outline" label="Abrir modal" onClick={() => setModalOpen(true)} />
                </div>
                <EmptyState
                    icon={Blocks}
                    title="Sin contenido"
                    description="Este es el estado vacío que usan las tablas y galerías."
                >
                    <Button label="Crear contenido" icon={Plus} />
                </EmptyState>
            </Panel>

            <Modal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Modal de ejemplo"
                description="Superposición accesible con cierre por Escape."
                footer={
                    <>
                        <Button variant="outline" label="Cancelar" onClick={() => setModalOpen(false)} />
                        <Button label="Confirmar" onClick={() => setModalOpen(false)} />
                    </>
                }
            >
                <p className="text-foreground-muted text-sm leading-relaxed dark:text-white/50">
                    El modal se monta en el body, bloquea el scroll y devuelve el foco al cerrarse. Se usa para confirmaciones, detalles y
                    formularios cortos.
                </p>
            </Modal>
        </DashboardLayout>
    );
}
