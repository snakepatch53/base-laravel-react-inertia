import { Button } from '@/components/common/ui/button';
import { InputText } from '@/components/common/ui/input-text';
import AuthLayout from '@/layouts/guest/auth-layout';
import { useForm } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';

export default function ResetPassword({ token, email }: { token: string; email: string }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        post(route('guest.password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout title="Nueva contraseña" description="Elegí una contraseña nueva para tu cuenta.">
            <form onSubmit={submit} className="flex flex-col gap-2" noValidate>
                <InputText
                    label="Correo"
                    type="email"
                    value={data.email}
                    error={errors.email}
                    readOnly
                    onChange={(event) => setData('email', event.target.value)}
                />
                <InputText
                    label="Contraseña"
                    type="password"
                    required
                    autoFocus
                    autoComplete="new-password"
                    value={data.password}
                    error={errors.password}
                    disabled={processing}
                    onChange={(event) => setData('password', event.target.value)}
                />
                <InputText
                    label="Confirmar contraseña"
                    type="password"
                    required
                    autoComplete="new-password"
                    value={data.password_confirmation}
                    error={errors.password_confirmation}
                    disabled={processing}
                    onChange={(event) => setData('password_confirmation', event.target.value)}
                />
                <Button type="submit" icon={KeyRound} label="Guardar contraseña" loading={processing} className="mt-2 w-full py-3" />
            </form>
        </AuthLayout>
    );
}
