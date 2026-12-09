import { cn } from '@/lib/utils';
import { PlusIcon, TrashIcon } from 'lucide-react';
import Button from '../button';
import { Input } from './input';
import { Layout } from './layout';

type ColumnT = { key: string; label: string; className?: string };
type ValueT = Record<string, string>;

type OnRowRenderT = ({
    rowData,
    rowIndex,
    handleChange,
    handleDelete,
    handleNew,
}: {
    rowData: Record<string, string>;
    rowIndex: number;
    handleChange: (key: string, value: string) => void;
    handleDelete: () => void;
    handleNew: () => void;
}) => React.ReactNode;
type InputObjectsProps = {
    label: string | number | symbol;
    placeholder?: string | number | symbol;
    value?: ValueT[] | ValueT;
    onChange: (value: ValueT[] | ValueT) => void;
    error?: string;
    disabled?: boolean;

    columns?: ColumnT[];
    showColumnsLabels?: boolean;
    onRowRender?: OnRowRenderT;
    onRowActionsRender?: OnRowRenderT;
    className?: string;
};

function reduceColumnsToRecord(columns: ColumnT[]) {
    return columns.reduce(
        (acc, col) => {
            acc[col.key] = '';
            return acc;
        },
        {} as Record<string, string>,
    );
}

export function InputObjects({
    label,
    // placeholder = '',
    value = [],
    onChange,
    error,
    disabled,

    columns = [
        { key: 'label', label: 'Label' },
        { key: 'value', label: 'Value' },
    ],
    showColumnsLabels = true,
    onRowRender,
    onRowActionsRender,
    className,
}: InputObjectsProps) {
    const singleValueMode = value !== undefined && !Array.isArray(value);
    const valueList = Array.isArray(value) ? value : value ? [value] : [];

    const emitValue = (newValueList: ValueT[]) => {
        onChange(singleValueMode ? newValueList[0] || reduceColumnsToRecord(columns) : newValueList);
    };

    const handleNew = () => {
        const newValueList = [...valueList, { ...reduceColumnsToRecord(columns) }];
        emitValue(newValueList);
    };

    const handleChange = (index: number, key: string, newValue: string) => {
        const newValueList = [...valueList];
        newValueList[index][key] = newValue;
        emitValue(newValueList);
    };

    const handleDelete = (index: number) => {
        const newValueList = valueList.filter((_, i) => i !== index);
        emitValue(newValueList);
    };

    return (
        <Layout
            as="div"
            label={label}
            error={error || ''}
            className={cn('h-auto [&_.children]:items-center', { 'pointer-events-none opacity-50': disabled }, className)}
        >
            <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                    {showColumnsLabels && (
                        <div className="flex w-full rounded-md border bg-gray-100 dark:bg-white/10">
                            {columns.map((col, index) => (
                                <div key={index} className="flex-1 p-4 text-xs font-bold uppercase">
                                    {col.label}
                                </div>
                            ))}
                        </div>
                    )}
                    {valueList.map((valueRow, valueIndex) =>
                        onRowRender ? (
                            onRowRender({
                                rowData: valueRow,
                                rowIndex: valueIndex,
                                handleChange: (key, newValue) => handleChange(valueIndex, key, newValue),
                                handleDelete: () => handleDelete(valueIndex),
                                handleNew,
                            })
                        ) : (
                            <InputObjectRow
                                key={valueIndex}
                                rowData={valueRow}
                                rowIndex={valueIndex}
                                handleChange={(key, newValue) => handleChange(valueIndex, key, newValue)}
                                handleDelete={() => handleDelete(valueIndex)}
                                handleNew={handleNew}
                                columns={columns}
                                onRowActionsRender={onRowActionsRender}
                                singleValueMode={singleValueMode}
                            />
                        ),
                    )}
                </div>
                {!singleValueMode && (
                    <Button
                        variant="outline"
                        type="button"
                        className="flex items-center justify-center rounded-md border border-gray-200 dark:border-white/10"
                        onClick={handleNew}
                        label="Agregar"
                        icon={PlusIcon}
                    />
                )}
            </div>
        </Layout>
    );
}

function InputObjectRow({
    rowData,
    rowIndex,
    handleChange,
    handleDelete,
    handleNew,
    columns,
    onRowActionsRender,
    singleValueMode = false,
}: {
    rowData: Record<string, string>;
    rowIndex: number;
    handleChange: (key: string, newValue: string) => void;
    handleDelete: () => void;
    handleNew: () => void;
    columns: InputObjectsProps['columns'];
    onRowActionsRender?: OnRowRenderT;
    singleValueMode?: boolean;
}) {
    return (
        <div className="flex gap-1">
            {columns.map((col, index) => (
                <Input
                    key={index}
                    label={col.label}
                    placeholder={col.label}
                    error=""
                    value={rowData[col.key] || ''}
                    onChange={(newValue) => handleChange(col.key, newValue)}
                    className={cn('h-11 flex-1 [&_.error]:hidden [&_.label]:hidden', col?.className || '')}
                />
            ))}
            {!singleValueMode && onRowActionsRender ? (
                onRowActionsRender({ rowData, rowIndex, handleChange, handleDelete, handleNew })
            ) : !singleValueMode ? (
                <Button variant="destructive" type="button" icon={TrashIcon} onClick={handleDelete} className="opacity-50" />
            ) : null}
        </div>
    );
}
