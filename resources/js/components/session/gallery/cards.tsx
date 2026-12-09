import { openImageViewer } from '@/hooks/common/use-image-viewer';
import useCrud from '@/hooks/session/use-crud';
import useGallery from '@/hooks/session/use-gallery';
import type { ImageT } from '@/types';
import { usePage } from '@inertiajs/react';
import { CopyIcon, EditIcon, SaveIcon, TrashIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from './';

export default function Cards() {
    const { images } = usePage<{ images: ImageT[] }>().props;
    const { data, setData, errors, modeForm, setModeForm, handleSubmit } = useCrud<ImageT>('auth.images');
    const [searchTerm, setSearchTerm] = useState('');
    const filteredImages = images.filter((image) => image.alt.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="flex-1">
            <div className="bg-background sticky top-15 z-20 flex items-center py-2">
                <input
                    type="text"
                    placeholder='Search images by name, e.g., "roofing-1"'
                    className="w-full flex-1 rounded-md border border-gray-300 p-2"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            {filteredImages.length > 0 && (
                <div className="grid-autofill-130 grid gap-5">
                    {filteredImages.map((image) => (
                        <ImageCard
                            key={image.id}
                            image={image}
                            isEditMode={modeForm && data.id === image.id}
                            error={errors.alt}
                            value={data.alt}
                            onChange={(value) => setData('alt', value)}
                            onClickEdit={setModeForm(image)}
                            onClickSave={() => handleSubmit(null)}
                        />
                    ))}
                </div>
            )}
            {filteredImages.length === 0 && <div className="py-10 text-center text-gray-500">No images in the gallery.</div>}
        </div>
    );
}

function ImageCard({
    image,
    isEditMode,
    error,
    value,
    onChange,
    onClickEdit,
    onClickSave,
}: {
    image: ImageT;
    isEditMode: boolean;
    error: string;
    value: string;
    onChange: (value: string) => void;
    onClickEdit: () => void;
    onClickSave: () => void;
}) {
    const { handleDelete } = useGallery();

    return (
        <div key={image.id} className="relative flex w-full flex-col gap-2">
            <div className="group/img aspect-4/3 w-full cursor-pointer overflow-hidden rounded-lg border" onClick={() => openImageViewer(image, [])}>
                <img src={image.url} alt={image.name} className="size-full object-cover transition-transform group-hover/img:scale-110" />
            </div>
            {!isEditMode && (
                <div className="flex items-center justify-between gap-1">
                    <span className="flex-1 truncate text-sm font-medium">{image.alt || image.name}</span>
                    <Button
                        icon={EditIcon}
                        onClick={onClickEdit}
                        className="border-blue-700 bg-blue-700/10 text-blue-700 hover:bg-blue-700/20 hover:opacity-100 dark:border-blue-400 dark:bg-blue-400/10 dark:text-blue-400 hover:dark:bg-blue-400/20"
                    />
                </div>
            )}
            {isEditMode && (
                <>
                    <div className="flex items-center justify-between gap-1">
                        <input
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            className="w-full flex-1 rounded-md border px-2 py-1 text-sm outline-none"
                            readOnly={!isEditMode}
                        />
                        <Button
                            icon={SaveIcon}
                            onClick={onClickSave}
                            className="border-green-700 bg-green-700/10 text-green-700 hover:bg-green-700/20 hover:opacity-100 dark:border-green-400 dark:bg-green-400/10 dark:text-green-400 hover:dark:bg-green-400/20"
                        />
                    </div>
                    {error && <p className="truncate text-xs text-red-600">{error}</p>}
                </>
            )}
            <Button
                icon={CopyIcon}
                onClick={() => navigator.clipboard.writeText(image.url)}
                className="absolute top-2 left-2 border-gray-600/50 bg-gray-600/30 text-white hover:bg-gray-700"
            />
            <Button
                icon={TrashIcon}
                onClick={() => handleDelete(image.id)}
                className="absolute top-2 right-2 border-red-600/50 bg-red-600/30 text-white hover:bg-red-700"
            />
        </div>
    );
}
