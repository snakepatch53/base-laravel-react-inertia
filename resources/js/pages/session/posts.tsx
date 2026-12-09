import { Button } from '@/components/common/ui/button';
import { FormActions, FormSection } from '@/components/common/ui/form-field';
import { InputText } from '@/components/common/ui/input-text';
import { Pagination } from '@/components/common/ui/pagination';
import { DataTable, type DataTableColumn } from '@/components/common/ui/table';
import { InputImagePicker } from '@/components/session/form/input-image-picker';
import { InputMarkdown } from '@/components/session/form/input-markdown';
import { InputTags } from '@/components/session/form/input-tags';
import useCrud from '@/hooks/session/use-crud';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import { formatDate } from '@/lib/format';
import { slugify } from '@/lib/slug';
import type { ImageT, PaginationT, PostT } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, Ban, FileText, Pencil, Plus, Save, Trash } from 'lucide-react';

export default function Posts({ posts }: { posts: PaginationT<PostT>; images: ImageT[] }) {
    const { data, errors, processing, modeForm, editing, setField, setModeForm, setDeleteMode, handleNew, handleSubmit } = useCrud<PostT>(
        'auth.posts',
        { messages: { store: { success: 'Publicación creada.' }, update: { success: 'Publicación actualizada.' } } },
    );

    const columns: DataTableColumn<PostT>[] = [
        {
            key: 'image',
            header: 'Portada',
            hideOnMobile: true,
            cell: (post) =>
                post.image ? (
                    <img src={post.image.url} alt={post.image.alt || post.title} className="h-12 w-16 rounded-sm object-cover" />
                ) : (
                    <span className="text-foreground-muted text-xs dark:text-white/40">Sin imagen</span>
                ),
        },
        {
            key: 'title',
            header: 'Publicación',
            cell: (post) => (
                <div className="min-w-0">
                    <p className="truncate font-medium">{post.title}</p>
                    <p className="panel-value text-foreground-muted truncate text-[0.625rem] dark:text-white/35">{post.slug}</p>
                </div>
            ),
        },
        { key: 'author', header: 'Autor', cell: (post) => post.author },
        {
            key: 'tags',
            header: 'Etiquetas',
            hideOnMobile: true,
            cell: (post) => <span className="text-foreground-muted text-xs dark:text-white/45">{post.tags_list?.slice(0, 3).join(' · ') || '—'}</span>,
        },
        { key: 'date', header: 'Fecha', cell: (post) => <span className="panel-value text-xs">{formatDate(post.created_at)}</span> },
    ];

    return (
        <DashboardLayout
            title={modeForm ? (editing ? 'Editar publicación' : 'Nueva publicación') : 'Blog'}
            description={modeForm ? 'Completá los datos de la entrada.' : 'Publicaciones del blog y su portada.'}
            icon={FileText}
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Blog', href: route('auth.posts.index') },
            ]}
            actions={
                modeForm ? (
                    <>
                        <Button variant="danger" icon={Ban} label="Cancelar" type="button" onClick={() => setModeForm(false)} disabled={processing} />
                        <Button icon={Save} label="Guardar" type="submit" form="post-form" loading={processing} />
                    </>
                ) : (
                    <Button icon={Plus} label="Nueva publicación" onClick={() => handleNew({} as PostT)} />
                )
            }
        >
            {!modeForm && (
                <>
                    <DataTable
                        columns={columns}
                        data={posts.data}
                        getRowKey={(post) => post.id}
                        emptyLabel="Todavía no hay publicaciones."
                        actions={(post) => (
                            <>
                                <Button
                                    as={Link}
                                    href={route('blog.show', post.slug)}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    size="sm"
                                    variant="ghost"
                                    icon={ArrowUpRight}
                                    label="Ver"
                                />
                                <Button size="sm" variant="outline" icon={Pencil} label="Editar" onClick={() => setModeForm(post)} />
                                <Button size="sm" variant="danger" icon={Trash} label="Eliminar" onClick={() => setDeleteMode(post)} />
                            </>
                        )}
                    />
                    <Pagination currentPage={posts.current_page} lastPage={posts.last_page} />
                </>
            )}

            {modeForm && (
                <form id="post-form" onSubmit={handleSubmit} noValidate>
                    <FormSection title="Publicación" description="El slug se genera desde el título y se puede ajustar." icon={FileText}>
                        <InputText
                            label="Título"
                            required
                            value={data.title ?? ''}
                            error={errors.title}
                            disabled={processing}
                            onChange={(event) => {
                                const value = event.target.value;
                                setField('title', value);
                                if (!editing) setField('slug', slugify(value));
                            }}
                        />
                        <InputText
                            label="Slug"
                            required
                            value={data.slug ?? ''}
                            error={errors.slug}
                            disabled={processing}
                            onChange={(event) => setField('slug', event.target.value)}
                        />
                        <InputText
                            label="Autor"
                            required
                            value={data.author ?? ''}
                            error={errors.author}
                            disabled={processing}
                            onChange={(event) => setField('author', event.target.value)}
                        />
                        <InputImagePicker
                            value={data.image_id}
                            error={errors.image_id}
                            required
                            onChange={(value) => setField('image_id', value ?? 0)}
                        />
                        <InputText
                            label="Descripción"
                            value={data.description ?? ''}
                            error={errors.description}
                            disabled={processing}
                            onChange={(event) => setField('description', event.target.value)}
                            placeholder="Resumen que aparece en el listado del blog"
                            className="lg:col-span-2"
                        />
                        <InputTags value={data.tags ?? ''} error={errors.tags} disabled={processing} onChange={(value) => setField('tags', value)} />
                        <InputMarkdown
                            value={data.content ?? ''}
                            error={errors.content}
                            disabled={processing}
                            onChange={(value) => setField('content', value)}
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
