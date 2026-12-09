import { useAppearance } from '@/hooks/common/use-appearance';
import SettingsLayout from '@/layouts/session/settings-layout';
import type { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import { Check, Monitor, Moon, Palette, Sun, type LucideIcon } from 'lucide-react';

export default function Appearance() {
    const { appearance, updateAppearance } = useAppearance();
    const { auth } = usePage<SharedData>().props;

    const options: { key: 'light' | 'dark' | 'system'; label: string; description: string; icon: LucideIcon }[] = [
        { key: 'light', label: 'Claro', description: 'Papel claro y tinta navy.', icon: Sun },
        { key: 'dark', label: 'Oscuro', description: 'Fondo profundo y acentos verdes.', icon: Moon },
        { key: 'system', label: 'Sistema', description: 'Sigue la preferencia del equipo.', icon: Monitor },
    ];

    return (
        <SettingsLayout>
            <section className="panel-sheet flex flex-col gap-5 p-5 sm:p-7">
                <div className="flex items-start gap-3">
                    <span className="border-border-soft text-brand-accent flex size-10 shrink-0 items-center justify-center border dark:border-white/15">
                        <Palette className="size-4" />
                    </span>
                    <div>
                        <h2 className="text-brand text-base leading-tight font-extrabold tracking-tight uppercase dark:text-white">Apariencia</h2>
                        <p className="text-foreground-muted mt-1 text-sm leading-relaxed dark:text-white/50">
                            Elegí cómo se ve el panel en este navegador. El cambio se guarda para tu cuenta {auth.user.name}.
                        </p>
                    </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                    {options.map((option) => {
                        const active = appearance === option.key;
                        return (
                            <button
                                key={option.key}
                                type="button"
                                onClick={() => updateAppearance(option.key)}
                                aria-pressed={active}
                                className={`panel-sheet-interactive flex flex-col items-start gap-3 rounded-sm border p-4 text-left transition-colors ${
                                    active ? 'border-brand-accent' : 'border-border-soft dark:border-white/10'
                                }`}
                            >
                                <span className="flex w-full items-center justify-between">
                                    <option.icon className="text-brand-accent size-5" />
                                    {active && <Check className="text-brand-accent size-4" />}
                                </span>
                                <span>
                                    <span className="text-foreground block text-sm font-semibold dark:text-white">{option.label}</span>
                                    <span className="text-foreground-muted mt-0.5 block text-xs dark:text-white/45">{option.description}</span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </section>
        </SettingsLayout>
    );
}
