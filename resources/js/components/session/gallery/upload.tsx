import Button from '@/components/session/button';
import { InputFileArea } from '@/components/session/form';
import useGallery from '@/hooks/session/use-gallery';
import { cn } from '@/lib/utils';
import { UploadIcon } from 'lucide-react';

export default function Upload({ className = '', label }: { className?: string; label?: string }) {
    const { images, setImages, handleSubmit, error } = useGallery();
    return (
        <form className={cn('flex h-fit flex-1 flex-col gap-5 sm:sticky sm:top-20 sm:max-w-sm', className)} onSubmit={handleSubmit}>
            <p className="border-primary/20 bg-primary/5 rounded-lg border p-5 hyphens-auto opacity-80">
                {label || 'Upload images to the gallery. You can select multiple images at once.'}
            </p>
            <InputFileArea
                label="Images"
                placeholder="Upload your images here"
                error={error || ''}
                value={images}
                onChange={(images) => setImages(images)}
                className="sm:[&_.children]:aspect-video"
                accept="image/*"
                useName
            />
            <Button type="submit" label="Upload" icon={UploadIcon} className="w-full justify-center" />
        </form>
    );
}
