import { Markdown } from '@/components/guest/ist/markdown';
import DocsLayout from '@/layouts/guest/docs-layout';
import type { Doc, DocGroup, DocLink } from '@/types';

interface DocsShowProps {
    doc: Doc;
    groups: DocGroup[];
    prev: DocLink | null;
    next: DocLink | null;
}

export default function DocsShow({ doc, groups, prev, next }: DocsShowProps) {
    return (
        <DocsLayout
            title={doc.title}
            description={doc.description}
            current={doc.slug}
            groups={groups}
            toc={doc.toc}
            prev={prev}
            next={next}
        >
            <p className="text-brand-accent-deep dark:text-brand-secondary text-xs font-semibold tracking-[0.2em] uppercase">{doc.group}</p>
            <Markdown className="mt-4">{doc.content}</Markdown>
        </DocsLayout>
    );
}
