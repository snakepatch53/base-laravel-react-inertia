import ArrayMap from '@/components/common/array-map';
import { ShowIf } from '@/components/common/show-if';
import { cn } from '@/lib/utils';
import type { FileAreaValueT } from '@/types';
import { CameraIcon, FileIcon, TrashIcon } from 'lucide-react';
import { useState } from 'react';
import { Layout } from './layout';

export function InputFileArea({
    label,
    placeholder = 'Upload your files here',
    icon = CameraIcon,
    value,
    error,
    onChange,
    children,
    useName = false,
    className = '',
    ...props
}: {
    label?: string;
    placeholder?: string;
    icon?: React.ElementType;
    value: FileAreaValueT[];
    error?: string;
    onChange: (files: FileAreaValueT[]) => void;
    children?: React.ReactNode;
    useName?: boolean;
    className?: string;
} & Omit<React.ComponentPropsWithoutRef<'input'>, 'value' | 'onChange'>) {
    const ComponentIcon = icon as any;
    const values = value || [];
    const [isDragging, setIsDragging] = useState<boolean>(false);
    const handleDrag = (e: React.DragEvent<HTMLLabelElement>, newState: boolean) => {
        e.preventDefault();
        e.stopPropagation();
        if (!newState && !e.currentTarget.contains(e.relatedTarget as Node)) setIsDragging(false);
        else if (newState) setIsDragging(true);
    };
    const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        handleChange(files);
    };
    const handleChange = (files: File[]) => {
        const existingFiles = values.filter((v) => v.file).map((v) => v.file!);
        const allFiles = [...existingFiles, ...files];
        const uniqueFiles = allFiles.filter(
            (file, index, self) =>
                index === self.findIndex((f) => f.name === file.name && f.size === file.size && f.lastModified === file.lastModified),
        );
        const newImages: FileAreaValueT[] = uniqueFiles.map((file) => {
            const existing = values.find(
                (v) => v.file?.name === file.name && v.file?.size === file.size && v.file?.lastModified === file.lastModified,
            );
            if (existing) return existing;
            const id = crypto.randomUUID();
            const previewUrl = URL.createObjectURL(file);
            const nameWithoutExtension = file.name.replace(/\.[^/.]+$/, '');
            return {
                id,
                name: useName ? nameWithoutExtension : '',
                type: file.type,
                previewUrl,
                file,
            };
        });
        onChange(newImages);
    };
    const handleRemoveFile = (fileToRemove: FileAreaValueT) => onChange(values.filter((value) => value.id !== fileToRemove.id));

    return (
        <Layout as="div" label={label} error={error || ''} className={cn('h-auto', className)}>
            <label
                onDragOver={(e) => handleDrag(e, true)}
                onDragLeave={(e) => handleDrag(e, false)}
                onDrop={handleDrop}
                className={cn(
                    'group relative flex flex-1 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 p-10 text-center transition-all duration-300 hover:border-black hover:bg-black/5 dark:border-gray-700 dark:hover:border-white dark:hover:bg-white/5',
                    { 'border-primary dark:border-primary': isDragging },
                )}
            >
                <input
                    type="file"
                    className="hidden"
                    onChange={(e) => e.target.files && e.target.files.length > 0 && handleChange(Array.from(e.target.files))}
                    multiple
                    {...props}
                />
                <div className="preview-wrap grid-autofill-90 grid gap-3">
                    {values.length > 0 && !children && (
                        <ArrayMap
                            list={values}
                            component={PreviewFile}
                            paramName="value"
                            onProps={(item) => ({
                                file: item,
                                onRemove: () => handleRemoveFile(item),
                                onChange: (name: string) => {
                                    const newValues = values.map((v) => (v.id === item.id ? { ...v, name } : v));
                                    onChange(newValues);
                                },
                            })}
                        />
                    )}
                    {children}
                </div>
                <Placeholder condition={values.length === 0} isDragging={isDragging} placeholder={placeholder} ComponentIcon={ComponentIcon} />
            </label>
        </Layout>
    );
}

function PreviewFile({
    value,
    onRemove,
    onChange,
}: {
    value: FileAreaValueT;
    onRemove?: (value: FileAreaValueT) => void;
    onChange?: (value: string) => void;
}) {
    const handleRemove = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.preventDefault();
        e.stopPropagation();
        onRemove(value);
    };
    const isImage = value.type.includes('image');

    return (
        <div className="grid gap-1 text-xs">
            <div className="group/preview_file relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-gray-200 dark:border-white/10">
                <button
                    onClick={handleRemove}
                    className="absolute top-1 right-1 flex size-8 flex-col items-center justify-center rounded-md border border-red-500 bg-red-200/50 p-1 text-red-500 backdrop-blur-sm transition-transform duration-200 hover:scale-105"
                >
                    <TrashIcon className="size-4" />
                </button>
                {isImage && <img src={value.previewUrl} alt={value.name} className="pointer-events-none size-full object-cover" />}
                {!isImage && <FileIcon className="size-10" />}
            </div>
            <textarea
                value={value.name}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
                className="field-sizing-content w-full resize-none rounded-md border border-gray-300 px-2 py-1 outline-0 dark:border-white/15"
                placeholder="Descripción..."
            />
        </div>
    );
}

function Placeholder({
    condition,
    isDragging,
    placeholder,
    ComponentIcon,
}: {
    condition: boolean;
    isDragging: boolean;
    placeholder: string;
    ComponentIcon: React.ElementType;
}) {
    return (
        <ShowIf
            condition={condition}
            as="div"
            className={cn(
                'flex w-full flex-col items-center text-gray-600 opacity-70 transition-opacity duration-300 group-hover:opacity-100 dark:text-gray-300',
                { 'text-primary dark:text-primary opacity-100': isDragging },
            )}
        >
            <ComponentIcon className="pointer-events-none size-7" />
            <div className="pointer-events-none relative w-full text-center text-sm">
                <span
                    className={cn('absolute top-1/2 left-1/2 -translate-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100', {
                        'opacity-100': isDragging,
                    })}
                >
                    {isDragging ? 'Drop the files here' : 'Click to select files'}
                </span>
                <span className={cn('transition-opacity duration-300 group-hover:opacity-0', { 'opacity-0': isDragging })}>{placeholder}</span>
            </div>
        </ShowIf>
    );
}
