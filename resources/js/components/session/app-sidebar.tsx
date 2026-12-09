import AppLogo from '@/components/common/app-logo';
import { NavMain } from '@/components/session/nav-main';
import { NavUser } from '@/components/session/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { BookOpenTextIcon, TagIcon } from 'lucide-react';
import AppearanceToggleTab from './appearance-tabs';
import SidebarNavOption from './sidebar-nav-option';

export function AppSidebar() {
    const { open } = useSidebar();

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={route('auth.home')} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain />
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarNavOption href={route('auth.tickets')} title="Tickets" icon={TagIcon} />
                    <SidebarNavOption href={route('auth.manual')} title="Manual" icon={BookOpenTextIcon} />
                </SidebarMenu>
                <AppearanceToggleTab
                    variant="sidebar"
                    className={cn({ 'flex-col': !open })}
                    classButton={cn({ 'flex items-center justify-center p-0 py-1': !open })}
                />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
