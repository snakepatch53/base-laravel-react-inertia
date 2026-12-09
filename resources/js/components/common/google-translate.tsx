import { cn } from '@/lib/utils';
import { EarthIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export function GoogleTranslateLoader() {
    useEffect(() => {
        if ((window as any).google?.translate) return;
        (window as any).googleTranslateElementInit = () =>
            new (window as any).google.translate.TranslateElement({ pageLanguage: 'en' }, 'google_translate_element');
        const script = document.createElement('script');
        script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.body.appendChild(script);
    }, []);

    return (
        <>
            <div id="google_translate_element" style={{ display: 'none' }} />
            <style>{`
                .skiptranslate { display: none !important; }
                body { top: 0 !important; }
            `}</style>
        </>
    );
}
export function GoogleTranslateDropdown() {
    const [selectedLang, setSelectedLang] = useState<'en' | 'es'>('en');

    useEffect(() => {
        const cookieValue = document.cookie
            .split('; ')
            .find((row) => row.startsWith('googtrans='))
            ?.split('=')[1];

        const targetLang = cookieValue?.split('/')[2] === 'es' ? 'es' : 'en';
        setSelectedLang(targetLang);
    }, []);

    const setLang = (lang: 'en' | 'es') => {
        setSelectedLang(lang);
        const domain = window.location.hostname === 'localhost' ? '' : `;domain=.${window.location.hostname.replace(/^www\./, '')}`;

        if (lang === 'en') {
            document.cookie = `googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT`;
            document.cookie = `googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT${domain}`;
        } else {
            const secureFlag = window.location.protocol === 'https:' ? ';Secure;SameSite=Lax' : '';
            document.cookie = `googtrans=/en/es;path=/${domain}${secureFlag}`;
            document.cookie = `googtrans=/en/es;path=/${secureFlag}`;
        }
        try {
            sessionStorage.removeItem('googtrans');
        } catch (e) {}

        window.location.reload();
    };

    return (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[13px] font-semibold tracking-wide text-gray-300 backdrop-blur-sm">
            <EarthIcon className="size-3.5 shrink-0 text-gray-400" />
            <button
                type="button"
                className={cn('transition-colors duration-200', {
                    'text-white': selectedLang === 'en',
                    'text-gray-400 hover:text-white': selectedLang !== 'en',
                })}
                onClick={() => setLang('en')}
            >
                EN
            </button>
            <span className="text-gray-500 select-none">/</span>
            <button
                type="button"
                className={cn('transition-colors duration-200', {
                    'text-white': selectedLang === 'es',
                    'text-gray-400 hover:text-white': selectedLang !== 'es',
                })}
                onClick={() => setLang('es')}
            >
                ES
            </button>
        </div>
    );
}
