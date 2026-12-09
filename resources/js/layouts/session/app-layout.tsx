import ImageViewer from '@/components/guest/image-viewer';
import ConfirmModal from '@/components/session/confirm-modal';
import ModalImages from '@/components/session/gallery/modal-images';
import { useAppearance } from '@/hooks/common/use-appearance';
import AppLayoutTemplate from '@/layouts/session/app-sidebar-layout';
import type { BreadcrumbItem, InfoT } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { type ReactNode } from 'react';
import { ToastContainer } from 'react-toastify';

interface AppLayoutProps {
    title?: string;
    breadcrumbs?: BreadcrumbItem[];
    children: ReactNode;
}

export default function ({ title = '', breadcrumbs, children, ...props }: AppLayoutProps) {
    const { info } = usePage<{ info: InfoT }>().props;
    const { isDark } = useAppearance();

    return (
        <>
            <link rel="shortcut icon" href={info.favicon} type="image/x-icon" />
            <Head title={title ? `${title} - ${info.name} - Dasboard` : info.name} />
            <AppLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
                {children}
            </AppLayoutTemplate>
            <ToastContainer theme={isDark ? 'dark' : 'light'} />
            <ImageViewer />
            <ModalImages />
            <ConfirmModal />
        </>
    );
}
