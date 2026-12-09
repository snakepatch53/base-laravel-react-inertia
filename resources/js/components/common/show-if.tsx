export function ShowIf<T extends React.ElementType>({
    as,
    condition,
    children,
    ...props
}: { as?: T; condition: boolean; children: React.ReactNode } & React.ComponentPropsWithoutRef<T>) {
    if (as) {
        const Component = as as any;
        return condition && <Component {...props}>{children}</Component>;
    } else return condition && children;
}
