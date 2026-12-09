export function LeafMark({ className = '' }: { className?: string }) {
    return (
        <svg viewBox="0 0 240 320" fill="none" className={className} aria-hidden="true">
            <path d="M120 302V82" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path
                d="M120 82C60 82 20 122 20 182c0 40 24 70 60 84 24-14 40-40 40-72V82Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path
                d="M120 82c60 0 100 40 100 100 0 40-24 70-60 84-24-14-40-40-40-72V82Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path
                d="M120 112 70 152M120 152 56 192M120 192 66 228M120 112l50 40M120 152l64 40M120 192l54 36"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity=".7"
            />
        </svg>
    );
}
