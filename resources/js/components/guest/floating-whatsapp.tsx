import { MessageCircleIcon } from 'lucide-react';

export default function FloatingWhatsapp() {
    return (
        <a
            href="https://wa.me/12038182579?text=Hola%2C%20me%20interesa%20una%20consulta%20gratuita"
            target="_blank"
            rel="noopener noreferrer"
            className="group fixed right-6 bottom-6 z-50"
            aria-label="Contact via WhatsApp"
        >
            <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" />
                <div className="relative flex size-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-xl">
                    <MessageCircleIcon className="size-6 text-white" />
                </div>
                <div className="bg-foreground text-background pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Write to us now!
                    <div className="border-l-foreground absolute top-1/2 left-full -translate-y-1/2 border-8 border-transparent" />
                </div>
            </div>
        </a>
    );
}
