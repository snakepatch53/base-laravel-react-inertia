import { Button } from '@/components/common/ui/button';
import { InputText } from '@/components/common/ui/input-text';
import AuthLayout from '@/layouts/guest/auth-layout';
import { useForm } from '@inertiajs/react';
import { LockKeyhole } from 'lucide-react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({ password: '' });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        post(route('auth.password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout title="Confirmá tu contraseña" description="Es un área segura. Confirmá tu contraseña para continuar.">
            <form onSubmit={submit} className="flex flex-col gap-2" noValidate>
                <InputText
                    label="Contraseña"
                    type="password"
                    required
                    autoFocus
                    autoComplete="current-password"
                    value={data.password}
                    error={errors.password}
                    disabled={processing}
                    onChange={(event) => setData('password', event.target.value)}
                />
                <Button type="submit" icon={LockKeyhole} label="Confirmar" loading={processing} className="mt-2 w-full py-3" />
            </form>
        </AuthLayout>
    );
}
