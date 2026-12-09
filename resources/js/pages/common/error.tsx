import { LeafMark } from '@/components/guest/ist/leaf-mark';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

const titles: Record<number, string> = {
    403: 'Acceso denegado',
    404: 'Página no encontrada',
    500: 'Error del servidor',
    503: 'Servicio no disponible',
};

const descriptions: Record<number, string> = {
    403: 'No tenés permiso para ver esta página.',
    404: 'La página que buscás no existe o fue movida.',
    500: 'Ocurrió un error inesperado. Intentá de nuevo más tarde.',
    503: 'El servicio no está disponible en este momento.',
};

export default function Error({ status }: { status: number }) {
    return (
        <div className="bg-background dark:bg-background-dark flex min-h-svh items-center justify-center px-4">
            <div className="max-w-lg text-center">
                <LeafMark className="text-brand-accent mx-auto h-24 w-24" />
                <p className="text-brand-accent mt-6 text-sm font-semibold tracking-[0.2em]">{status}</p>
                <h1 className="text-foreground dark:text-foreground-dark mt-2 text-3xl font-bold tracking-tight">
                    {titles[status] ?? 'Algo salió mal'}
                </h1>
                <p className="text-foreground-muted dark:text-foreground-muted-dark mt-3">
                    {descriptions[status] ?? 'Intentá de nuevo o volvé al inicio.'}
                </p>
                <Link
                    href={route('home')}
                    className="bg-brand-accent hover:bg-accent-hover mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                    <ArrowLeft className="h-4 w-4" /> Volver al inicio
                </Link>
            </div>
        </div>
    );
}
