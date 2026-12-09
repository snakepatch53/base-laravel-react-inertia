import { Alert } from '@/components/common/ui/alert';
import { Button } from '@/components/common/ui/button';
import AuthLayout from '@/layouts/guest/auth-layout';
import { Link, useForm } from '@inertiajs/react';
import { LogOut, Mail } from 'lucide-react';

export default function VerifyEmail({ status }: { status?: string }) {
    const { post, processing } = useForm({});

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        post(route('auth.verification.send'));
    };

    return (
        <AuthLayout
            title="Verificá tu correo"
            description="Hacé clic en el enlace que te enviamos para confirmar tu dirección."
        >
            {status === 'verification-link-sent' && (
                <Alert tone="success" className="mb-5">
                    Te enviamos un enlace de verificación nuevo.
                </Alert>
            )}

            <form onSubmit={submit} className="flex flex-col gap-3">
                <Button type="submit" icon={Mail} label="Reenviar verificación" loading={processing} className="w-full py-3" />
                <Link
                    href={route('auth.logout')}
                    method="post"
                    as="button"
                    className="text-foreground-muted hover:text-foreground inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors dark:text-white/45 dark:hover:text-white"
                >
                    <LogOut className="size-3.5" /> Cerrar sesión
                </Link>
            </form>
        </AuthLayout>
    );
}
