import Button from '@/components/session/button';
import { FormContainer, Input } from '@/components/session/form';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import type { ScheduleT } from '@/types';

export default function Schedules({ schedules }: { schedules: ScheduleT[] }) {
    const { addField, modeForm, setModeForm, handleSubmit, setDeleteMode } = useCrud<ScheduleT>('auth.schedules');

    return (
        <AppLayout title="Schedules" breadcrumbs={[{ title: 'Schedules', href: route('auth.schedules.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        isShow={!modeForm}
                        childrenHeader={<Button label="Create new" onClick={setModeForm()} />}
                        childrenTitles={
                            <>
                                <Th label="ID" />
                                <Th label="Days" />
                                <Th label="Hours" />
                                <Th label="Actions" />
                            </>
                        }
                        data={schedules}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} className="w-0" />
                                <Td label={item.days} />
                                <Td label={String(item.hours)} />
                                <TdActions className="w-0">
                                    <Button label="Edit" onClick={setModeForm(item)} />
                                    <Button label="Delete" variant="destructive" onClick={setDeleteMode(item)} />
                                </TdActions>
                            </>
                        )}
                    />
                    <FormContainer isShow={modeForm} onSubmit={handleSubmit} className="mx-auto flex w-full flex-col">
                        <div className="grid w-full gap-x-5 gap-y-3 md:grid-cols-2">
                            <Input {...addField('days', 'Days')} />
                            <Input {...addField('hours', 'Hours')} />
                        </div>
                        <div className="flex gap-5 md:col-span-2">
                            <Button label="Save" />
                            <Button label="Cancel" variant="destructive" onClick={setModeForm(false)} type="button" />
                        </div>
                    </FormContainer>
                </div>
            </section>
        </AppLayout>
    );
}
