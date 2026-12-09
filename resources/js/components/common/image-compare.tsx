import { cn } from '@/lib/utils';
import { useCallback, useRef, useState } from 'react';

export default function ImageCompare({ beforeImage, afterImage, className = '' }) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const handleMouseDown = useCallback(() => setIsDragging(true), []);
    const handleMouseUp = useCallback(() => setIsDragging(false), []);
    const handleMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (!isDragging || !containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
            setSliderPosition(percentage);
        },
        [isDragging],
    );
    const handleTouchStart = useCallback(() => setIsDragging(true), []);
    const handleTouchEnd = useCallback(() => setIsDragging(false), []);
    const handleTouchMove = useCallback(
        (e: React.TouchEvent) => {
            if (!isDragging || !containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const x = e.touches[0].clientX - rect.left;
            const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
            setSliderPosition(percentage);
        },
        [isDragging],
    );

    return (
        <div className={cn('size-full', className)}>
            <div
                ref={containerRef}
                className="relative size-full overflow-hidden rounded-lg shadow-lg select-none"
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                {/* Imagen After (fondo) */}
                <div className="absolute inset-0">
                    <img src={afterImage} alt="After" className="size-full object-cover" draggable={false} />
                    <div className="absolute top-2 right-2 rounded-full bg-green-500 px-2 py-1 text-xs font-medium text-white">After</div>
                </div>
                {/* Imagen Before (overlay con clip) */}
                <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
                    <img src={beforeImage} alt="Before" className="size-full object-cover" draggable={false} />
                    <div className="absolute top-2 left-2 rounded-full bg-red-500 px-2 py-1 text-xs font-medium text-white">Before</div>
                </div>
                {/* Línea divisoria */}
                <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg" style={{ left: `${sliderPosition}%` }} />
                {/* Control deslizante */}
                <div
                    className="absolute top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 transform cursor-ew-resize items-center justify-center rounded-full bg-white shadow-lg transition-transform hover:scale-110"
                    style={{ left: `${sliderPosition}%` }}
                    onMouseDown={handleMouseDown}
                    onTouchStart={handleTouchStart}
                >
                    <div className="mr-0.5 h-3 w-0.5 rounded-full bg-gray-400" />
                    <div className="ml-0.5 h-3 w-0.5 rounded-full bg-gray-400" />
                </div>
            </div>
        </div>
    );
}
