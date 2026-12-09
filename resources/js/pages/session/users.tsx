import { Avatar } from '@/components/common/ui/avatar';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { FormActions, FormSection } from '@/components/common/ui/form-field';
import { InputText } from '@/components/common/ui/input-text';
import { InputSearch } from '@/components/common/ui/input-search';
import { Pagination } from '@/components/common/ui/pagination';
import { InputSelect } from '@/components/common/ui/input-select';
import { DataTable, type DataTableColumn } from '@/components/common/ui/table';
import useCrud from '@/hooks/session/use-crud';
import useListFilters from '@/hooks/session/use-list-filters';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import { formatDate } from '@/lib/format';
import type { PaginationT, UserT } from '@/types';
import { Ban, Pencil, Plus, Save, Trash, Users } from 'lucide-react';

type TypeOption = { value: string; label: string };

export default function UsersPage({
    users,
    filters,
    types,
}: {
    users: PaginationT<UserT>;
    filters: { search?: string; type?: string };
    types: TypeOption[];
}) {
    const { data, errors, processing, modeForm, editing, setField, setModeForm, setDeleteMode, handleNew, handleSubmit } = useCrud<UserT>(
        'auth.users',
        { messages: { store: { success: 'Usuario creado.' }, update: { success: 'Usuario actualizado.' } } },
    );
    const { setFilter, applyFilters, resetFilters } = useListFilters('auth.users.index', filters, { search: 500 });

    const columns: DataTableColumn<UserT>[] = [
        {
            key: 'user',
            header: 'Usuario',
            cell: (user) => (
                <div className="flex items-center gap-3">
                    <Avatar name={user.name} size="sm" />
                    <div className="min-w-0">
                        <p className="truncate font-medium">{user.name}</p>
                        <p className="text-foreground-muted truncate text-xs dark:text-white/40">{user.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: 'type',
            header: 'Tipo',
            cell: (user) => <Badge tone={user.type === 'super' ? 'brand' : 'neutral'}>{user.type}</Badge>,
        },
        {
            key: 'created',
            header: 'Alta',
            hideOnMobile: true,
            cell: (user) => <span className="panel-value text-xs">{formatDate(user.created_at)}</span>,
        },
    ];

    return (
        <DashboardLayout
            title={modeForm ? (editing ? 'Editar usuario' : 'Nuevo usuario') : 'Usuarios'}
            description={modeForm ? 'Datos de acceso al panel.' : 'Cuentas con acceso al panel de administración.'}
            icon={Users}
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Usuarios', href: route('auth.users.index') },
            ]}
            context={
                !modeForm ? (
                    <>
                        <InputSearch
                            defaultValue={filters.search || ''}
                            placeholder="Buscar por nombre o correo..."
                            onSearch={(value) => setFilter('search', value)}
                            className="w-full sm:w-64"
                        />
                        <select
                            value={filters.type || 'all'}
                            onChange={(event) => applyFilters({ type: event.target.value })}
                            className="border-border-soft text-foreground focus:border-brand h-10 rounded-sm border bg-white px-3 text-sm outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                        >
                            <option value="all">Todos los tipos</option>
                            {types.map((type) => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                        {(filters.search || filters.type) && (
                            <Button variant="ghost" size="sm" label="Limpiar" onClick={resetFilters} />
                        )}
                    </>
                ) : null
            }
            actions={
                modeForm ? (
                    <>
                        <Button variant="danger" icon={Ban} label="Cancelar" type="button" onClick={() => setModeForm(false)} disabled={processing} />
                        <Button icon={Save} label="Guardar" type="submit" form="user-form" loading={processing} />
                    </>
                ) : (
                    <Button icon={Plus} label="Nuevo usuario" onClick={() => handleNew({ type: 'admin' } as UserT)} />
                )
            }
        >
            {!modeForm && (
                <>
                    <DataTable
                        columns={columns}
                        data={users.data}
                        getRowKey={(user) => user.id}
                        emptyLabel="No hay usuarios que coincidan con el filtro."
                        actions={(user) => (
                            <>
                                <Button size="sm" variant="outline" icon={Pencil} label="Editar" onClick={() => setModeForm(user)} />
                                <Button size="sm" variant="danger" icon={Trash} label="Eliminar" onClick={() => setDeleteMode(user)} />
                            </>
                        )}
                    />
                    <Pagination currentPage={users.current_page} lastPage={users.last_page} />
                </>
            )}

            {modeForm && (
                <form id="user-form" onSubmit={handleSubmit} noValidate>
                    <FormSection title="Cuenta" description="El correo se usa para iniciar sesión." icon={Users}>
                        <InputText
                            label="Nombre"
                            required
                            value={data.name ?? ''}
                            error={errors.name}
                            disabled={processing}
                            onChange={(event) => setField('name', event.target.value)}
                        />
                        <InputText
                            label="Correo"
                            type="email"
                            required
                            value={data.email ?? ''}
                            error={errors.email}
                            disabled={processing}
                            onChange={(event) => setField('email', event.target.value)}
                        />
                        <InputSelect
                            label="Tipo"
                            required
                            options={types}
                            value={data.type ?? 'admin'}
                            error={errors.type}
                            onChange={(value) => setField('type', String(value))}
                        />
                        <InputText
                            label={editing ? 'Nueva contraseña' : 'Contraseña'}
                            type="password"
                            required={!editing}
                            value={data.password ?? ''}
                            error={errors.password}
                            autoComplete="new-password"
                            disabled={processing}
                            hint={editing ? 'Dejala vacía para conservar la contraseña actual.' : undefined}
                            onChange={(event) => setField('password', event.target.value)}
                        />
                        <InputText
                            label="Confirmar contraseña"
                            type="password"
                            required={!editing}
                            value={data.password_confirmation ?? ''}
                            error={errors.password_confirmation}
                            autoComplete="new-password"
                            disabled={processing}
                            onChange={(event) => setField('password_confirmation', event.target.value)}
                        />
                        <FormActions>
                            <Button variant="outline" icon={Ban} label="Cancelar" type="button" onClick={() => setModeForm(false)} disabled={processing} />
                            <Button icon={Save} label="Guardar" type="submit" loading={processing} />
                        </FormActions>
                    </FormSection>
                </form>
            )}
        </DashboardLayout>
    );
}
