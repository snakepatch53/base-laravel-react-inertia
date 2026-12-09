import { cn } from '@/lib/utils';
import { Play } from 'lucide-react';

export default function Video({ src = undefined, playVisible = true, className = '', onClick = () => {}, children = undefined }) {
    return (
        <div
            className={cn(
                'group relative aspect-video w-full cursor-pointer overflow-hidden rounded-3xl leading-none [&_.yt-lite]:h-full [&_.yt-lite]:w-full [&_.yt-lite]:[background-size:100%_100%]',
                className,
            )}
            onClick={onClick}
        >
            {src && <img src={src} className="!m-0 h-full w-full object-cover" />}
            {children}
            <div
                className={cn(
                    'play-wrapp xs:size-28 pointer-events-none absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-white/40 backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:bg-white/70',
                    { 'opacity-0': !playVisible },
                )}
            >
                <Play className="icon fill-brand text-brand xs:size-14 size-7" />
            </div>
        </div>
    );
}
