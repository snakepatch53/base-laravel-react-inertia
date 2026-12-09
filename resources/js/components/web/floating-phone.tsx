import { InfoT } from '@/types';
import { PhoneCallIcon } from 'lucide-react';

export default function FloatingPhone({ info }: { info: InfoT }) {
    return (
        <a
            href={`tel:${info.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group fixed right-6 bottom-6 z-50 lg:hidden"
            aria-label="Contact via Phone"
        >
            <div className="relative">
                <div className="bg-c1 absolute inset-0 animate-ping rounded-full opacity-25" />
                <div className="bg-c1 relative flex size-14 items-center justify-center rounded-full shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-xl">
                    <PhoneCallIcon className="size-6 text-white" />
                </div>
                <div className="bg-foreground text-background pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Call us now!
                    <div className="border-l-foreground absolute top-1/2 left-full -translate-y-1/2 border-8 border-transparent" />
                </div>
            </div>
        </a>
    );
}
