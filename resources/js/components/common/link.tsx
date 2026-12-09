import { fastTry } from '@/lib/utils';
import { LinkPropsT } from '@/types';
import { Link as LinkInertia } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Link({ route: routeName, params, absolute, href, children, onActive = () => {}, ...props }: LinkPropsT) {
    let hrefRoute: string;
    if (routeName) hrefRoute = route(routeName, params, absolute);
    else if (href) hrefRoute = href;
    else console.error(new Error('Link requires either "route" or "href" prop'));
    const Component: React.ElementType = fastTry(() => new URL(hrefRoute, window.location.origin).hostname !== window.location.hostname)
        ? 'a'
        : (LinkInertia as React.ElementType);
    const isActive = fastTry(() => new URL(hrefRoute).pathname === new URL(window.location.href).pathname);
    useEffect(() => {
        if (isActive) onActive(true);
    }, [isActive, onActive]);

    return (
        <Component href={hrefRoute} {...props}>
            {children}
        </Component>
    );
}
