import { useAppearance } from '@/hooks/common/use-appearance';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
    const { isDark, updateAppearance } = useAppearance();

    return (
        <button
            type="button"
            onClick={() => updateAppearance(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="border-border-soft text-foreground-muted hover:text-foreground inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
        >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
    );
}
