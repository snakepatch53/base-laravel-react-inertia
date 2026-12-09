import type { FormDataType } from '@inertiajs/core';
import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { openConfirmModal } from './use-confirm-modal';

type Flash = { success?: string | null; error?: string | null };
type Messages = {
    store: { loading: string; success: string; error: string };
    update: { loading: string; success: string; error: string };
    delete: { loading: string; success: string; error: string };
};
type DeepPartial<T> = { [K in keyof T]?: Partial<T[K]> };

const defaultMessages: Messages = {
    store: { loading: 'Creando...', success: 'Creado correctamente.', error: 'No se pudo crear.' },
    update: { loading: 'Actualizando...', success: 'Actualizado correctamente.', error: 'No se pudo actualizar.' },
    delete: { loading: 'Eliminando...', success: 'Eliminado correctamente.', error: 'No se pudo eliminar.' },
};

function mergeMessages(custom?: DeepPartial<Messages>): Messages {
    return {
        store: { ...defaultMessages.store, ...(custom?.store ?? {}) },
        update: { ...defaultMessages.update, ...(custom?.update ?? {}) },
        delete: { ...defaultMessages.delete, ...(custom?.delete ?? {}) },
    };
}

function firstError(errors: Record<string, unknown>): string {
    const first = Object.values(errors)[0];
    if (Array.isArray(first)) return String(first[0] ?? '');
    return String(first ?? '');
}

export default function useCrud<T extends { id: number } & FormDataType<T>>(
    resource: string,
    options: {
        initialData?: Partial<T>;
        messages?: DeepPartial<Messages>;
        onSuccess?: (flash: Flash) => void;
    } = {},
) {
    const { data, setData, post, patch, delete: destroy, reset, errors, setError, processing, transform } = useForm<T>(
        (options.initialData ?? {}) as T,
    );
    const [modeForm, setModeFormState] = useState(false);
    const editing = Boolean(data.id);
    const messages = mergeMessages(options.messages);

    const resetForm = () => {
        reset();
        setModeFormState(false);
    };

    const setField = <K extends keyof T>(name: K, value: T[K]) => {
        setError(name as any, undefined);
        setData(name as any, value as any);
    };

    const setFields = (values: Partial<T>) => {
        Object.entries(values).forEach(([key]) => setError(key as any, undefined));
        setData(values as any);
    };

    const handleSubmit = (event?: React.FormEvent<HTMLFormElement> | null, method: 'auto' | 'post' | 'patch' = 'auto') => {
        event?.preventDefault();
        const httpMethod = method === 'auto' ? (editing ? 'patch' : 'post') : method;

        if (httpMethod === 'post') {
            post(route(`${resource}.store` as Parameters<typeof route>[0]), {
                preserveScroll: true,
                onSuccess: (page) => {
                    const flash = page.props.flash as Flash | undefined;
                    toast.success(flash?.success || messages.store.success);
                    resetForm();
                    options.onSuccess?.(flash ?? {});
                },
                onError: (formErrors) => toast.error(firstError(formErrors) || messages.store.error),
            });
            return;
        }

        patch(route(`${resource}.update` as Parameters<typeof route>[0], data.id), {
            preserveScroll: true,
            onSuccess: (page) => {
                const flash = page.props.flash as Flash | undefined;
                toast.success(flash?.success || messages.update.success);
                resetForm();
                options.onSuccess?.(flash ?? {});
            },
            onError: (formErrors) => toast.error(firstError(formErrors) || messages.update.error),
        });
    };

    const handleDelete = (row: T) => {
        destroy(route(`${resource}.destroy` as Parameters<typeof route>[0], row.id), {
            preserveScroll: true,
            onSuccess: (page) => {
                const flash = page.props.flash as Flash | undefined;
                toast.success(flash?.success || messages.delete.success);
                resetForm();
                options.onSuccess?.(flash ?? {});
            },
            onError: (formErrors) => toast.error(firstError(formErrors) || messages.delete.error),
        });
    };

    const setModeForm = (row?: T | false) => {
        if (row === false) {
            resetForm();
            return;
        }
        if (row) {
            reset();
            setData(row);
        } else {
            reset();
        }
        setModeFormState(true);
    };

    const setDeleteMode = (row: T) => {
        openConfirmModal(
            'Eliminar registro',
            'Esta acción no se puede deshacer. ¿Querés continuar?',
            () => handleDelete(row),
        );
    };

    return {
        data,
        errors: errors as Record<keyof T, string>,
        processing,
        modeForm,
        editing,
        reset,
        resetForm,
        setField,
        setFields,
        setData,
        setError,
        transform,
        handleSubmit,
        handleDelete,
        setModeForm,
        setDeleteMode,
        handleNew: (initialData: Partial<T> = {}) => {
            reset();
            setData(initialData as T);
            setModeFormState(true);
        },
        register: <K extends keyof T>(name: K, label = '', placeholder = '', formatter: (value: T[K]) => T[K] = (value) => value) => ({
            label: label || String(name),
            placeholder: placeholder || label || String(name),
            value: formatter((data?.[name] ?? '') as T[K]),
            onChange: (value: T[K]) => setField(name, value),
            error: (errors as Record<string, string>)[name as string] || undefined,
            disabled: processing,
        }),
    };
}
