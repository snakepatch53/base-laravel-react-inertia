import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';
import { useId, useState } from 'react';
import { FormField } from './form-field';
import { inputClass } from './input-styles';

type InputTextProps = {
    label?: string;
    error?: string;
    hint?: string;
    action?: React.ReactNode;
    className?: string;
    classInput?: string;
};

export function InputText({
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
}: InputTextProps & React.InputHTMLAttributes<HTMLInputElement>) {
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
