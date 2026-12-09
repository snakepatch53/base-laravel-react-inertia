import { Button } from '@/components/common/ui/button';
import { FormSection } from '@/components/common/ui/form-field';
import { Input, Textarea } from '@/components/common/ui/input';
import { ImageUpload } from '@/components/session/form/image-upload';
import { MarkdownEditor } from '@/components/session/form/markdown-editor';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import type { InfosT } from '@/types';
import { useForm } from '@inertiajs/react';
import { ArrowUpRight, BadgeInfo, Contact, KeyRound, Save, Shapes } from 'lucide-react';
import { toast } from 'react-toastify';

type Group = {
    title: string;
    description: string;
    icon: typeof BadgeInfo;
    fields: string[];
};

const groups: Group[] = [
    {
        title: 'Identidad',
        description: 'Logo, favicon y datos base de la institución.',
        icon: BadgeInfo,
        fields: ['logo', 'favicon', 'name', 'founder', 'founded', 'license'],
    },
    {
        title: 'Contacto',
        description: 'Datos visibles en el sitio público.',
        icon: Contact,
        fields: ['phone', 'email', 'address', 'map_iframe_src', 'google_place_id'],
    },
    {
        title: 'Integraciones',
        description: 'Credenciales y claves de servicios externos.',
        icon: KeyRound,
        fields: [
            'email_user',
            'email_pass',
            'lbsupp_api_url',
            'lbsupp_api_key',
            'google_place_api_key',
            'google_captcha_secret_key',
            'google_captcha_api_sitekey',
        ],
    },
];

const groupedFields = new Set(groups.flatMap((group) => group.fields));

export default function Infos({ infos }: { infos: InfosT[] }) {
    const { data, setData, put, processing, errors } = useForm<{ infos: InfosT[] }>({ infos });

    const update = (field: string, value: string | File) => {
        setData(
            'infos',
            data.infos.map((info) => (info.field === field ? { ...info, value } : info)),
        );
    };

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        put(route('auth.infos.update'), {
            preserveScroll: true,
            onSuccess: () => toast.success('Información actualizada.'),
            onError: () => toast.error('Revisá los campos marcados.'),
        });
    };

    const renderField = (info: InfosT) => {
        const error = (errors as Record<string, string>)[`infos.${info.id}.value`];
        const value = typeof info.value === 'string' ? info.value : '';

        if (info.type === 'image') {
            return (
                <ImageUpload
                    key={info.id}
                    label={info.label}
                    currentUrl={info.formatted}
                    value={info.value instanceof File ? info.value : null}
                    error={error}
                    onChange={(file) => update(info.field, file ?? '')}
                />
            );
        }

        if (info.type === 'credential') {
            return (
                <Input
                    key={info.id}
                    label={info.label}
                    type="password"
                    autoComplete="new-password"
                    value={value}
                    error={error}
                    disabled={processing}
                    onChange={(event) => update(info.field, event.target.value)}
                />
            );
        }

        if (info.type === 'markdown') {
            return (
                <MarkdownEditor
                    key={info.id}
                    label={info.label}
                    value={value}
                    error={error}
                    disabled={processing}
                    onChange={(next) => update(info.field, next)}
                />
            );
        }

        if (info.type === 'textarea' || info.field === 'map_iframe_src') {
            return (
                <Textarea
                    key={info.id}
                    label={info.label}
                    value={value}
                    error={error}
                    disabled={processing}
                    onChange={(event) => update(info.field, event.target.value)}
                    className="lg:col-span-2"
                />
            );
        }

        return (
            <Input
                key={info.id}
                label={info.label}
                value={value}
                error={error}
                disabled={processing}
                onChange={(event) => update(info.field, event.target.value)}
            />
        );
    };

    const others = data.infos.filter((info) => !groupedFields.has(info.field));

    return (
        <DashboardLayout
            title="Información"
            description="Datos del sitio que se comparten con el frontend público."
            icon={Shapes}
            breadcrumbs={[
                { title: 'Panel', href: route('auth.home') },
                { title: 'Información', href: route('auth.infos.index') },
            ]}
            actions={
                <>
                    <Button as="a" href={route('home')} target="_blank" rel="noreferrer noopener" variant="outline" icon={ArrowUpRight} label="Ver sitio" />
                    <Button icon={Save} label="Guardar cambios" type="submit" form="info-form" loading={processing} />
                </>
            }
        >
            <form id="info-form" onSubmit={submit} className="flex flex-col gap-5" noValidate>
                {groups.map((group) =>
                    data.infos.some((info) => group.fields.includes(info.field)) ? (
                        <FormSection key={group.title} title={group.title} description={group.description} icon={group.icon}>
                            {data.infos.filter((info) => group.fields.includes(info.field)).map(renderField)}
                        </FormSection>
                    ) : null,
                )}

                {others.length > 0 && (
                    <FormSection title="Otros" description="Campos adicionales registrados en la tabla de información." icon={Shapes}>
                        {others.map(renderField)}
                    </FormSection>
                )}
            </form>
        </DashboardLayout>
    );
}
