import { useAppearance } from '@/hooks/common/use-appearance';
import { cn, fastTry } from '@/lib/utils';
import '@blocknote/core/fonts/inter.css';
import { BlockNoteView } from '@blocknote/mantine';
import '@blocknote/mantine/style.css';
import { useCreateBlockNote } from '@blocknote/react';
import { useEffect } from 'react';
import { Layout } from './layout';

export function InputMarkdown({
    label,
    error,
    value,
    onChange,
    editable = true,
    className = '',
    ...props
}: {
    label?: string;
    error?: string;
    value: string;
    onChange?: (value: string) => void;
    editable?: boolean;
    className?: string;
} & Omit<React.ComponentPropsWithoutRef<typeof BlockNoteView>, 'editor' | 'onChange' | 'editable'>) {
    const editor = useCreateBlockNote();
    const { isDark } = useAppearance();
    useEffect(() => {
        if (!value || !editor) return;
        const currentMarkdown = editor.blocksToMarkdownLossy(editor.document);
        if (currentMarkdown !== value) {
            const blocks = editor.tryParseMarkdownToBlocks(value);
            editor.replaceBlocks(editor.document, blocks);
        }
    }, [value, editor]);
    const handleChange = () => {
        if (!editor) return;
        fastTry(() => {
            const blocks = editor.document;
            const markdown = editor.blocksToMarkdownLossy(blocks);
            onChange?.(markdown);
        });
    };

    return (
        <Layout as="div" label={label} error={error} className={cn('h-auto', className)}>
            <BlockNoteView
                editor={editor}
                theme={isDark ? 'dark' : 'light'}
                onChange={handleChange}
                editable={editable}
                className={cn('flex-1 [&_.bn-editor]:bg-transparent! [&_img]:w-full', {
                    'rounded-md border py-2': editable,
                    '[&_.bn-editor]:p-0!': !editable,
                })}
                {...props}
            />
        </Layout>
    );
}

// import { useAppearance } from '@/hooks/common/use-appearance';
// import { cn, fastTry } from '@/lib/utils';
// import '@blocknote/core/fonts/inter.css';
// import '@blocknote/mantine/style.css';
// import { BlockNoteView } from '@blocknote/mantine';
// import { useCreateBlockNote } from '@blocknote/react';
// import { Layout } from './layout';

// export function InputBlocknote({ label, error, value, onChange, editable = true, className = '', ...props }) {
//     const editor = useCreateBlockNote({
//         initialContent: fastTry(() => JSON.parse(value)) || undefined,
//     });
//     const { isDark } = useAppearance();
//     const handleChange = () => {
//         if (!editor) return;
//         onChange?.(fastTry(() => JSON.stringify(editor.document)) || '');
//     };

//     return (
//         <Layout as="div" label={label} error={error} className={cn('h-auto', className)}>
//             <BlockNoteView
//                 editor={editor}
//                 theme={isDark ? 'dark' : 'light'}
//                 onChange={handleChange}
//                 editable={editable}
//                 className="flex-1 rounded-md border py-2 dark:bg-[#1f1f1f] [&_img]:w-full"
//                 {...props}
//             />
//         </Layout>
//     );
// }
