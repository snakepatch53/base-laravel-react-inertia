import { cn } from '@/lib/utils';
import { PlusIcon, XIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Layout } from './layout';

export function InputTagsSuggest({
    label,
    placeholder = '',
    value = '',
    error,
    disabled,
    onChange,
    splitter = '\n',
    options = [],
    className,
}: {
    label: string;
    placeholder?: string;
    value?: string;
    error?: string;
    disabled?: boolean;
    onChange: (value: string) => void;
    splitter?: string;
    options: string[];
    className?: string;
}) {
    const inputId = useId();
    const [inputValue, setInputValue] = useState<string>('');
    const handleAddTag = () => {
        if (inputValue.trim() === '') return;
        setList([...list, inputValue.trim()]);
        setInputValue('');
    };
    const handleDeleteTag = (index: number) => {
        const newList = [...list];
        newList.splice(index, 1);
        setList(newList);
    };
    const setList = (newList: string[]) => onChange(newList.join(splitter));
    const list =
        value
            ?.split(splitter)
            ?.map((tag) => tag.trim())
            ?.filter((tag) => tag !== '') || [];

    return (
        <Layout label={label} error={error || ''} className={cn('h-auto [&_.children]:items-center [&_.children]:gap-2', className)}>
            <div className="relative flex h-12">
                <input
                    type="text"
                    className={cn('flex flex-1 rounded-md border px-3', '[&::-webkit-calendar-picker-indicator]:hidden!')}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddTag();
                        }
                    }}
                    placeholder={placeholder}
                    disabled={disabled}
                    list={`${inputId}-suggestions`}
                />
                <datalist id={`${inputId}-suggestions`}>
                    {options.map((option, index) => (
                        <option key={index} value={option} />
                    ))}
                </datalist>
                <button
                    className="absolute top-1/2 right-3 z-1 flex size-8 -translate-y-1/2 items-center justify-center rounded-md border border-gray-200 dark:border-white/10"
                    onClick={handleAddTag}
                    type="button"
                >
                    <PlusIcon className="size-4" />
                </button>
            </div>
            <div className="mt-1 flex flex-wrap gap-1">
                {list.map((tag, index) => (
                    <button
                        key={index}
                        className="group/tag flex items-center gap-1 rounded-full border bg-gray-100 px-3 py-1.5 text-sm dark:bg-white/5"
                        onClick={() => handleDeleteTag(index)}
                        type="button"
                    >
                        {tag}
                        <span className="flex size-5 items-center justify-center opacity-70 transition-all duration-300 group-hover/tag:scale-125 group-hover/tag:text-red-400 group-hover/tag:opacity-100">
                            <XIcon className="size-4" />
                        </span>
                    </button>
                ))}
            </div>
        </Layout>
    );
}
