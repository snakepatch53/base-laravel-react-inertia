import { animate, cn } from '@/lib/utils';
import type { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';
import { CalendarIcon, MailIcon, MessageCircleIcon, PhoneIcon, XIcon } from 'lucide-react';
import { create } from 'zustand';
import Link from '../common/link';
import { ShowIf } from '../common/show-if';

const PopupStore = create<{ open: boolean; toggle: () => void }>((set) => ({
    open: true,
    toggle: () => animate(() => set((state) => ({ open: !state.open }))),
}));
export default function FloatingContactMenu() {
    const { open, toggle } = PopupStore();
    const { info } = usePage<{ info: InfoT }>().props;
    const whatsappLink = `https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(info.name)},%20I%20would%20like%20to%20inquire%20about%20your%20services.`;

    return (
        <div className="fixed bottom-0 z-20 flex w-full sm:right-5 sm:w-auto">
            <div className="relative w-full">
                <ShowIf condition={open} as="div" className="absolute bottom-full flex flex-col items-center">
                    <div className="border-c1 dark:bg-c3 rounded-3xl border-4 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold uppercase">Welcome to {info.name}</h3>
                            <button
                                className="flex size-7 translate-x-2 -translate-y-3 items-center justify-center opacity-70 transition-all duration-200 hover:opacity-100"
                                onClick={toggle}
                            >
                                <XIcon className="size-4" />
                            </button>
                        </div>
                        <small className="text-muted-foreground">I'm here if you have any questions or need help with your insurance claim!</small>
                    </div>
                    <div className="-translate-y-1/2">
                        <div className="to-c1 size-4 rotate-45 bg-linear-to-br from-transparent from-50% to-50%" />
                    </div>
                </ShowIf>
                <ul className="bg-c1 flex w-full border-t border-t-white/20 p-2 text-white sm:rounded-t-2xl">
                    {[
                        { icon: PhoneIcon, label: 'Call', href: `tel:${info.phone.replace(/[^0-9]/g, '')}` },
                        { icon: MailIcon, label: 'Email', href: `mailto:${info.email}` },
                        { icon: CalendarIcon, label: 'Book', href: route('web.contact') },
                        { icon: MessageCircleIcon, label: 'Chat', href: whatsappLink, targetBlank: true },
                    ].map((item, index) => (
                        <li key={index} className="flex-1 shrink-0">
                            <Link
                                href={item.href}
                                {...(item.targetBlank ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className={cn(
                                    'flex flex-col items-center justify-center gap-1 py-1 text-center transition-all duration-200 hover:scale-110 sm:px-7',
                                    {
                                        'border-l border-l-white/30': index !== 0,
                                    },
                                )}
                            >
                                <item.icon className="size-5" />
                                <span className="xxs:text-base text-sm">{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
