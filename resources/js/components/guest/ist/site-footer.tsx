import { LeafMark } from '@/components/guest/ist/leaf-mark';
import type { InstituteInfo } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';

export function SiteFooter({ info }: { info: InstituteInfo }) {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-brand text-brand-foreground relative overflow-hidden">
            <LeafMark className="pointer-events-none absolute -top-20 -right-24 h-[30rem] w-[30rem] text-white/5" />
            <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-[1.4fr_.8fr_.8fr]">
                    <div>
                        <img src={info.logo} alt={info.name} className="size-16 object-contain brightness-0 invert" />
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
                            Documentación de la base Laravel + React + Inertia del Instituto Superior Tecnológico Sucúa.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">Documentación</h2>
                        <ul className="mt-4 space-y-3 text-sm text-white/75">
                            <li>
                                <Link href={route('docs.index')} className="hover:text-white">
                                    Todas las guías
                                </Link>
                            </li>
                            <li>
                                <Link href={route('docs.show', 'introduccion')} className="hover:text-white">
                                    Introducción
                                </Link>
                            </li>
                            <li>
                                <Link href={route('docs.show', 'instalacion')} className="hover:text-white">
                                    Instalación
                                </Link>
                            </li>
                            <li>
                                <Link href={route('docs.show', 'arquitectura')} className="hover:text-white">
                                    Arquitectura
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">Proyecto</h2>
                        <ul className="mt-4 space-y-3 text-sm text-white/75">
                            <li>
                                <Link href={route('blog.index')} className="hover:text-white">
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link href={route('contact')} className="hover:text-white">
                                    Contacto
                                </Link>
                            </li>
                            <li>
                                <a href="https://istsucua.edu.ec" target="_blank" rel="noreferrer" className="hover:text-white">
                                    Sitio del IST
                                </a>
                            </li>
                            <li>
                                <a href="https://laravel.com/docs" target="_blank" rel="noreferrer" className="hover:text-white">
                                    Laravel
                                </a>
                            </li>
                            <li>
                                <a href="https://inertiajs.com" target="_blank" rel="noreferrer" className="hover:text-white">
                                    Inertia
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {year} {info.name}. Documentación de la base.
                    </p>
                    <p className="flex items-center gap-1">
                        Sucúa · Morona Santiago · Ecuador <ArrowUpRight className="h-3 w-3" />
                    </p>
                </div>
            </div>
        </footer>
    );
}
