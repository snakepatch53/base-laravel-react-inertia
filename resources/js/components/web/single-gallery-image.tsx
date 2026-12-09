import { cn } from '@/lib/utils';
import type { ImageT } from '@/types';
import { ShowIf } from '../common/show-if';

export default function SingleGalleryImage({
    image,
    title,
    onClick,
    className = '',
    withTexts = false,
}: {
    image: ImageT;
    title?: string;
    onClick: () => void;
    className?: string;
    withTexts?: boolean;
}) {
    return (
        <div className={cn('group relative aspect-square cursor-pointer overflow-hidden', className)} onClick={onClick}>
            <img
                src={image.url}
                alt={image.name}
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <ShowIf
                condition={withTexts}
                as="div"
                className="relative z-10 flex size-full flex-col justify-between bg-linear-to-b from-black/35 via-transparent to-black/80 p-4 text-white"
            >
                <div className="bg-c1 flex w-fit flex-col gap-1 p-1">
                    <span className="text-sm leading-tight font-bold text-black">{title}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-2xl font-bold text-gray-200 uppercase">{image.alt}</span>
                    <span className="text-xs text-gray-300">Pensilvania. {formatTimeAgo(image.date)} </span>
                </div>
            </ShowIf>
        </div>
    );
}

const formatTimeAgo = (dateString) => {
    if (!dateString) return '';

    const pastDate = new Date(dateString);
    const currentDate = new Date();

    // Obtenemos la diferencia en milisegundos
    const differenceInMs = currentDate.getTime() - pastDate.getTime();

    // Conversiones básicas de tiempo
    const differenceInDays = Math.floor(differenceInMs / (1000 * 60 * 60 * 24));
    const differenceInMonths = Math.floor(differenceInDays / 30);
    const differenceInYears = Math.floor(differenceInDays / 365);

    // 1. Si ha pasado 1 año o más
    if (differenceInYears >= 1) {
        return differenceInYears === 1 ? '1 year' : `${differenceInYears} years`;
    }

    // 2. Si ha pasado 1 mes (30 días) o más
    if (differenceInDays >= 30) {
        return differenceInMonths === 1 ? '1 month' : `${differenceInMonths} months`;
    }

    // 3. Si ha pasado menos de un mes, mostrar en días
    if (differenceInDays > 0) {
        return differenceInDays === 1 ? '1 day' : `${differenceInDays} days`;
    }

    return 'Today'; // Por si la fecha es de hoy
};
