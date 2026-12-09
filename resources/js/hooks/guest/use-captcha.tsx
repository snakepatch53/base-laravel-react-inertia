import { useCallback, useEffect, useState } from 'react';

type CaptchaT = {
    id: number;
    img: string;
    created_at: string;
    expires_at: string;
    ttl: number;
};

export default function useCaptcha() {
    const [captcha, setCaptcha] = useState<CaptchaT | null>(null);
    const generate = useCallback(() => {
        setCaptcha(null);
        fetch(route('web.get-captcha'))
            .then((response) => response.json())
            .then((data) => {
                setCaptcha(data);
                const createdAt = new Date(data.created_at);
                const expiresAt = new Date(data.expires_at);
                const millisecondsUntilExpiration = expiresAt.getTime() - createdAt.getTime();
                setTimeout(generate, millisecondsUntilExpiration);
            })
            .catch((error) => console.error(error));
    }, []);

    useEffect(() => {
        generate();
    }, [generate]);

    return {
        captcha,
        generate,
    };
}
