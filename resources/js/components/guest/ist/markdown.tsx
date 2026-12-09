import { slugify } from '@/lib/slug';
import { isValidElement, useState, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

function extractText(node: ReactNode): string {
    if (typeof node === 'string' || typeof node === 'number') {
        return String(node);
    }

    if (Array.isArray(node)) {
        return node.map(extractText).join('');
    }

    if (isValidElement<{ children?: ReactNode }>(node)) {
        return extractText(node.props.children);
    }

    return '';
}

function CodeBlock({ children }: { children?: ReactNode }) {
    const [copied, setCopied] = useState(false);
    const text = extractText(children);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch {
            // El portapapeles puede no estar disponible.
        }
    };

    return (
        <div className="group relative my-6">
            <button
                type="button"
                onClick={copy}
                className="border-border-soft dark:border-border-dark bg-background/90 dark:bg-background-dark/90 text-foreground-muted dark:text-foreground-muted-dark hover:text-foreground dark:hover:text-foreground-dark absolute top-3 right-3 z-10 rounded-md border px-2.5 py-1 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
            >
                {copied ? 'Copiado' : 'Copiar'}
            </button>
            <pre className="border-border-soft dark:border-border-dark bg-background-alt dark:bg-background-dark-2 text-foreground dark:text-foreground-dark overflow-x-auto rounded-2xl border p-5 text-sm [&_code]:bg-transparent [&_code]:p-0">
                {children}
            </pre>
        </div>
    );
}

const components: Components = {
    h2: ({ children }) => (
        <h2 id={slugify(extractText(children))} className="scroll-mt-28">
            {children}
        </h2>
    ),
    h3: ({ children }) => (
        <h3 id={slugify(extractText(children))} className="scroll-mt-28">
            {children}
        </h3>
    ),
    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
};

export function Markdown({ children, className = '' }: { children: string; className?: string }) {
    return (
        <div
            className={`prose prose-neutral dark:prose-invert prose-headings:font-primary prose-headings:tracking-tight prose-a:text-brand-accent-deep dark:prose-a:text-brand-secondary prose-a:no-underline hover:prose-a:underline max-w-none ${className}`}
        >
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                {children}
            </ReactMarkdown>
        </div>
    );
}
