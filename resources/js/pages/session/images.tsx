import Images from '@/components/session/gallery/images';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import type { ImageT } from '@/types';
import { Images as ImagesIcon } from 'lucide-react';

export default function ImagesPage({ images }: { images: ImageT[] }) {
    return (
        <DashboardLayout
            title="Imágenes"
            description={`${images.length} archivo${images.length === 1 ? '' : 's'} en la galería del sitio.`}
            icon={ImagesIcon}
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Imágenes', href: route('auth.images.index') },
            ]}
        >
            <Images />
        </DashboardLayout>
    );
}
