import { BlogCard } from '@/components/guest/ist/blog-card';
import { CodeEditor } from '@/components/guest/ist/code-editor';
import { LeafMark } from '@/components/guest/ist/leaf-mark';
import SiteLayout from '@/layouts/guest/site-layout';
import type { BlogPost, DocGroup, InstituteInfo } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';

interface HomeProps {
    info: InstituteInfo;
    groups: DocGroup[];
    posts: BlogPost[];
}

const stack = ['Laravel 12', 'Inertia 2', 'React 19', 'Tailwind 4', 'TypeScript', 'MySQL'];

export default function Home({ info, groups, posts }: HomeProps) {
    return (
        <SiteLayout
            title="Documentación"
            description="Documentación de la base Laravel + React + Inertia del Instituto Superior Tecnológico Sucúa."
        >
            <section className="bg-brand text-brand-foreground relative overflow-hidden">
                <LeafMark className="pointer-events-none absolute top-10 -right-24 h-[38rem] w-[38rem] text-white/5" />
                <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8 lg:py-20">
                    <div>
                        <p className="flex items-center gap-3 text-sm font-medium text-white/75">
                            <span className="bg-brand-accent-deep h-px w-10" />
                            Documentación · Instituto Superior Tecnológico Sucúa
                        </p>
                        <h1 className="mt-6 max-w-3xl text-4xl leading-[1.03] font-bold tracking-tight text-balance sm:text-6xl">
                            La base, explicada de punta a punta.
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
                            Laravel, Inertia, React y Tailwind con una arquitectura por ámbitos, un blog de ejemplo y guías para
                            construir sobre la base sin empezar de cero.
                        </p>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Link
                                href={route('docs.show', 'introduccion')}
                                className="bg-brand-accent-deep hover:bg-brand-accent-deep-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors"
                            >
                                Empezar por la introducción <ArrowUpRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href={route('blog.index')}
                                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white/90 transition-colors hover:border-white/50 hover:text-white"
                            >
                                Ver el blog
                            </Link>
                        </div>
                        <ul className="mt-8 flex flex-wrap gap-2">
                            {stack.map((item) => (
                                <li key={item} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mx-auto w-full max-w-md">
                        <CodeEditor
                            filename="DocsController.php"
                            code={`public function show(string $slug): Response
{
    $doc = $this->docs->find($slug);

    return Inertia::render('guest/docs/show', [
        'doc' => $doc,
        'groups' => $this->docs->grouped(),
    ]);
}`}
                        />
                        <div className="mt-5 flex items-center justify-center gap-3">
                            <img src={info.logo_dark} alt={info.name} className="h-12 w-12 object-contain" />
                            <p className="text-xs text-white/60">Una base para aprender construyendo.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-brand-accent-deep dark:text-brand-secondary text-xs font-semibold tracking-[0.2em] uppercase">Guías</p>
                        <h2 className="text-foreground dark:text-foreground-dark mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                            Empezá por acá.
                        </h2>
                    </div>
                    <Link
                        href={route('docs.index')}
                        className="text-brand dark:text-brand-secondary inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                    >
                        Todas las guías <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {groups.map((group) => (
                        <div
                            key={group.title}
                            className="border-border-soft dark:border-border-dark dark:bg-background-dark-2 rounded-3xl border bg-white p-6"
                        >
                            <p className="text-brand-accent-deep dark:text-brand-secondary text-xs font-semibold tracking-[0.18em] uppercase">
                                {group.title}
                            </p>
                            <ul className="mt-4 space-y-2">
                                {group.docs.map((doc) => (
                                    <li key={doc.slug}>
                                        <Link
                                            href={route('docs.show', doc.slug)}
                                            className="text-foreground-muted dark:text-foreground-muted-dark hover:text-brand dark:hover:text-brand-secondary text-sm transition-colors"
                                        >
                                            {doc.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-background-alt dark:bg-background-alt-dark border-border-soft dark:border-border-dark border-y">
                <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-brand-accent-deep dark:text-brand-secondary text-xs font-semibold tracking-[0.2em] uppercase">Blog</p>
                            <h2 className="text-foreground dark:text-foreground-dark mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                                Notas y ejemplos de la base.
                            </h2>
                        </div>
                        <Link
                            href={route('blog.index')}
                            className="text-brand dark:text-brand-secondary inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                        >
                            Ver el blog <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        {posts.map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
