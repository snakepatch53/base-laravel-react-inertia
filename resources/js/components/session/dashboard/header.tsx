import { Avatar } from '@/components/common/ui/avatar';
import { Breadcrumbs } from '@/components/common/ui/breadcrumbs';
import { Dropdown, DropdownItem, DropdownSeparator } from '@/components/common/ui/dropdown';
import { ThemeToggle } from '@/components/common/ui/theme-toggle';
import useSidebar from '@/hooks/session/use-sidebar';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem, SharedData } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { ChevronDown, ExternalLink, LogOut, PanelLeft, Settings, UserRound } from 'lucide-react';

export function DashboardHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItem[] }) {
    const { sidebarToggle, layout, isMobile } = useSidebar();
    const { auth } = usePage<SharedData>().props;
    const user = auth?.user;

    return (
        <header className={cn(layout.header, 'border-border-soft dark:bg-background-dark-2 flex items-center gap-3 border-b bg-white px-4 dark:border-white/10')}>
            <button
                type="button"
                aria-label="Alternar menú lateral"
                onClick={() => sidebarToggle()}
                className="border-border-soft text-foreground-muted hover:border-brand-accent hover:text-brand-accent-deep flex size-9 items-center justify-center rounded-sm border border-transparent transition-colors dark:border-transparent dark:text-white/55 dark:hover:border-white/15 dark:hover:text-white"
            >
                <PanelLeft className="size-4" />
            </button>

            <div className="hidden min-w-0 items-center gap-2 md:flex">{<Breadcrumbs items={breadcrumbs} />}</div>

            <div className="ml-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
                <Link
                    href={route('home')}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-foreground-muted hover:text-foreground hidden items-center gap-1.5 text-[0.625rem] font-bold tracking-[0.1em] uppercase transition-colors sm:flex dark:text-white/45 dark:hover:text-white"
                >
                    Ver sitio <ExternalLink className="size-3" />
                </Link>
                {!isMobile && <ThemeToggle />}
                {user && (
                    <Dropdown
                        align="right"
                        trigger={
                            <button
                                type="button"
                                className="border-border-soft hover:bg-background-alt dark:hover:bg-background-dark flex items-center gap-2 rounded-sm border border-transparent px-1.5 py-1 transition-colors dark:border-transparent"
                            >
                                <Avatar name={user.name} size="sm" />
                                <span className="hidden min-w-0 text-left sm:block">
                                    <span className="text-foreground block max-w-32 truncate text-xs font-semibold dark:text-white/90">
                                        {user.name}
                                    </span>
                                    <span className="text-foreground-muted block max-w-32 truncate text-[0.625rem] dark:text-white/40">
                                        {user.email}
                                    </span>
                                </span>
                                <ChevronDown className="text-foreground-muted size-3.5 dark:text-white/35" />
                            </button>
                        }
                    >
                        <DropdownItem icon={UserRound} onSelect={() => router.visit(route('auth.profile.edit'))}>
                            Mi perfil
                        </DropdownItem>
                        <DropdownItem icon={Settings} onSelect={() => router.visit(route('auth.appearance'))}>
                            Apariencia
                        </DropdownItem>
                        <DropdownSeparator />
                        <DropdownItem icon={LogOut} danger onSelect={() => router.post(route('auth.logout'))}>
                            Cerrar sesión
                        </DropdownItem>
                    </Dropdown>
                )}
            </div>
        </header>
    );
}
