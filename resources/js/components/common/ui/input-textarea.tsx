import { cn } from '@/lib/utils';
import { useId } from 'react';
import { FormField } from './form-field';
import { inputClass } from './input-styles';

type InputTextareaProps = {
    label?: string;
    error?: string;
    hint?: string;
    action?: React.ReactNode;
    className?: string;
    classInput?: string;
};

export function InputTextarea({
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
}: InputTextareaProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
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
