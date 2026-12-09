import Button from '@/components/session/button';
import { FormContainer, Input, InputTextarea } from '@/components/session/form';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import { cn } from '@/lib/utils';
import type { ScriptT } from '@/types';
import { router } from '@inertiajs/react';

export default function Scripts({ scripts }: { scripts: ScriptT[] }) {
    const { addField, modeForm, setModeForm, handleSubmit, setDeleteMode, handleNew } = useCrud<ScriptT>('auth.scripts');

    return (
        <AppLayout title="Scripts" breadcrumbs={[{ title: 'Scripts: ', href: route('auth.scripts.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        isShow={!modeForm}
                        childrenHeader={<Button label="Create new" onClick={handleNew({})} />}
                        childrenTitles={
                            <>
                                <Th label="ID" />
                                <Th label="Name" />
                                <Th label="Location" />
                                <Th label="Actions" />
                            </>
                        }
                        data={scripts}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} className="w-0" />
                                <Td label={item.name} />
                                <Td label={item.location === 'body' ? 'Body' : 'Head'} className="w-0" />
                                <TdActions className="w-0">
                                    <button
                                        className={cn('rounded-full bg-black/5 p-1 pr-4 transition-all duration-300', {
                                            'pr-1 pl-4': item.is_active,
                                        })}
                                        onClick={() => router.put(route('auth.scripts.update', item.id), { ...item, is_active: !item.is_active })}
                                    >
                                        <span
                                            className={cn('bg-brand-accent block size-4 rounded-full transition-colors duration-300', {
                                                'bg-gray-400': !item.is_active,
                                            })}
                                        />
                                    </button>
                                    <Button label="Edit" onClick={setModeForm(item)} />
                                    <Button label="Delete" variant="destructive" onClick={setDeleteMode(item)} />
                                </TdActions>
                            </>
                        )}
                    />
                    <FormContainer isShow={modeForm} onSubmit={handleSubmit} className="mx-auto flex w-full flex-col">
                        <div className="grid w-full gap-5">
                            <Input {...addField('name', 'Name')} />
                            <Input {...addField('location', 'Location (head or body)')} />
                            <InputTextarea {...addField('content', 'Content')} />
                        </div>
                        <div className="col-span-2 flex gap-5">
                            <Button label="Save" />
                            <Button label="Cancel" variant="destructive" onClick={setModeForm(false)} type="button" />
                        </div>
                    </FormContainer>
                </div>
            </section>
        </AppLayout>
    );
}
