import { BlogCard } from '@/components/guest/ist/blog-card';
import SiteLayout from '@/layouts/guest/site-layout';
import type { BlogPost, Paginated } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function BlogIndex({ posts }: { posts: Paginated<BlogPost> }) {
    return (
        <SiteLayout title="Blog" description="Notas y ejemplos sobre la base Laravel + React + Inertia del IST Sucúa.">
            <section className="bg-brand text-brand-foreground">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <p className="text-sm text-white/70">
                        <Link href={route('home')} className="hover:text-white">
                            Inicio
                        </Link>{' '}
                        / Blog
                    </p>
                    <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
                        Notas y ejemplos de la base.
                    </h1>
                    <p className="mt-5 max-w-2xl text-lg text-white/75">
                        Artículos sobre la arquitectura, los formularios, la base de datos y el flujo de trabajo del proyecto.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-6 md:grid-cols-2">
                    {posts.data.map((post) => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                </div>

                {posts.data.length === 0 && (
                    <p className="text-foreground-muted dark:text-foreground-muted-dark">Todavía no hay entradas publicadas.</p>
                )}

                {(posts.prev_page_url || posts.next_page_url) && (
                    <div className="border-border-soft dark:border-border-dark mt-10 flex items-center justify-between border-t pt-6">
                        {posts.prev_page_url ? (
                            <Link
                                href={posts.prev_page_url}
                                className="text-brand dark:text-brand-secondary inline-flex items-center gap-2 text-sm font-semibold"
                            >
                                <ArrowLeft className="h-4 w-4" /> Anterior
                            </Link>
                        ) : (
                            <span />
                        )}
                        <span className="text-foreground-muted dark:text-foreground-muted-dark text-sm">
                            Página {posts.current_page} de {posts.last_page}
                        </span>
                        {posts.next_page_url ? (
                            <Link
                                href={posts.next_page_url}
                                className="text-brand dark:text-brand-secondary inline-flex items-center gap-2 text-sm font-semibold"
                            >
                                Siguiente <ArrowRight className="h-4 w-4" />
                            </Link>
                        ) : (
                            <span />
                        )}
                    </div>
                )}
            </section>
        </SiteLayout>
    );
}
