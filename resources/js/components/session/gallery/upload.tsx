import { Button } from '@/components/common/ui/button';
import { InputFileArea } from '@/components/session/form/input-file-area';
import useGallery from '@/hooks/session/use-gallery';
import { Upload as UploadIcon } from 'lucide-react';

export default function Upload({ className = '', label }: { className?: string; label?: string }) {
    const { images, setImages, handleSubmit, error } = useGallery();

    return (
        <form onSubmit={handleSubmit} className={className}>
            <div className="panel-sheet flex flex-col gap-4 p-4">
                <p className="text-foreground-muted text-xs leading-relaxed dark:text-white/45">
                    {label || 'Subí varias imágenes a la vez. El nombre que escribas se usa como texto alternativo.'}
                </p>
                <InputFileArea value={images} onChange={setImages} error={error} />
                <Button type="submit" icon={UploadIcon} label="Subir imágenes" className="w-full justify-center" />
            </div>
        </form>
    );
}
