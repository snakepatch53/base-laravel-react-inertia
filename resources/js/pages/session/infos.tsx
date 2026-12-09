import { Button, IconButton } from '@/components/common/ui/button';
import { FormSection } from '@/components/common/ui/form-field';
import { InputText } from '@/components/common/ui/input-text';
import { InputTextarea } from '@/components/common/ui/input-textarea';
import { InputNumber } from '@/components/common/ui/input-number';
import { InputImage } from '@/components/session/form/input-image';
import { InputTags } from '@/components/session/form/input-tags';
import DashboardLayout from '@/layouts/session/dashboard-layout';
import { INFO_SECTIONS } from '@/lib/info';
import type { InfoAccessT, InfosT } from '@/types';
import { useForm } from '@inertiajs/react';
import { ArrowUpRight, Lock, Save, Shapes, Unlock } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-toastify';

export default function Infos({ infos }: { infos: InfosT[] }) {
    const { data, setData, put, processing, errors } = useForm<{ infos: InfosT[] }>({ infos });

    const update = (id: number, value: string | File) => {
        setData(
            'infos',
            data.infos.map((info) => (info.id === id ? { ...info, value } : info)),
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

    const knownSections = new Set(INFO_SECTIONS.map((section) => section.key));
    const others = data.infos.filter((info) => !knownSections.has(info.section));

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
                    <Button
                        as="a"
                        href={route('home')}
                        target="_blank"
                        rel="noreferrer noopener"
                        variant="outline"
                        icon={ArrowUpRight}
                        label="Ver sitio"
                    />
                    <Button icon={Save} label="Guardar cambios" type="submit" form="info-form" loading={processing} />
                </>
            }
        >
            <form id="info-form" onSubmit={submit} className="flex flex-col gap-5" noValidate>
                {INFO_SECTIONS.map((section) => {
                    const sectionInfos = data.infos.filter((info) => info.section === section.key);

                    if (sectionInfos.length === 0) return null;

                    return (
                        <FormSection
                            key={section.key}
                            title={section.label}
                            description={section.description}
                            icon={section.icon}
                            columns={section.columns}
                        >
                            {sectionInfos.map((info) => (
                                <InfoField
                                    key={info.id}
                                    info={info}
                                    error={(errors as Record<string, string>)[`infos.${info.id}.value`]}
                                    processing={processing}
                                    onChange={(value) => update(info.id, value)}
                                />
                            ))}
                        </FormSection>
                    );
                })}

                {others.length > 0 && (
                    <FormSection title="Otros" description="Campos adicionales registrados en la tabla de información." icon={Shapes}>
                        {others.map((info) => (
                            <InfoField
                                key={info.id}
                                info={info}
                                error={(errors as Record<string, string>)[`infos.${info.id}.value`]}
                                processing={processing}
                                onChange={(value) => update(info.id, value)}
                            />
                        ))}
                    </FormSection>
                )}
            </form>
        </DashboardLayout>
    );
}

function InfoField({
    info,
    error,
    processing,
    onChange,
}: {
    info: InfosT;
    error?: string;
    processing: boolean;
    onChange: (value: string | File) => void;
}) {
    const [unlocked, setUnlocked] = useState(info.access !== 'unlockable');
    const isLocked = info.access === 'locked' || !unlocked;
    const disabled = processing || isLocked;

    const lockAction = getLockAction(info.access, unlocked, () => setUnlocked((value) => !value));
    const value = typeof info.value === 'string' ? info.value : '';

    if (info.type === 'image') {
        return (
            <InputImage
                label={info.label}
                currentUrl={typeof info.formatted === 'string' ? info.formatted : undefined}
                value={info.value instanceof File ? info.value : null}
                tone={info.field.endsWith('_dark') ? 'dark' : 'light'}
                error={error}
                disabled={disabled}
                onChange={(file) => onChange(file ?? '')}
            />
        );
    }

    if (info.type === 'tag') {
        return (
            <InputTags
                label={info.label}
                value={value}
                error={error}
                hint={info.field === 'email_receivers' ? 'Se usan para avisar cuando entra un lead.' : undefined}
                disabled={disabled}
                action={lockAction}
                placeholder={info.field === 'email_receivers' ? 'Escribí un correo y presioná Enter' : 'Escribí un valor y presioná Enter'}
                onChange={onChange}
            />
        );
    }

    if (info.type === 'textarea') {
        return (
            <InputTextarea
                label={info.label}
                value={value}
                error={error}
                disabled={disabled}
                action={lockAction}
                onChange={(event) => onChange(event.target.value)}
                className="lg:col-span-2"
            />
        );
    }

    if (info.type === 'number') {
        return <InputNumber label={info.label} value={value} error={error} disabled={disabled} onChange={onChange} />;
    }

    return (
        <InputText
            label={info.label}
            type={info.type === 'password' ? 'password' : 'text'}
            value={value}
            error={error}
            disabled={disabled}
            action={lockAction}
            autoComplete={info.type === 'password' ? 'new-password' : undefined}
            onChange={(event) => onChange(event.target.value)}
        />
    );
}

function getLockAction(access: InfoAccessT, unlocked: boolean, toggle: () => void) {
    if (access === 'unlocked') return undefined;

    if (access === 'locked') {
        return (
            <span className="text-foreground-muted flex size-7 items-center justify-center dark:text-white/40" title="Solo lectura">
                <Lock className="size-3.5" />
            </span>
        );
    }

    return (
        <IconButton
            type="button"
            label={unlocked ? 'Bloquear campo' : 'Desbloquear campo'}
            icon={unlocked ? Lock : Unlock}
            variant="ghost"
            onClick={toggle}
            className="size-7"
        />
    );
}
