import { cn } from '@/lib/utils';
import { Eye, EyeOff, Search } from 'lucide-react';
import { useId, useState } from 'react';
import { FormField } from './form-field';

type FieldProps = {
    label?: string;
    error?: string;
    hint?: string;
    action?: React.ReactNode;
    className?: string;
    classInput?: string;
};

const inputClass =
    'border-border-soft text-foreground flex w-full rounded-sm border bg-white px-3 text-sm transition-colors placeholder:text-foreground-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none disabled:cursor-not-allowed disabled:opacity-55 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/35';

export function Input({
    label,
    error,
    hint,
    action,
    className = '',
    classInput = '',
    id,
    type = 'text',
    required,
    disabled,
    ...props
}: FieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
    const generatedId = useId();
    const inputId = id || generatedId;
    const [visible, setVisible] = useState(false);
    const isPassword = type === 'password';

    return (
        <FormField
            label={label}
            htmlFor={inputId}
            error={error}
            hint={hint}
            required={required}
            disabled={disabled}
            action={action}
            className={className}
        >
            <div className="relative">
                <input
                    id={inputId}
                    type={isPassword && visible ? 'text' : type}
                    required={required}
                    disabled={disabled}
                    className={cn(inputClass, 'h-11', isPassword && 'pr-11', classInput)}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setVisible((value) => !value)}
                        aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        className="text-foreground-muted hover:text-foreground absolute inset-y-0 right-1 my-auto flex size-9 items-center justify-center dark:text-white/45 dark:hover:text-white"
                    >
                        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                )}
            </div>
        </FormField>
    );
}

export function Textarea({
    label,
    error,
    hint,
    action,
    className = '',
    classInput = '',
    id,
    required,
    disabled,
    ...props
}: FieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
        <FormField
            label={label}
            htmlFor={inputId}
            error={error}
            hint={hint}
            required={required}
            disabled={disabled}
            action={action}
            className={className}
        >
            <textarea
                id={inputId}
                required={required}
                disabled={disabled}
                className={cn(inputClass, 'field-sizing-content min-h-28 resize-y py-3 leading-relaxed', classInput)}
                {...props}
            />
        </FormField>
    );
}

export function SearchInput({
    className = '',
    onSearch,
    ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> & { onSearch: (value: string) => void; className?: string }) {
    return (
        <div
            className={cn(
                'border-border-soft focus-within:border-brand flex h-10 items-center rounded-sm border bg-white transition-colors dark:border-white/15 dark:bg-white/5',
                className,
            )}
        >
            <Search className="text-foreground-muted ml-3 size-4 shrink-0 dark:text-white/40" />
            <input
                type="search"
                className="text-foreground placeholder:text-foreground-muted/60 h-full w-full bg-transparent px-2.5 text-sm outline-none dark:text-white dark:placeholder:text-white/35"
                onChange={(event) => onSearch(event.target.value)}
                {...props}
            />
        </div>
    );
}
