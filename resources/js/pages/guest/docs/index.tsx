import SiteLayout from '@/layouts/guest/site-layout';
import type { DocGroup } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';

export default function DocsIndex({ groups }: { groups: DocGroup[] }) {
    return (
        <SiteLayout
            title="Documentación"
            description="Todas las guías de la base Laravel + React + Inertia del IST Sucúa."
        >
            <section className="bg-brand text-brand-foreground">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <p className="text-sm text-white/70">
                        <Link href={route('home')} className="hover:text-white">
                            Inicio
                        </Link>{' '}
                        / Documentación
                    </p>
                    <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
                        Todo lo que necesitás para usar la base.
                    </h1>
                    <p className="mt-5 max-w-2xl text-lg text-white/75">
                        Guías de instalación, arquitectura, estilos, estado, base de datos y despliegue.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="space-y-12">
                    {groups.map((group) => (
                        <div key={group.title}>
                            <h2 className="text-brand-accent-deep dark:text-brand-secondary text-xs font-semibold tracking-[0.2em] uppercase">
                                {group.title}
                            </h2>
                            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {group.docs.map((doc) => (
                                    <Link
                                        key={doc.slug}
                                        href={route('docs.show', doc.slug)}
                                        className="group border-border-soft dark:border-border-dark dark:bg-background-dark-2 hover:border-brand/40 rounded-2xl border bg-white p-5 transition-colors"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <h3 className="text-foreground dark:text-foreground-dark font-semibold">{doc.title}</h3>
                                            <ArrowUpRight className="text-foreground-muted dark:text-foreground-muted-dark group-hover:text-brand dark:group-hover:text-brand-secondary h-4 w-4 shrink-0 transition-colors" />
                                        </div>
                                        {doc.description && (
                                            <p className="text-foreground-muted dark:text-foreground-muted-dark mt-2 text-sm">{doc.description}</p>
                                        )}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-border-soft dark:border-border-dark mt-14 flex flex-col items-start justify-between gap-4 rounded-3xl border bg-background-alt p-8 sm:flex-row sm:items-center dark:bg-background-alt-dark">
                    <div>
                        <h2 className="text-foreground dark:text-foreground-dark text-2xl font-bold tracking-tight">¿Primera vez con la base?</h2>
                        <p className="text-foreground-muted dark:text-foreground-muted-dark mt-2 text-sm">
                            Empezá por la introducción y seguí con la instalación.
                        </p>
                    </div>
                    <Link
                        href={route('docs.show', 'introduccion')}
                        className="bg-brand-accent-deep hover:bg-brand-accent-deep-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                    >
                        Ver introducción <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>
        </SiteLayout>
    );
}
