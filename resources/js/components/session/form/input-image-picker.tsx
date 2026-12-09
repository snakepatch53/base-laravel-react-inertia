import useGallery from '@/hooks/session/use-gallery';
import { cn } from '@/lib/utils';
import type { ImageT } from '@/types';
import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { Layout } from './layout';

type PropsCommon = {
    label: string;
    error?: string;
    className?: string;
};
// Sobrecarga para maxLength = 1
type PropsSingle = {
    maxLength: 1;
    value: number;
    onChange: (value: number) => void;
} & PropsCommon;

// Sobrecarga para maxLength indefinido o > 1
type PropsMultiple = {
    maxLength?: number;
    value: number[];
    onChange: (value: number[]) => void;
} & PropsCommon;

export default function InputImagePicker({ label, onChange, value, error, className = '', maxLength }: PropsSingle | PropsMultiple) {
    const { images } = usePage<{ images: ImageT[] }>().props;
    const { openModal, setModalImagesPicked, setModalMaxLength } = useGallery();
    useEffect(() => {
        // para convertir el valor de string a array o number en cuanto cargue el componente
        if (typeof value === 'string' && value !== '' && maxLength > 1) onChange(JSON.parse(value));
    }, [value, maxLength, onChange]);
    const valueList = String(value) === '' ? [] : typeof value === 'string' ? JSON.parse(value) : value;
    const formattedValue = Array.isArray(valueList) ? valueList : valueList ? [valueList] : [];
    const selectedImages = images.filter((image) => formattedValue.includes(image.id));
    const onlyOne = maxLength === 1;

    return (
        <Layout label={label} error={error || ''} className={cn('h-auto [&_.children]:flex-col [&_.children]:gap-2', className)}>
            <div className="group relative flex min-h-20 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-300 p-5 transition-all duration-300 dark:border-white/10 dark:bg-white/5">
                {selectedImages.length > 0 ? (
                    <div className="grid-autofit-80 grid w-full gap-3">
                        {selectedImages.map((image) => (
                            <img
                                key={image.id}
                                src={image.url}
                                alt={image.alt || image.name}
                                className={cn('aspect-4/3 size-full rounded object-cover', {
                                    'xs:aspect-10/3 aspect-square size-full': onlyOne,
                                })}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-center">{onlyOne ? 'No image selected' : 'No images selected'}</p>
                )}
                <button
                    onClick={() => {
                        setModalMaxLength(maxLength || undefined);
                        setModalImagesPicked(selectedImages);
                        openModal((modalImagesPicked: ImageT[]) => {
                            let imagesPicked = modalImagesPicked;
                            if (maxLength !== undefined) imagesPicked = imagesPicked.slice(0, maxLength);
                            const ids = imagesPicked.map((image) => image.id);
                            if (onlyOne) return (onChange as (value: number) => void)(ids[0]);
                            (onChange as (value: number[]) => void)(ids);
                        });
                    }}
                    type="button"
                    className="bg-tertiary/60 absolute inset-0 flex items-center justify-center opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 hover:opacity-100 dark:text-white"
                >
                    {(Array.isArray(value) ? value : [value]).length > 0
                        ? !onlyOne
                            ? 'Modify Images'
                            : 'Modify Image'
                        : !onlyOne
                          ? 'Select Images'
                          : 'Select Image'}
                </button>
            </div>
        </Layout>
    );
}
