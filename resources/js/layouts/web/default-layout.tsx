import { GoogleTranslateLoader } from '@/components/common/google-translate';
import { ShowIf } from '@/components/common/show-if';
import Breadcrumbs from '@/components/web/breadcrumbs';
import FloatingPhone from '@/components/web/floating-phone';
import Footer from '@/components/web/footer';
import Header from '@/components/web/header/header';
import HeaderTop from '@/components/web/header/header-top';
import ImageViewer from '@/components/web/image-viewer';
import Hero from '@/components/web/sections/hero';
import Title from '@/components/web/title';
import { useAppearance } from '@/hooks/common/use-appearance';
import type { BreadcrumbsPropsT, GhlT, InfoT } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';
import { ToastContainer } from 'react-toastify';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/effect-cards';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export function DefaultLayout({
    title = '',
    breadcrumbs,
    hero,
    classHeaderTop = '',
    classHeader = '',
    children,
}: {
    title?: string;
    breadcrumbs?: BreadcrumbsPropsT;
    hero?: {
        title?: React.ComponentProps<typeof Title>;
        imageUrl?: string;
        className?: string;
        children?: React.ReactNode;
    };
    classHeaderTop?: string;
    classHeader?: string;
    children?: React.ReactNode;
}) {
    const { info, ghl } = usePage<{ info: InfoT; ghl: GhlT }>().props;
    const { isDark } = useAppearance();
    const useRecaptcha = !!info.google_captcha_api_sitekey;

    const pageContent = (
                <div className="dark:bg-c3 min-h-screen transition-colors duration-500">
                    <Head title={title ? `${title} - ${info.name}` : info.name} />
                    {/* <div className="absolute top-0 left-0 z-50 h-screen w-full"> */}
                    <HeaderTop className={classHeaderTop} />
                    <Header className={classHeader} />
                    {/* </div> */}
                    <ShowIf condition={!!breadcrumbs}>
                        <Breadcrumbs {...breadcrumbs} title={breadcrumbs?.title || title} />
                    </ShowIf>
                    <ShowIf condition={!!hero}>
                        <Hero title={hero?.title} imageUrl={hero?.imageUrl} className={hero?.className} children={hero?.children} />
                    </ShowIf>

                    <div>{children}</div>
                    <Footer />
                    <ToastContainer theme={isDark ? 'dark' : 'light'} />
                    <ImageViewer />
                    {/* <FloatingChat /> */}
                    {/* <FloatingWhatsapp /> */}
                    {/* <FloatingContactMenu /> */}
                    {!ghl?.chat_enabled && <FloatingPhone info={info} />}
                </div>
    );

    return (
        <>
            <GoogleTranslateLoader />
            {useRecaptcha ? (
                <GoogleReCaptchaProvider reCaptchaKey={info.google_captcha_api_sitekey || ''}>{pageContent}</GoogleReCaptchaProvider>
            ) : (
                pageContent
            )}
            <div className="bg-c1/10 pointer-events-none fixed top-30 right-10 size-50 animate-pulse rounded-full blur-2xl duration-10000" />
            {/* <div className="bg-c1/20 pointer-events-none fixed top-1/2 left-1/2 size-50 -translate-1/2 animate-pulse rounded-full opacity-10 blur-2xl delay-150 duration-10000" /> */}
            <div className="bg-c1/10 pointer-events-none fixed bottom-10 left-10 size-50 animate-pulse rounded-full opacity-10 blur-2xl delay-300 duration-10000" />
        </>
    );
}
