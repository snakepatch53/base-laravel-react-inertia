import { PageHeader } from '@/components/common/ui/panel';
import ImageViewer from '@/components/guest/image-viewer';
import ConfirmModal from '@/components/session/confirm-modal';
import { DashboardHeader } from '@/components/session/dashboard/header';
import { DashboardSidebar } from '@/components/session/dashboard/sidebar';
import ModalImages from '@/components/session/gallery/modal-images';
import { useAppearance } from '@/hooks/common/use-appearance';
import useSidebar from '@/hooks/session/use-sidebar';
import type { BreadcrumbItem, SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { ToastContainer } from 'react-toastify';

interface DashboardLayoutProps {
    title?: string;
    description?: string;
    icon?: LucideIcon;
    breadcrumbs?: BreadcrumbItem[];
    actions?: ReactNode;
    context?: ReactNode;
    children: ReactNode;
}

export default function DashboardLayout({
    title,
    description,
    icon,
    breadcrumbs = [],
    actions,
    context,
    children,
}: DashboardLayoutProps) {
    const { layout, sidebarToggle } = useSidebar();
    const { isDark } = useAppearance();
    const { info } = usePage<SharedData>().props;
    const pageTitle = title ? `${title} · ${info?.name ?? 'IST Sucúa'}` : (info?.name ?? 'Panel');

    return (
        <div className={layout.gridCols}>
            <Head title={pageTitle} />
            <div className={layout.overlay} onClick={() => sidebarToggle(false)} aria-hidden="true" />
            <DashboardSidebar />
            <DashboardHeader breadcrumbs={breadcrumbs} />
            <main className="min-w-0 space-y-5 p-4 md:p-6">
                {title && <PageHeader title={title} description={description} icon={icon} actions={actions} context={context} />}
                {children}
            </main>
            <ToastContainer
                theme={isDark ? 'dark' : 'light'}
                position="bottom-right"
                toastClassName="panel-toast"
            />
            <ConfirmModal />
            <ImageViewer />
            <ModalImages />
        </div>
    );
}
