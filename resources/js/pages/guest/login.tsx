import { Alert } from '@/components/common/ui/alert';
import { Button } from '@/components/common/ui/button';
import { InputCheckbox } from '@/components/common/ui/input-checkbox';
import { InputText } from '@/components/common/ui/input-text';
import AuthLayout from '@/layouts/guest/auth-layout';
import { Link, useForm } from '@inertiajs/react';
import { LogIn } from 'lucide-react';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

export default function Login({ status, canResetPassword }: { status?: string; canResetPassword?: boolean }) {
    const { data, setData, post, processing, errors, reset } = useForm<Required<LoginForm>>({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        post(route('guest.login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout title="Iniciar sesión" description="Ingresá con tu cuenta para administrar el contenido del sitio.">
            {status && (
                <Alert tone="success" className="mb-5">
                    {status}
                </Alert>
            )}

            <form onSubmit={submit} className="flex flex-col gap-2" noValidate>
                <InputText
                    label="Correo"
                    type="email"
                    required
                    autoFocus
                    autoComplete="email"
                    value={data.email}
                    error={errors.email}
                    disabled={processing}
                    placeholder="admin@admin.com"
                    onChange={(event) => setData('email', event.target.value)}
                />
                <InputText
                    label="Contraseña"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={data.password}
                    error={errors.password}
                    disabled={processing}
                    placeholder="••••••••"
                    onChange={(event) => setData('password', event.target.value)}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 py-1">
                    <InputCheckbox label="Recordarme" checked={data.remember} onChange={(checked) => setData('remember', checked)} />
                    {canResetPassword && (
                        <Link
                            href={route('guest.password.request')}
                            className="text-brand-accent-deep hover:underline dark:text-brand-secondary text-xs font-semibold"
                        >
                            ¿Olvidaste tu contraseña?
                        </Link>
                    )}
                </div>

                <Button type="submit" icon={LogIn} label="Entrar al panel" loading={processing} className="mt-2 w-full py-3" />
            </form>
        </AuthLayout>
    );
}
