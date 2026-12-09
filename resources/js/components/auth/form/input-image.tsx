import { cn } from '@/lib/utils';
import { ImagePlusIcon, MessageCircleQuestionIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Layout } from './layout';

export function InputImage({
    label,
    error,
    accept = 'image/*',
    value = '',
    onChange = null,
    disabled = false,
    currentImageUrl = undefined,
    className = '',
    classImage = '',
    classIcon = '',
    ...props
}) {
    const [preview, setPreview] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState<boolean>(false);
    const dragCounter = useRef(0);
    const dragTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const processSelectedFile = (file: File | null) => {
        onChange?.(file);
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setPreview(event.target?.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        processSelectedFile(file);
    };

    const handleDrag = (e: React.DragEvent<HTMLLabelElement>, isEntering: boolean) => {
        e.preventDefault();
        e.stopPropagation();
        if (isEntering) {
            dragCounter.current += 1;
            if (dragTimeoutRef.current) {
                clearTimeout(dragTimeoutRef.current);
                dragTimeoutRef.current = null;
            }
            setIsDragging(true);
        } else {
            dragCounter.current -= 1;
            if (dragCounter.current === 0) {
                dragTimeoutRef.current = setTimeout(() => {
                    setIsDragging(false);
                }, 50);
            }
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        dragCounter.current = 0;
        setIsDragging(false);
        if (dragTimeoutRef.current) {
            clearTimeout(dragTimeoutRef.current);
            dragTimeoutRef.current = null;
        }
        const file = e.dataTransfer.files[0];
        if (file && (accept === '*' || file.type.startsWith(accept.replace('/*', '')))) {
            processSelectedFile(file);
        }
    };

    useEffect(() => {
        return () => {
            if (dragTimeoutRef.current) clearTimeout(dragTimeoutRef.current);
        };
    }, []);

    useEffect(() => {
        if (typeof value === 'string') {
            onChange(null);
        }
    }, [value]); // eslint-disable-line

    return (
        <Layout
            label={label}
            error={error}
            className={cn(
                'flex h-auto w-full max-w-56 flex-col',
                {
                    'pointer-events-none opacity-50': disabled,
                },
                className,
            )}
        >
            <label
                className={cn(
                    'group relative mt-1 block aspect-square h-full w-full cursor-pointer overflow-hidden rounded-xl bg-black/10 dark:bg-white/10',
                    {
                        'ring-primary border-primary border-2 border-dashed ring-4': isDragging,
                    },
                    classImage,
                )}
                onDragOver={(e) => handleDrag(e, true)}
                onDragEnter={(e) => handleDrag(e, true)}
                onDragLeave={(e) => handleDrag(e, false)}
                onDrop={handleDrop}
            >
                {preview && <img src={preview} alt="Preview" className={cn('h-full w-full object-contain')} />}
                {!preview && currentImageUrl && <img src={currentImageUrl} alt="Current image" className={cn('h-full w-full object-contain')} />}
                {!preview && !currentImageUrl && (
                    <div className="flex h-full items-center justify-center bg-neutral-100 dark:bg-neutral-800">
                        <ImagePlusIcon className={cn('h-full w-full max-w-20 text-neutral-400', classIcon)} />
                    </div>
                )}
                <div
                    className={cn('absolute inset-0 flex flex-col items-center justify-center gap-2 backdrop-blur-sm transition-opacity', {
                        'bg-black/30 opacity-100 dark:bg-white/20': isDragging,
                        'bg-black/10 opacity-0 group-hover:opacity-100 dark:bg-white/10': !isDragging,
                    })}
                >
                    <ImagePlusIcon
                        className={cn(
                            {
                                'text-white dark:text-black': isDragging,
                                'text-black': !isDragging,
                            },
                            classIcon,
                        )}
                        size={60}
                    />
                    {isDragging && <p className="text-lg font-medium text-white dark:text-black">Drop file here</p>}
                </div>
                <div className="group/dialog absolute top-0 left-0 flex w-full pt-1 pl-1.5">
                    <MessageCircleQuestionIcon className="size-5" />
                    <div className="relative w-full">
                        <div className="absolute top-0 max-h-0 w-full overflow-hidden px-1 transition-all duration-300 group-hover/dialog:max-h-26">
                            <small className="block w-full rounded-lg bg-white/50 p-2 text-xs hyphens-auto shadow-lg backdrop-blur-md dark:bg-black/50">
                                Optimize the image &lt;100KB before uploading. Use{' '}
                                <a
                                    href="https://squoosh.app/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline dark:text-blue-400"
                                >
                                    squoosh
                                </a>
                            </small>
                        </div>
                    </div>
                </div>
                <input
                    id={`file-${label}`}
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    accept={accept}
                    disabled={disabled}
                    {...props}
                />
            </label>
        </Layout>
    );
}
