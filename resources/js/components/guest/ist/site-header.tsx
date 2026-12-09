import { ThemeToggle } from '@/components/common/theme-toggle';
import { cn } from '@/lib/utils';
import type { InstituteInfo } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
    { label: 'Documentación', href: 'docs.index', path: '/docs' },
    { label: 'Blog', href: 'blog.index', path: '/blog' },
] as const;

export function SiteHeader({ info }: { info: InstituteInfo }) {
    const [open, setOpen] = useState(false);
    const { url } = usePage();
    const active = (path: string) => (path === '/' ? url === '/' : url.startsWith(path));

    return (
        <header className="border-border-soft bg-background/90 dark:bg-background-dark/90 dark:border-border-dark sticky top-0 z-50 border-b backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
                <Link href={route('home')} className="flex items-center gap-3" onClick={() => setOpen(false)}>
                    <img src={info.logo} alt={info.name} className="h-11 w-11 object-contain dark:hidden" />
                    <img src={info.logo_dark} alt={info.name} className="hidden h-11 w-11 object-contain dark:block" />
                    <span className="text-foreground dark:text-foreground-dark hidden text-sm leading-tight font-semibold sm:block">
                        Documentación
                        <br />
                        <span className="text-brand-accent-deep dark:text-brand-secondary">Base Laravel + React</span>
                    </span>
                </Link>

                <nav className="ml-auto hidden items-center gap-1 lg:flex">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={route(item.href)}
                            className={cn(
                                'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                                active(item.path)
                                    ? 'bg-brand/10 text-brand dark:text-foreground-dark dark:bg-white/10'
                                    : 'text-foreground-muted dark:text-foreground-muted-dark hover:text-foreground dark:hover:text-foreground-dark',
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="ml-auto flex items-center gap-2 lg:ml-0">
                    <ThemeToggle />
                    <Link
                        href={route('docs.show', 'introduccion')}
                        className="bg-brand-accent-deep hover:bg-brand-accent-deep-hover hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-colors sm:inline-flex"
                    >
                        Empezar
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen((value) => !value)}
                        className="text-foreground dark:text-foreground-dark inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
                        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={open}
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {open && (
                <div className="border-border-soft bg-background dark:bg-background-dark dark:border-border-dark border-t lg:hidden">
                    <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={route(item.href)}
                                onClick={() => setOpen(false)}
                                className={cn(
                                    'rounded-xl px-4 py-3 text-sm font-medium',
                                    active(item.path)
                                        ? 'bg-brand/10 text-brand dark:text-foreground-dark dark:bg-white/10'
                                        : 'text-foreground-muted dark:text-foreground-muted-dark',
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href={route('docs.show', 'introduccion')}
                            onClick={() => setOpen(false)}
                            className="bg-brand-accent-deep hover:bg-brand-accent-deep-hover mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-white"
                        >
                            Empezar
                            <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
