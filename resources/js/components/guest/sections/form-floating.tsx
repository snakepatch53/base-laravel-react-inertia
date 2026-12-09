import ContactForm from '@/components/guest/contact-form';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { InfoT, ScheduleT } from '@/types';
import { usePage } from '@inertiajs/react';
import { Phone, ShieldCheck, Star } from 'lucide-react';
import { create } from 'zustand';
import Button from '../button';

type FormFloatingStore = {
    open: boolean;
    setOpen: (open: boolean) => void;
};

export const useFormFloating = create<FormFloatingStore>((set) => ({
    open: false,
    setOpen: (open) => set({ open }),
}));

type FormFloatingProps = {
    triggerLabel?: string;
    triggerClassName?: string;
    className?: string;
};

export default function FormFloating({ triggerLabel = 'GET A QUOTE', triggerClassName = '', className = '' }: FormFloatingProps) {
    const { open, setOpen } = useFormFloating();
    const { info, schedules } = usePage<{ info: InfoT; schedules: ScheduleT[] }>().props;
    const formattedPhone = info.phone.replace(/^\+1\s*/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');

    return (
        <>
            <Button type="button" onClick={() => setOpen(true)} size="md" className={cn('lg:hidden', triggerClassName)}>
                {triggerLabel}
            </Button>

            <Button type="button" onClick={() => setOpen(true)} variant="solid" size="md" className={cn('hidden lg:flex', triggerClassName)}>
                {triggerLabel}
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent
                    className={cn(
                        'max-h-[95dvh] w-full max-w-full overflow-y-auto border-0 p-0 shadow-2xl sm:max-h-[90dvh] md:max-w-3xl lg:max-h-[80vh] lg:max-w-5xl',
                        className,
                    )}
                >
                    {/* 1. Cambiamos a flex-col por defecto (móvil) y flex-row en pantallas grandes (lg) */}
                    <div className="flex w-full flex-col lg:flex-row">
                        {/* COLUMNA DEL FORMULARIO: Crece por completo */}
                        <div className="flex-1 bg-white px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
                            <div className="mb-6 flex items-start justify-between gap-4 border-b border-black/10 pb-5">
                                <div>
                                    <p className="text-xs font-bold tracking-[0.35em] text-cyan-600 uppercase">Free. No obligation</p>
                                    <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0b1220] uppercase sm:text-4xl">
                                        Get your free estimate.
                                    </h2>
                                </div>
                            </div>
                            <div className="flex flex-col justify-between gap-6 lg:flex-row">
                                <ContactForm className="w-full gap-x-5 gap-y-4" withLabels minHeight={683} />
                                <aside className="bg-c2 hidden shrink-0 py-8 text-white lg:block lg:w-87.5 lg:border-l lg:border-black/10 lg:px-7 lg:py-10">
                                    <div className="flex h-full flex-col justify-between gap-8">
                                        <div className="space-y-6">
                                            <div>
                                                <p className="text-xs font-bold tracking-[0.4em] text-cyan-400 uppercase">Or call us now</p>
                                                <a
                                                    href={`tel:${info.phone}`}
                                                    className="mt-4 flex items-center gap-3 text-2xl font-black text-white transition-opacity hover:opacity-90"
                                                >
                                                    <Phone className="size-5 shrink-0 text-cyan-400" />
                                                    {formattedPhone}
                                                </a>
                                                {schedules.map((schedule, index) => (
                                                    <span key={index}>
                                                        {schedule.days}: {schedule.hours}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="border-t border-white/10 pt-6">
                                                <div className="flex items-center gap-2 text-sm text-white/80">
                                                    <ShieldCheck className="size-4 text-cyan-400" />
                                                    <span>Licensed · Bonded · Insured</span>
                                                </div>
                                                <div className="mt-3 flex items-center gap-2 text-sm text-white/80">
                                                    <div className="flex items-center gap-0.5 text-amber-400">
                                                        {[1, 2, 3, 4, 5].map((i) => (
                                                            <Star className="size-4 fill-current" key={i} />
                                                        ))}
                                                    </div>
                                                    <span>5.0 · Google verified</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </aside>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
