import { FontAwesomeIcon } from '@/components/common/font-awesome-icon';
import type { SocialT } from '@/types';
import { usePage } from '@inertiajs/react';

export function SocialLayout({ children }) {
    const { socials } = usePage<{ socials: SocialT[] }>().props;

    return (
        <div className="flex">
            <div className="flex-1 sm:[&_section]:pr-0">{children}</div>
            <div className="sticky top-0 hidden h-dvh flex-col justify-center px-5 sm:flex">
                {socials.map((social) => (
                    <a
                        key={social.id}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-c3 dark:hover:text-c1 hover:text-c1 flex size-10 items-center justify-center rounded-full opacity-80 transition-all duration-300 hover:scale-110 hover:opacity-100 dark:text-white"
                    >
                        <FontAwesomeIcon icon={social.icon} className="size-4.5 text-xl" />
                    </a>
                ))}
            </div>
        </div>
    );
}
