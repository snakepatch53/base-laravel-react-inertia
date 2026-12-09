import { cn } from '@/lib/utils';

export function Button({
    icon,
    onClick,
    className,
}: {
    icon: React.ElementType;
    onClick: (evt: React.MouseEvent<HTMLButtonElement>) => void;
    className?: string;
}) {
    const Icon = icon;

    return (
        <button
            onClick={onClick}
            className={cn(
                'flex size-7 items-center justify-center rounded-md border opacity-80 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:opacity-100',
                className,
            )}
        >
            <Icon className="size-4" />
        </button>
    );
}
