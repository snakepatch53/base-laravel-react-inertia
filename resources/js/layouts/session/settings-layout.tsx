import { cn } from '@/lib/utils';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import type { SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { KeyRound, Palette, Settings, UserRound } from 'lucide-react';

const tabs = [
    { label: 'Perfil', href: route('auth.profile.edit'), icon: UserRound },
    { label: 'Contraseña', href: route('auth.password.edit'), icon: KeyRound },
    { label: 'Apariencia', href: route('auth.appearance'), icon: Palette },
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
    const { url } = usePage<SharedData>();

    return (
        <DashboardLayout
            title="Ajustes"
            description="Tu cuenta, tu contraseña y la apariencia del panel."
            icon={Settings}
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Ajustes', href: route('auth.profile.edit') },
            ]}
            context={
                <nav className="border-border-soft flex w-full flex-wrap gap-1 rounded-sm border p-1 dark:border-white/10">
                    {tabs.map((tab) => {
                        const active = url.startsWith(tab.href);
                        return (
                            <Link
                                key={tab.href}
                                href={tab.href}
                                className={cn(
                                    'flex items-center gap-1.5 rounded-sm px-3 py-2 text-[0.625rem] font-bold tracking-[0.1em] uppercase transition-colors',
                                    active
                                        ? 'bg-brand-accent/10 text-brand-accent-deep dark:bg-brand-accent/15 dark:text-brand-secondary'
                                        : 'text-foreground-muted hover:bg-background-alt hover:text-foreground dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white',
                                )}
                            >
                                <tab.icon className="size-3.5" />
                                {tab.label}
                            </Link>
                        );
                    })}
                </nav>
            }
        >
            <div className="max-w-3xl">{children}</div>
        </DashboardLayout>
    );
}
