import { FormField } from '@/components/common/ui/form-field';
import { useAppearance } from '@/hooks/common/use-appearance';
import { cn, fastTry } from '@/lib/utils';
import '@blocknote/core/fonts/inter.css';
import { BlockNoteView } from '@blocknote/mantine';
import '@blocknote/mantine/style.css';
import { useCreateBlockNote } from '@blocknote/react';
import { useEffect } from 'react';

export function MarkdownEditor({
    label = 'Contenido',
    error,
    value,
    onChange,
    required = false,
    editable = true,
    disabled = false,
    className = '',
}: {
    label?: string;
    error?: string;
    value: string;
    onChange?: (value: string) => void;
    required?: boolean;
    editable?: boolean;
    disabled?: boolean;
    className?: string;
}) {
    const editor = useCreateBlockNote();
    const { isDark } = useAppearance();

    useEffect(() => {
        if (!value || !editor) return;
        const current = editor.blocksToMarkdownLossy(editor.document);
        if (current !== value) {
            const blocks = editor.tryParseMarkdownToBlocks(value);
            editor.replaceBlocks(editor.document, blocks);
        }
    }, [value, editor]);

    const handleChange = () => {
        if (!editor) return;
        fastTry(() => {
            onChange?.(editor.blocksToMarkdownLossy(editor.document));
        });
    };

    return (
        <FormField label={label} error={error} required={required} disabled={disabled} className={cn('lg:col-span-2', className)}>
            <div
                className={cn(
                    'border-border-soft overflow-hidden rounded-sm border bg-white dark:border-white/15 dark:bg-white/5',
                    editable && 'min-h-80',
                    disabled && 'pointer-events-none opacity-55',
                )}
            >
                <BlockNoteView
                    editor={editor}
                    theme={isDark ? 'dark' : 'light'}
                    onChange={handleChange}
                    editable={editable}
                    className={cn('min-h-80 [&_.bn-editor]:bg-transparent! [&_img]:w-full', {
                        '[&_.bn-editor]:min-h-80': editable,
                        '[&_.bn-editor]:p-0!': !editable,
                    })}
                />
            </div>
        </FormField>
    );
}
