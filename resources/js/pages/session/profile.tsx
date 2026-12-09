import { Button } from '@/components/common/ui/button';
import { FormActions, FormSection } from '@/components/common/ui/form-field';
import { InputText } from '@/components/common/ui/input-text';
import SettingsLayout from '@/layouts/session/settings-layout';
import type { SharedData } from '@/types';
import { useForm, usePage } from '@inertiajs/react';
import { Save, UserRound } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Profile({ mustVerifyEmail }: { mustVerifyEmail: boolean; status?: string }) {
    const { auth } = usePage<SharedData>().props;
    const user = auth.user;
    const { data, setData, patch, processing, errors } = useForm({ name: user.name, email: user.email });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        patch(route('auth.profile.update'), {
            preserveScroll: true,
            onSuccess: () => toast.success('Perfil actualizado.'),
            onError: () => toast.error('Revisá los datos del perfil.'),
        });
    };

    return (
        <SettingsLayout>
            <form onSubmit={submit} noValidate>
                <FormSection title="Perfil" description="Nombre y correo con los que accedés al panel." icon={UserRound}>
                    <InputText
                        label="Nombre"
                        required
                        value={data.name}
                        error={errors.name}
                        autoComplete="name"
                        disabled={processing}
                        onChange={(event) => setData('name', event.target.value)}
                    />
                    <InputText
                        label="Correo"
                        type="email"
                        required
                        value={data.email}
                        error={errors.email}
                        autoComplete="email"
                        disabled={processing}
                        onChange={(event) => setData('email', event.target.value)}
                    />
                    {mustVerifyEmail && !user.email_verified_at && (
                        <p className="text-foreground-muted lg:col-span-2 text-sm dark:text-white/45">
                            Tu correo todavía no está verificado. Podés volver a enviar la verificación desde la pantalla de acceso.
                        </p>
                    )}
                    <FormActions>
                        <Button icon={Save} label="Guardar cambios" type="submit" loading={processing} />
                    </FormActions>
                </FormSection>
            </form>
        </SettingsLayout>
    );
}
