import { LeafMark } from '@/components/guest/ist/leaf-mark';
import { ThemeToggle } from '@/components/common/ui/theme-toggle';
import type { SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

export default function AuthLayout({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: React.ReactNode;
}) {
    const { info } = usePage<SharedData>().props;

    return (
        <div className="bg-background text-foreground dark:bg-background-dark dark:text-foreground-dark grid min-h-svh lg:grid-cols-[1.05fr_0.95fr]">
            <Head title={`${title} · ${info?.name ?? 'IST Sucúa'}`} />
            <aside className="bg-brand relative hidden flex-col justify-between overflow-hidden p-8 text-white lg:flex xl:p-12">
                <LeafMark className="pointer-events-none absolute -right-28 -bottom-24 h-[34rem] w-[34rem] text-white/5" />
                <div className="relative z-10">
                    <Link href={route('home')} className="inline-flex items-center gap-3">
                        <span className="flex size-11 items-center justify-center bg-white p-2">
                            <img src={info?.logo || '/statics/logo-white.webp'} alt={info?.name || 'IST Sucúa'} className="size-full object-contain" />
                        </span>
                        <span className="text-sm leading-tight font-semibold text-white/80">
                            {info?.name || 'Instituto Superior Tecnológico Sucúa'}
                        </span>
                    </Link>

                    <p className="panel-label mt-14 text-white/45">Acceso / Mesa de control</p>
                    <h1 className="mt-4 max-w-lg text-4xl leading-[0.95] font-black tracking-tight text-balance uppercase xl:text-5xl">
                        La base, también se administra.
                    </h1>
                    <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">
                        Entrá al panel para gestionar el blog, la galería, los mensajes y la información del sitio.
                    </p>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-[0.625rem] text-white/35">
                    <span className="tracking-[0.16em] uppercase">Documentación IST Sucúa</span>
                    <span className="panel-value">Laravel · Inertia · React</span>
                </div>
            </aside>

            <main className="panel-canvas flex min-w-0 flex-col p-5 sm:p-8 lg:p-12">
                <div className="flex items-center justify-between gap-3">
                    <Link
                        href={route('home')}
                        className="text-foreground-muted hover:text-foreground inline-flex items-center gap-1.5 text-[0.625rem] font-bold tracking-[0.1em] uppercase transition-colors dark:text-white/45 dark:hover:text-white"
                    >
                        <ArrowLeft className="size-3.5" /> Volver al sitio
                    </Link>
                    <ThemeToggle />
                </div>

                <div className="flex flex-1 items-center justify-center py-8">
                    <div className="panel-sheet w-full max-w-md p-6 sm:p-8">
                        <p className="panel-label">Panel de administración</p>
                        <h2 className="text-brand mt-3 text-3xl leading-tight font-extrabold tracking-tight uppercase dark:text-white">
                            {title}
                        </h2>
                        {description && <p className="text-foreground-muted mt-3 text-sm leading-relaxed dark:text-white/50">{description}</p>}
                        <div className="mt-7">{children}</div>
                    </div>
                </div>

                <p className="text-foreground-muted text-center text-[0.625rem] leading-relaxed dark:text-white/35">
                    Acceso restringido al equipo autorizado del IST Sucúa.
                </p>
            </main>
        </div>
    );
}
