import Images from '@/components/auth/gallery/images';
import AppLayout from '@/layouts/auth/app-layout';

export default function ImagesPage() {
    return (
        <AppLayout title="Images" breadcrumbs={[{ title: 'Images', href: route('auth.images.index') }]}>
            <section className="p-5">
                <Images />
            </section>
        </AppLayout>
    );
}
