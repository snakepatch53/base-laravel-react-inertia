import { Alert } from '@/components/common/ui/alert';
import { Button } from '@/components/common/ui/button';
import { InputText } from '@/components/common/ui/input-text';
import { InputTextarea } from '@/components/common/ui/input-textarea';
import { LeafMark } from '@/components/guest/ist/leaf-mark';
import SiteLayout from '@/layouts/guest/site-layout';
import type { SharedData } from '@/types';
import { Link, useForm, usePage } from '@inertiajs/react';
import { ArrowUpRight, Send } from 'lucide-react';

type ContactForm = {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
};

export default function Contact() {
    const { flash } = usePage<SharedData>().props;
    const { data, setData, post, processing, errors, reset } = useForm<Required<ContactForm>>({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();

        post(route('contact.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <SiteLayout title="Contacto" description="Escribinos y te respondemos a la brevedad.">
            <section className="bg-brand text-brand-foreground relative overflow-hidden">
                <LeafMark className="pointer-events-none absolute -top-16 -right-24 h-[32rem] w-[32rem] text-white/5" />
                <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <p className="flex items-center gap-3 text-sm font-medium text-white/75">
                        <span className="bg-brand-accent-deep h-px w-10" />
                        Contacto
                    </p>
                    <h1 className="mt-6 max-w-3xl text-4xl leading-[1.03] font-bold tracking-tight text-balance sm:text-6xl">
                        Hablemos de tu proyecto.
                    </h1>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
                        Contanos qué necesitás y te respondemos a la brevedad. También podés consultar por la documentación o por el blog.
                    </p>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
                <aside className="flex flex-col gap-6">
                    <div>
                        <p className="text-brand-accent-deep dark:text-brand-secondary text-xs font-semibold tracking-[0.2em] uppercase">
                            Instituto Superior Tecnológico Sucúa
                        </p>
                        <h2 className="text-foreground dark:text-foreground-dark mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                            Una base para aprender construyendo.
                        </h2>
                    </div>
                    <p className="text-foreground-muted dark:text-foreground-muted-dark max-w-md text-sm leading-relaxed">
                        Este formulario es el ejemplo de contacto de la base: guarda cada consulta como un lead y avisa a los destinatarios
                        configurados en el panel.
                    </p>
                    <div className="border-brand-accent text-foreground-muted dark:text-foreground-muted-dark border-l-2 pl-4 text-sm">
                        Sucúa · Morona Santiago · Ecuador
                    </div>
                    <Link
                        href={route('docs.index')}
                        className="text-brand-accent-deep dark:text-brand-secondary inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                    >
                        Explorar la documentación <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </aside>

                <div className="border-border-soft dark:border-border-dark dark:bg-background-dark-2 rounded-3xl border bg-white p-6 shadow-[6px_6px_0_rgba(32,41,134,0.06)] sm:p-8">
                    <p className="text-brand-accent-deep dark:text-brand-secondary text-xs font-semibold tracking-[0.2em] uppercase">Escribinos</p>
                    <h2 className="text-foreground dark:text-foreground-dark mt-2 text-2xl font-bold tracking-tight">Tu consulta nos ayuda a seguir mejorando.</h2>

                    {flash?.success && (
                        <Alert tone="success" className="mt-5 rounded-xl">
                            {flash.success}
                        </Alert>
                    )}

                    <form onSubmit={submit} className="mt-6 flex flex-col gap-2" noValidate>
                        <div className="grid gap-x-4 sm:grid-cols-2">
                            <InputText
                                label="Nombre"
                                required
                                autoComplete="name"
                                value={data.name}
                                error={errors.name}
                                disabled={processing}
                                placeholder="Tu nombre"
                                classInput="h-12 rounded-xl"
                                onChange={(event) => setData('name', event.target.value)}
                            />
                            <InputText
                                label="Correo"
                                type="email"
                                required
                                autoComplete="email"
                                value={data.email}
                                error={errors.email}
                                disabled={processing}
                                placeholder="vos@ejemplo.com"
                                classInput="h-12 rounded-xl"
                                onChange={(event) => setData('email', event.target.value)}
                            />
                            <InputText
                                label="Teléfono"
                                autoComplete="tel"
                                value={data.phone}
                                error={errors.phone}
                                disabled={processing}
                                placeholder="Opcional"
                                classInput="h-12 rounded-xl"
                                onChange={(event) => setData('phone', event.target.value)}
                            />
                            <InputText
                                label="Motivo"
                                value={data.subject}
                                error={errors.subject}
                                disabled={processing}
                                placeholder="Consulta general"
                                classInput="h-12 rounded-xl"
                                onChange={(event) => setData('subject', event.target.value)}
                            />
                        </div>
                        <InputTextarea
                            label="Mensaje"
                            required
                            value={data.message}
                            error={errors.message}
                            disabled={processing}
                            placeholder="Contanos qué necesitás..."
                            classInput="min-h-36 rounded-xl"
                            onChange={(event) => setData('message', event.target.value)}
                        />
                        <Button
                            type="submit"
                            icon={Send}
                            label={processing ? 'Enviando...' : 'Enviar mensaje'}
                            loading={processing}
                            className="mt-2 self-start rounded-full px-6 py-3"
                        />
                    </form>
                </div>
            </section>
        </SiteLayout>
    );
}
