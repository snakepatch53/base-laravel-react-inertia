import { cn } from '@/lib/utils';

type TitleProps = {
    variant?: 'primary' | 'secondary';
    as?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    size?: 'md' | 'lg' | 'xl';
    badge?: string;
    text?: string;
    number?: string;
    description?: string;
    className?: string;
    classNormal?: string;
    classColor?: string;
    id?: string;
    invert?: boolean;
    autoDecorate?: boolean;
};

export default function Title({
    variant = 'primary',
    as = 'div',
    size = 'lg',
    badge = '',
    text,
    number,
    description = '',
    className = '',
    classNormal = '',
    classColor = '',
    id = '',
    invert = false,
    autoDecorate = false,
}: TitleProps) {
    const Component = as;

    return (
        <div className={cn('group/title text-c2 mb-10 text-center', { 'text-gray-200': invert }, className)} id={id}>
            {badge && (
                <span
                    className={cn('badge inline-flex items-center rounded-full uppercase', {
                        'text-c2/70 font-bold dark:text-gray-300': variant === 'primary',
                        'text-c1 text-xs font-bold uppercase': variant === 'secondary',
                    })}
                >
                    <div className="text-c1"> {number} </div>
                    <div className="bg-c1 align-center mx-2 h-0.5 w-10" />
                    {` ${badge} `}
                </span>
            )}
            {text && (
                <Component
                    className={cn('text relative my-3 pb-3 text-5xl font-bold text-balance', {
                        'xs:text-2xl text-lg lg:text-2xl': size === 'md',
                        'xs:text-4xl text-2xl lg:text-7xl': size === 'lg',
                        'xs:text-5xl text-3xl lg:text-9xl': size === 'xl',
                    })}
                >
                    <Parts
                        text={autoDecorate ? text.replace(/(\S+)$/, '{$1}') : text}
                        classColor={classColor}
                        classNormal={classNormal}
                        variant={variant}
                        invert={invert}
                    />
                </Component>
            )}
            {description && (
                <p
                    className={cn('description leading-relaxed text-gray-500 dark:text-gray-400', {
                        'text-sm sm:text-base': size === 'md',
                        'text-lg lg:text-xl': size === 'lg',
                        'text-xl lg:text-xl': size === 'xl',
                        'text-gray-200': invert,
                    })}
                >
                    {description}
                </p>
            )}
        </div>
    );
}

function Parts({
    text,
    classColor,
    classNormal,
    variant,
    invert,
}: {
    text: string;
    classColor?: string;
    classNormal?: string;
    variant: TitleProps['variant'];
    invert?: boolean;
}) {
    const formatTitle = (text?: string) => {
        if (!text) return null;
        const parts = text.split(/({.*?})/g);
        return parts.map((part, index) =>
            part.startsWith('{') && part.endsWith('}') ? (
                <span key={index} className={cn('text-c1 title font-c2', { 'brightness-150': invert }, classColor)}>
                    {part.slice(1, -1)}
                </span>
            ) : (
                <span
                    key={index}
                    className={cn(
                        'title text-c3 font-c2 dark:text-gray-200',
                        {
                            'text-c1-accent dark:text-gray-200': variant === 'primary',
                            'text-gray-200': invert,
                        },
                        classNormal,
                    )}
                >
                    {part}
                </span>
            ),
        );
    };

    return formatTitle(text);
}
