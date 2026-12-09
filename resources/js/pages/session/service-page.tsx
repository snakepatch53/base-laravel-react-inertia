import Button from '@/components/session/button';
import MdEditor from '@/components/session/MdEditor';
import AppLayout from '@/layouts/session/app-layout';
import type { ImageT, ServiceT } from '@/types';
import { Link, router, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';

export default function ServicePage({ service, images }: { service: Omit<ServiceT, 'faqs' | 'parent_service' | 'sub_services'>; images: ImageT[] }) {
    delete service.image;
    const { data, setData, post } = useForm(service);
    const handleSubmit = () => {
        post(route('auth.services.update', service.id + '?_method=PATCH'), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Updated successfully');
                setTimeout(() => router.visit(route('auth.services.index')), 1000);
            },
            onError: (errors) => console.error(errors),
        });
    };

    return (
        <AppLayout
            title={'Service ' + service.name}
            breadcrumbs={[
                { title: 'Services', href: route('auth.services.index') },
                { title: service.name, href: route('auth.services.edit', service.id) },
            ]}
        >
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <MdEditor
                    value={data.page}
                    onChange={(value: string) => setData('page', value)}
                    // preview={getPartsByLocale(data?.page || '', locale)}
                    textClipboard={`Message:\n\nRules:\n- Se debe escribir una página completa acerca del siguiente Servicio: ${service.name}\n- Se escribe en Markdown\n- Se puede usar HTML\n- Se puede usar emojis\n- Se puede elegir entre las imágenes de nuestra galería: ${JSON.stringify(images.map((i) => ({ url: '/storage/img/images/' + i.name, alt: i.alt })))}\n`}
                />
                <div className="flex gap-5">
                    <Button onClick={handleSubmit} label="Save" />
                    <Button as={Link} variant="destructive" onClick={handleSubmit} label="Cancel" href={route('auth.services.index')} />
                </div>
            </section>
        </AppLayout>
    );
}
