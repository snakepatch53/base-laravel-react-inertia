import { Button } from '@/components/common/ui/button';
import { Panel, SectionHeader } from '@/components/common/ui/panel';
import { DataTable, type DataTableColumn } from '@/components/common/ui/table';
import { StatCard } from '@/components/session/dashboard/stat-card';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import { formatDate, formatNumber } from '@/lib/format';
import type { DocGroup, LeadT, PostT } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, Contact, FileText, Images, LayoutDashboard, Plus, Users } from 'lucide-react';

type Stats = {
    posts: number;
    images: number;
    leads: number;
    users: number;
    docs: number;
};

export default function Dashboard({
    stats,
    recentPosts,
    recentLeads,
    groups,
}: {
    stats: Stats;
    recentPosts: PostT[];
    recentLeads: LeadT[];
    groups: DocGroup[];
}) {
    const postColumns: DataTableColumn<PostT>[] = [
        {
            key: 'image',
            header: 'Portada',
            hideOnMobile: true,
            cell: (post) =>
                post.image ? (
                    <img src={post.image.url} alt={post.image.alt || post.title} className="h-10 w-14 rounded-sm object-cover" />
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
        { key: 'author', header: 'Autor', cell: (post) => <span className="whitespace-nowrap">{post.author}</span> },
        {
            key: 'date',
            header: 'Fecha',
            cell: (post) => <span className="panel-value text-xs whitespace-nowrap">{formatDate(post.created_at)}</span>,
        },
    ];

    const leadColumns: DataTableColumn<LeadT>[] = [
        {
            key: 'name',
            header: 'Lead',
            cell: (lead) => (
                <div className="min-w-0">
                    <p className="truncate font-medium">{lead.name}</p>
                    <p className="text-foreground-muted truncate text-xs dark:text-white/40">{lead.content?.name || lead.content?.email || 'Sin datos'}</p>
                </div>
            ),
        },
        { key: 'subject', header: 'Motivo', cell: (lead) => lead.content?.subject || lead.content?.service || 'Consulta' },
        { key: 'date', header: 'Fecha', cell: (lead) => <span className="panel-value text-xs">{formatDate(lead.created_at)}</span> },
    ];

    return (
        <DashboardLayout
            title="Panel"
            description="Resumen del contenido del sitio y de la actividad reciente."
            icon={LayoutDashboard}
            breadcrumbs={[{ title: 'Panel', href: route('auth.home') }]}
            actions={
                <>
                    <Button as={Link} href={route('home')} target="_blank" rel="noreferrer noopener" variant="outline" icon={ArrowUpRight} label="Ver sitio" />
                    <Button as={Link} href={route('auth.posts.index')} icon={Plus} label="Nueva publicación" />
                </>
            }
        >
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                <StatCard label="Publicaciones" value={formatNumber(stats.posts)} hint="Entradas del blog" icon={FileText} />
                <StatCard label="Imágenes" value={formatNumber(stats.images)} hint="Galería del sitio" icon={Images} />
                <StatCard label="Leads" value={formatNumber(stats.leads)} hint="Contactos recibidos" icon={Contact} />
                <StatCard label="Usuarios" value={formatNumber(stats.users)} hint="Cuentas del panel" icon={Users} />
                <StatCard label="Guías" value={formatNumber(stats.docs)} hint="Archivos en docs/*.md" icon={FileText} />
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
                <DataTable
                    columns={postColumns}
                    data={recentPosts}
                    getRowKey={(post) => post.id}
                    emptyLabel="Todavía no hay publicaciones."
                    header={
                        <SectionHeader
                            title="Últimas publicaciones"
                            description="Las entradas más recientes del blog."
                            actions={
                                <Button as={Link} href={route('auth.posts.index')} variant="ghost" size="sm" icon={ArrowUpRight} label="Ver todas" />
                            }
                        />
                    }
                    actions={(post) => (
                        <Button
                            as={Link}
                            href={route('auth.posts.index')}
                            size="sm"
                            variant="outline"
                            icon={ArrowUpRight}
                            label="Abrir"
                        />
                    )}
                />

                <Panel className="flex flex-col gap-4 p-5">
                    <SectionHeader title="Documentación" description="La guía del proyecto se edita como markdown." />
                    <p className="text-foreground-muted text-sm leading-relaxed dark:text-white/50">
                        Las páginas de <span className="panel-value text-foreground dark:text-white">docs/*.md</span> son la fuente de verdad del sitio
                        público. El panel no las duplica: solo enlaza a la documentación publicada.
                    </p>
                    <div className="flex flex-col gap-3">
                        {groups.map((group) => (
                            <div key={group.title}>
                                <p className="panel-label text-brand-accent-deep dark:text-brand-secondary">{group.title}</p>
                                <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                                    {group.docs.map((doc) => (
                                        <li key={doc.slug}>
                                            <Link
                                                href={route('docs.show', doc.slug)}
                                                target="_blank"
                                                rel="noreferrer noopener"
                                                className="text-foreground-muted hover:text-brand dark:hover:text-brand-secondary text-sm transition-colors dark:text-white/60"
                                            >
                                                {doc.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-border-soft pt-4 dark:border-white/10">
                        <Button as={Link} href={route('docs.index')} target="_blank" rel="noreferrer noopener" variant="outline" icon={ArrowUpRight} label="Abrir docs" />
                        <Button as={Link} href={route('blog.index')} target="_blank" rel="noreferrer noopener" variant="ghost" icon={ArrowUpRight} label="Ver blog" />
                    </div>
                </Panel>
            </div>

            <DataTable
                columns={leadColumns}
                data={recentLeads}
                getRowKey={(lead) => lead.id}
                emptyLabel="Todavía no hay leads."
                header={
                    <SectionHeader
                        title="Últimos leads"
                        description="Contactos recibidos desde el sitio."
                        actions={<Button as={Link} href={route('auth.leads.index')} variant="ghost" size="sm" icon={ArrowUpRight} label="Ver bandeja" />}
                    />
                }
                actions={(lead) => (
                    <Button as={Link} href={route('auth.leads.index')} size="sm" variant="outline" icon={ArrowUpRight} label="Ver" />
                )}
            />
        </DashboardLayout>
    );
}
