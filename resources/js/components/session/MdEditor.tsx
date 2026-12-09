import MarkdownRender from '@/components/common/markdown-render';
import useGallery from '@/hooks/session/use-gallery';
import { beforeMountForIntl, onMountForIntl } from '@/lib/monaco';
import { cn } from '@/lib/utils';
import type { ImageT, InfoT } from '@/types';
import { usePage } from '@inertiajs/react';
import MonacoEditor from '@monaco-editor/react';
import { AlignCenter, Bold, Braces, Heading, Image, Images, List, MessageCircleQuestion, Signature } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function MdEditor({ value = '', preview = '', onChange = null, textClipboard = undefined }) {
    const { info } = usePage<{ info: InfoT }>().props;
    const { openModal, setModalImagesPicked, setModalMaxLength } = useGallery();
    const editorRef = useRef(null);
    const [input, setInput] = useState(
        `![Logo of ${info.name}](${info.logo})\n<center>\n\n# Welcome to ${info.name}\n</center>\n\nWrite here your content in **Markdown** or **HTML**.`,
    );

    useEffect(() => {
        if (value) {
            setInput(value);
        }
    }, [value]);

    const insertAtCursor =
        (before: string, after: string = '') =>
        () => {
            if (!editorRef.current) return;
            const editor = editorRef.current;
            const selection = editor.getSelection();
            const model = editor.getModel();
            if (!selection || !model) return;
            const selectedText = model.getValueInRange(selection);
            const newText = before + selectedText + after;
            editor.executeEdits('', [
                {
                    range: selection,
                    text: newText,
                    forceMoveMarkers: true,
                },
            ]);
            editor.focus();
            const newPosition = selection.getStartPosition();
            const offset = before.length + selectedText.length + after.length;
            const endPosition = model.modifyPosition(newPosition, offset);
            editor.setPosition(endPosition);
        };
    return (
        <div className="mx-auto flex max-h-[calc(100dvh-180px)] w-full gap-5">
            <div className="h-full flex-1 overflow-hidden rounded-lg border bg-[#292d3e]">
                <Tools
                    insertAtCursor={insertAtCursor}
                    openImages={() => {
                        setModalMaxLength(undefined);
                        setModalImagesPicked([]);
                        openModal((modalImagesPicked: ImageT[]) => {
                            modalImagesPicked.forEach((image) => {
                                insertAtCursor(`![${image.name}](/storage/img/images/${image.name})\n`)();
                            });
                        });
                    }}
                    textClipboard={textClipboard}
                />
                <Editor
                    editorRef={editorRef}
                    value={input}
                    onChange={(value) => {
                        setInput(value);
                        onChange?.(value);
                    }}
                />
            </div>
            <div className="scroll-style flex-1 overflow-y-auto rounded-lg border px-5 py-5">
                <MarkdownRender>{preview ? preview : input}</MarkdownRender>
            </div>
        </div>
    );
}

function Tools({ insertAtCursor, openImages = null, textClipboard = undefined }) {
    return (
        <div className="mb-2 flex gap-2 px-7 pt-5">
            <Tool icon={Heading} onClick={insertAtCursor('# ')} />
            <Tool icon={List} onClick={insertAtCursor('- ')} />
            <Tool icon={Bold} onClick={insertAtCursor('**', '**')} />
            <Tool icon={Braces} onClick={insertAtCursor('```js\n', '\n```')} />
            <Tool icon={Signature} onClick={insertAtCursor('_', '_')} />
            <Tool icon={AlignCenter} onClick={insertAtCursor('<center>\n\n', '\n</center>')} />
            <Tool icon={Image} onClick={insertAtCursor('<img alt="" style="border-radius:5px" src="', '" />')} />
            <Tool icon={Images} onClick={openImages} />
            {textClipboard && (
                <div className="group relative" onClick={() => navigator.clipboard.writeText(textClipboard)}>
                    <Tool icon={MessageCircleQuestion} />
                    <div className="absolute bottom-full left-1/2 hidden -translate-x-1/2 rounded bg-white/50 px-2 py-0.5 text-xs text-nowrap backdrop-blur-sm group-hover:block dark:bg-black/50">
                        Copy Prompt for IA ✨
                    </div>
                </div>
            )}
        </div>
    );
}

function Tool({ icon, onClick = () => {}, className = '' }) {
    const Icon = icon;
    return (
        <button
            className={cn(
                'cursor-pointer rounded bg-black/20 p-2 text-white transition-all duration-200 hover:scale-105 hover:bg-black/50',
                className,
            )}
            onClick={onClick}
        >
            <Icon size={15} />
        </button>
    );
}

function Editor({ editorRef, value, onChange = null }) {
    return (
        <MonacoEditor
            className="h-full w-full"
            onMount={(editor) => onMountForIntl(editor, editorRef)}
            defaultLanguage="markdown"
            defaultValue="# Escribe aquí tu Markdown"
            theme="palenight"
            beforeMount={(monaco: any) => beforeMountForIntl(monaco)}
            options={{
                fontSize: 14,
                fontLigatures: true,
                minimap: { enabled: false },
                wordWrap: 'on',
            }}
            value={value}
            onChange={(value) => onChange?.(value)}
        />
    );
}
