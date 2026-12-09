// import { FormDataType } from '@/types/global';
import type { FormDataType } from '@inertiajs/core';
import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { openConfirmModal } from './use-confirm-modal';

type RouteWithMethod = Extract<Parameters<typeof route>[0], `${string}.${'index' | 'store' | 'update' | 'destroy'}`>;
type RouteBase = RouteWithMethod extends `${infer Base}.${'index' | 'store' | 'update' | 'destroy'}` ? Base : never;
export default function useCrud<T extends { id: number } & FormDataType<T>>(resource: RouteBase) {
    const { data, setData, post, delete: del, reset, errors, setError, processing } = useForm<T>({} as T);
    const [selectedRow, setSelectedRow] = useState<T | null>(null); // null -> modetable | T -> editmode

    const resetForm = (message = undefined, type = 'success') => {
        reset();
        setSelectedRow(null);
        if (message === undefined) return;
        if (type === 'error') toast.error(message);
        if (type === 'success') toast.success(message);
    };

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        if (!selectedRow)
            return post(route((resource + '.store') as any), {
                preserveScroll: true,
                onSuccess: () => resetForm('Created successfully'),
                onError: (errors) => console.error(errors),
            });

        post(route((resource + '.update') as Parameters<typeof route>[0], selectedRow.id + '?_method=patch'), {
            preserveScroll: true,
            onSuccess: () => resetForm('Updated successfully'),
            onError: (errors) => console.error(errors),
        });
    };

    const handleDelete = (row: T) => {
        if (!row) return;
        return new Promise((resolve) =>
            del(route((resource + '.destroy') as Parameters<typeof route>[0], row.id), {
                preserveScroll: true,
                onSuccess: () => resetForm('Deleted successfully'),
                onError: (errors) => console.error(errors),
                onFinish: () => resolve(),
            }),
        ) as Promise<void>;
    };

    const setModeForm = (row?: any) => () => {
        if (!setSelectedRow) resetForm();
        else if (row) setData(row);
        setSelectedRow(row === false ? null : row);
    };

    return {
        errors,
        data,
        processing,
        modeForm: selectedRow !== null,
        reset,
        setData: <K extends keyof T>(name: K, value: T[K]) => setData(name as any, value),
        handleSubmit,
        addField: <K extends keyof T>(name: K, label: string = '', formatter = (v) => v) => ({
            label: String(label || name),
            placeholder: String(label || name),
            onChange: (value: T[K]) => {
                setError(name as any, undefined);
                setData(name as any, value);
            },
            value: formatter(data[name] || '') as T[K],
            error: (errors[name as string] || undefined) as string | undefined,
            disabled: processing as boolean,
        }),
        setModeForm,
        setDeleteMode: (row: T) => () => {
            setData(row);
            openConfirmModal(
                'Discard changes?',
                'Are you sure you want to discard the current changes?',
                () => handleDelete(row),
                () => {},
            );
        },
        handleNew: (data: Partial<T>) => () => {
            setModeForm()();
            reset();
            setData((data || {}) as T);
        },
    };
}
