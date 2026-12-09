import { Alert } from '@/components/common/ui/alert';
import { Button } from '@/components/common/ui/button';
import { InputText } from '@/components/common/ui/input-text';
import AuthLayout from '@/layouts/guest/auth-layout';
import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Mail } from 'lucide-react';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({ email: '' });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        post(route('guest.password.email'));
    };

    return (
        <AuthLayout title="Recuperar contraseña" description="Te enviamos un enlace para crear una contraseña nueva.">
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
                <Button type="submit" icon={Mail} label="Enviar enlace" loading={processing} className="mt-2 w-full py-3" />
            </form>

            <Link
                href={route('guest.login')}
                className="text-foreground-muted hover:text-foreground mt-6 inline-flex items-center gap-1.5 text-xs font-semibold transition-colors dark:text-white/45 dark:hover:text-white"
            >
                <ArrowLeft className="size-3.5" /> Volver al login
            </Link>
        </AuthLayout>
    );
}
