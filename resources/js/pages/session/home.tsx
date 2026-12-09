import Can from '@/components/common/can';
import Button from '@/components/session/button';
import { Input, InputImage, InputTextarea } from '@/components/session/form';
import AppLayout from '@/layouts/session/app-layout';
import { cn } from '@/lib/utils';
import type { InfosT } from '@/types';
import { Link, useForm } from '@inertiajs/react';
import { ExternalLink } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Dashboard({ infos }: { infos: InfosT[] }) {
    const { data, setData, errors, post, processing } = useForm({ infos });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('auth.infos.update', '_') + '?_method=patch', {
            preserveScroll: true,
            onSuccess: () => toast.success('Data saved successfully'),
            onError: (error) => console.error(error),
        });
    };

    const handleChange = (field: string, value: string) => {
        setData(
            'infos',
            data.infos.map((info) => (info.field === field ? { ...info, value } : info)),
        );
    };

    const inputsImage = data.infos.filter((info) => info.type === 'image');
    const inputsCredentials = data.infos.filter((info) => info.type === 'credential');
    const inputsText = data.infos.filter((info) => info.type === 'text');
    const inputsTextarea = data.infos.filter((info) => info.type === 'textarea');
    const inputsMarkdown = data.infos.filter((info) => info.type === 'markdown');

    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: route('auth.home') }]}>
            <section className="p-5">
                <form onSubmit={handleSubmit} className="container mx-auto">
                    {inputsImage.length > 0 && <h2>Images</h2>}
                    <div className="grid gap-5 sm:grid-cols-2">
                        {inputsImage.map((info) => (
                            <InputImage
                                key={info.id}
                                label={info.label}
                                accept="image/*"
                                value={info.value}
                                error={errors[`infos.${info.id}.value`]}
                                disabled={processing}
                                onChange={(e) => handleChange(info.field, e)}
                                classImage="p-5"
                                currentImageUrl={info.formatted}
                            />
                        ))}
                    </div>
                    <Can permission="information.viewCredentials">
                        {inputsCredentials.length > 0 && <h2>Credentials</h2>}
                        <div className="grid gap-5 md:grid-cols-2">
                            {inputsCredentials.map((info) => (
                                <Input
                                    key={info.id}
                                    label={info.label}
                                    placeholder={info.label}
                                    value={info.value}
                                    error={errors[`infos.${info.id}.value`]}
                                    disabled={processing}
                                    onChange={(e) => handleChange(info.field, e)}
                                />
                            ))}
                        </div>
                    </Can>
                    {inputsText.length > 0 && <h2>Texts</h2>}
                    <div className="grid gap-5 md:grid-cols-2">
                        {inputsText.map((info, index) => (
                            <Input
                                key={info.id}
                                label={info.label}
                                placeholder={info.label}
                                value={info.value}
                                error={errors[`infos.${info.id}.value`]}
                                disabled={processing}
                                className={cn({ 'lg:col-span-2': inputsText.length % 2 !== 0 && index === 0 })}
                                onChange={(e) => handleChange(info.field, e)}
                            />
                        ))}
                    </div>
                    {inputsTextarea.length > 0 && <h2>Long Texts</h2>}
                    <div className="grid gap-5 lg:grid-cols-2">
                        {inputsTextarea.map((info, index) => (
                            <InputTextarea
                                key={info.id}
                                label={info.label}
                                placeholder={info.label}
                                value={info.value}
                                error={errors[`infos.${info.id}.value`]}
                                disabled={processing}
                                onChange={(e) => handleChange(info.field, e)}
                                className={cn({ 'lg:col-span-2': inputsTextarea.length % 2 !== 0 && index === 0 })}
                            />
                        ))}
                    </div>
                    {inputsMarkdown.length > 0 && <h2>Markdowns</h2>}
                    <div className="mb-5 grid gap-5 md:grid-cols-2">
                        {inputsMarkdown.map((info) => (
                            <label key={info.id} className="flex flex-col">
                                <b className="text-sm">{info.label}</b>
                                <Button
                                    as={Link}
                                    label="Markdown Editor"
                                    icon={ExternalLink}
                                    href={route('auth.infos.edit', info.id)}
                                    className="mt-0.5 mr-auto"
                                    classIcon="mb-1"
                                />
                            </label>
                        ))}
                    </div>
                    <div className="mt-5 flex gap-3 sm:gap-5">
                        <Button label="Save Changes" type="submit" disabled={processing} />
                    </div>
                </form>
            </section>
        </AppLayout>
    );
}
