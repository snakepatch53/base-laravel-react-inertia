import { LucideIcon } from '@/components/common/lucide-icon';
import Button from '@/components/session/button';
import { FormContainer, Input, InputSelect, InputTextarea } from '@/components/session/form';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import type { MilestoneT } from '@/types';
import * as LucideIcons from 'lucide-react';

export default function Milestones({ milestones }: { milestones: MilestoneT[] }) {
    const { data, addField, modeForm, setModeForm, handleSubmit, setDeleteMode, handleNew } = useCrud<MilestoneT>('auth.milestones');

    return (
        <AppLayout title="Milestones" breadcrumbs={[{ title: 'Milestones', href: route('auth.milestones.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        isShow={!modeForm}
                        childrenHeader={<Button label="Create new" onClick={handleNew({})} />}
                        childrenTitles={
                            <>
                                <Th label="ID" className="w-0" />
                                <Th label="Icon" />
                                <Th label="Title" />
                                <Th label="Year" />
                                <Th label="Actions" className="w-0" />
                            </>
                        }
                        data={milestones}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} />
                                <Td>
                                    <LucideIcon icon={item.icon} className="size-6" />
                                </Td>
                                <Td label={item.title} />
                                <Td label={item.date} />
                                <TdActions>
                                    <Button label="Edit" onClick={setModeForm(item)} />
                                    <Button label="Delete" variant="destructive" onClick={setDeleteMode(item)} />
                                </TdActions>
                            </>
                        )}
                    />
                    <FormContainer isShow={modeForm} onSubmit={handleSubmit} className="mx-auto flex w-full flex-col">
                        <div className="grid w-full gap-5 lg:grid-cols-2">
                            <Input {...addField('title', 'Title')} className="lg:col-span-2" />
                            <Input {...addField('date', 'Year')} type="number" />
                            <div className="flex gap-5">
                                <InputSelect {...addField('icon', 'Lucide Icon')} className="flex-1">
                                    <option value="">Select an Icon</option>
                                    {Object.entries(LucideIcons).map(([key]) => (
                                        <option key={key} value={key}>
                                            {key}
                                        </option>
                                    ))}
                                </InputSelect>
                                <LucideIcon icon={data.icon || LucideIcons.Home} className="my-auto" />
                            </div>
                            <InputTextarea {...addField('description', 'Description')} className="lg:col-span-2" />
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
