import { Button } from '@/components/common/ui/button';
import { FormActions, FormSection } from '@/components/common/ui/form-field';
import { InputText } from '@/components/common/ui/input-text';
import SettingsLayout from '@/layouts/session/settings-layout';
import { useForm } from '@inertiajs/react';
import { KeyRound, Save } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Password() {
    const { data, setData, put, processing, errors, reset } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        put(route('auth.password.update'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                toast.success('Contraseña actualizada.');
            },
            onError: () => toast.error('Revisá la contraseña actual y la confirmación.'),
        });
    };

    return (
        <SettingsLayout>
            <form onSubmit={submit} noValidate>
                <FormSection title="Contraseña" description="Usá una contraseña larga y distinta a la de otros servicios." icon={KeyRound}>
                    <InputText
                        label="Contraseña actual"
                        type="password"
                        required
                        value={data.current_password}
                        error={errors.current_password}
                        autoComplete="current-password"
                        disabled={processing}
                        onChange={(event) => setData('current_password', event.target.value)}
                        className="lg:col-span-2"
                    />
                    <InputText
                        label="Nueva contraseña"
                        type="password"
                        required
                        value={data.password}
                        error={errors.password}
                        autoComplete="new-password"
                        disabled={processing}
                        onChange={(event) => setData('password', event.target.value)}
                    />
                    <InputText
                        label="Confirmar contraseña"
                        type="password"
                        required
                        value={data.password_confirmation}
                        error={errors.password_confirmation}
                        autoComplete="new-password"
                        disabled={processing}
                        onChange={(event) => setData('password_confirmation', event.target.value)}
                    />
                    <FormActions>
                        <Button icon={Save} label="Guardar contraseña" type="submit" loading={processing} />
                    </FormActions>
                </FormSection>
            </form>
        </SettingsLayout>
    );
}
