import React, { JSX } from 'react';

type WithoutIndex<T> = T extends object ? T : { item: T };

export default function ArrayMap<T, K extends string>(props: {
    list: T[];
    component: React.ComponentType<Partial<{ index: number } & Record<K, T>>>;
    keyName?: keyof T;
    paramName: K;
    onProps?: (item: T, index: number) => Record<string, any>;
}): JSX.Element;
export default function ArrayMap<T>(props: {
    list: T[];
    component: React.ComponentType<Partial<{ index: number } & WithoutIndex<T>>>;
    keyName?: keyof T;
    paramName?: undefined;
    onProps?: (item: T, index: number) => Record<string, any>;
}): JSX.Element;
export default function ArrayMap<T, K extends string | undefined = undefined>({
    list,
    component,
    keyName,
    paramName,
    onProps,
}: {
    list: T[];
    component: React.ComponentType<any>;
    keyName?: keyof T;
    paramName?: K;
    onProps?: (item: T, index: number) => Record<string, any>;
}) {
    type ItemProps = K extends string ? Record<K, T> : WithoutIndex<T>;
    const Component = component as any;

    return (
        <>
            {list.map((item, index) => {
                let props = onProps ? onProps(item, index) : {};
                props = { ...props, ...(paramName ? ({ [paramName]: item } as Record<K & string, T>) : (item as unknown as ItemProps)) };
                const key = String((item as any)?.[keyName || 'id'] || index);
                return <Component key={key} {...props} index={index} />;
            })}
        </>
    );
}
