import { Avatar } from '@/components/common/ui/avatar';
import { ThemeToggle } from '@/components/common/ui/theme-toggle';
import useSidebar from '@/hooks/session/use-sidebar';
import { cn } from '@/lib/utils';
import type { InstituteInfo, SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    Blocks,
    FileText,
    Images,
    Info,
    LayoutDashboard,
    LogOut,
    Contact,
    Settings,
    Users,
    type LucideIcon,
} from 'lucide-react';

type Item = {
    label: string;
    href: string;
    icon: LucideIcon;
    exact?: boolean;
};

const mainItems: Item[] = [
    { label: 'Panel', href: route('auth.home'), icon: LayoutDashboard, exact: true },
    { label: 'Blog', href: route('auth.posts.index'), icon: FileText },
    { label: 'Imágenes', href: route('auth.images.index'), icon: Images },
    { label: 'Información', href: route('auth.infos.index'), icon: Info },
    { label: 'Leads', href: route('auth.leads.index'), icon: Contact },
    { label: 'Usuarios', href: route('auth.users.index'), icon: Users },
];

const systemItems: Item[] = [
    { label: 'Componentes', href: route('auth.components' as any), icon: Blocks },
    { label: 'Mi perfil', href: route('auth.profile.edit'), icon: Settings },
];

export function DashboardSidebar() {
    const { sidebarOpen, layout, isMobile, sidebarToggle } = useSidebar();
    const { info, auth } = usePage<SharedData & { info: InstituteInfo }>().props;
    const user = auth?.user;
    const brandName = info?.name?.replace(/^Instituto Superior Tecnológico\s+/i, 'IST ') ?? 'IST Sucúa';

    return (
        <aside className={cn(layout.sidebar, 'p-3', !sidebarOpen && 'md:px-2')}>
            <Link
                href={route('auth.home')}
                onClick={() => isMobile && sidebarToggle(false)}
                className={cn(
                    'flex items-center gap-3 border-b border-white/12 px-1 pb-4 transition-opacity hover:opacity-90',
                    !sidebarOpen && 'justify-center',
                )}
                title={!sidebarOpen ? info?.name : undefined}
                aria-label={info?.name || 'IST Sucúa'}
            >
                <img
                    src={info.favicon_dark}
                    alt=""
                    className={cn('h-10 w-auto shrink-0 object-contain', !sidebarOpen && 'h-8')}
                />
                {sidebarOpen && (
                    <span className="min-w-0">
                        <span className="block truncate text-xs leading-tight font-extrabold tracking-tight text-white uppercase">{brandName}</span>
                        <span className="mt-1 block text-[0.625rem] font-bold tracking-[0.16em] text-white/55 uppercase">Mesa de control</span>
                    </span>
                )}
            </Link>

            <div className={cn('scroll-style mt-4 flex min-h-0 flex-1 flex-col gap-5 overflow-x-hidden overflow-y-auto', !sidebarOpen && 'items-center')}>
                <SidebarGroup label="Contenido" collapsed={!sidebarOpen}>
                    {mainItems.map((item) => (
                        <SidebarItem key={item.href} item={item} collapsed={!sidebarOpen} />
                    ))}
                </SidebarGroup>
                <SidebarGroup label="Sistema" collapsed={!sidebarOpen}>
                    {systemItems.map((item) => (
                        <SidebarItem key={item.href} item={item} collapsed={!sidebarOpen} />
                    ))}
                </SidebarGroup>
            </div>

            <div className={cn('mt-3 flex flex-col gap-3 border-t border-white/12 pt-3', !sidebarOpen && 'items-center')}>
                <ThemeToggle variant="sidebar" compact={!sidebarOpen} className={cn(!sidebarOpen && 'flex-col')} />
                {user && (
                    <div className={cn('flex items-center gap-2 px-1', !sidebarOpen && 'justify-center px-0')}>
                        <Avatar name={user.name} size="sm" className="border-white/15 bg-white/12 text-white" />
                        {sidebarOpen && (
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold text-white/90">{user.name}</p>
                                <p className="truncate text-[0.625rem] text-white/55">{user.email}</p>
                            </div>
                        )}
                        {sidebarOpen && (
                            <Link
                                href={route('auth.logout')}
                                method="post"
                                as="button"
                                aria-label="Cerrar sesión"
                                className="flex size-7 items-center justify-center text-white/50 transition-colors hover:text-white"
                            >
                                <LogOut className="size-3.5" />
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </aside>
    );
}

function SidebarGroup({ label, collapsed, children }: { label: string; collapsed: boolean; children: React.ReactNode }) {
    return (
        <div className="flex w-full flex-col gap-1">
            {!collapsed && (
                <span className="px-2 text-[0.625rem] font-bold tracking-[0.16em] text-white/60 uppercase">{label}</span>
            )}
            <div className="flex flex-col gap-0.5">{children}</div>
        </div>
    );
}

function SidebarItem({ item, collapsed }: { item: Item; collapsed: boolean }) {
    const { url } = usePage();
    const { isMobile, sidebarToggle } = useSidebar();
    const active = item.exact ? url === item.href : url === item.href || url.startsWith(`${item.href}/`) || url.startsWith(`${item.href}?`);

    return (
        <Link
            href={item.href}
            onClick={() => isMobile && sidebarToggle(false)}
            title={collapsed ? item.label : undefined}
            className={cn(
                'group relative flex items-center gap-2 rounded-sm px-3 py-2 text-sm font-medium transition-colors',
                collapsed && 'justify-center px-0',
                active
                    ? 'bg-white/10 text-white before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:bg-brand-accent'
                    : 'text-white/70 hover:bg-white/8 hover:text-white',
            )}
        >
            <item.icon className={cn('size-4 shrink-0', active ? 'text-brand-secondary' : 'text-white/60 group-hover:text-white')} />
            {!collapsed && <span className="truncate">{item.label}</span>}
        </Link>
    );
}
