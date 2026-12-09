import Button from '@/components/session/button';
import { FormContainer, Input } from '@/components/session/form';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import type { EmailT } from '@/types';

export default function Emails({ emails }: { emails: EmailT[] }) {
    const { addField, modeForm, setModeForm, handleSubmit, setDeleteMode, handleNew } = useCrud<EmailT>('auth.emails');

    return (
        <AppLayout title="Socials" breadcrumbs={[{ title: 'Emails', href: route('auth.emails.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        isShow={!modeForm}
                        childrenHeader={<Button label="Create new" onClick={handleNew({})} />}
                        childrenTitles={
                            <>
                                <Th label="ID" />
                                <Th label="Name" />
                                <Th label="Email" />
                                <Th label="Actions" />
                            </>
                        }
                        data={emails}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} className="w-0" />
                                <Td>{item.name}</Td>
                                <Td>{item.email}</Td>
                                <TdActions className="w-0">
                                    <Button label="Edit" onClick={setModeForm(item)} />
                                    <Button label="Delete" variant="destructive" onClick={setDeleteMode(item)} />
                                </TdActions>
                            </>
                        )}
                    />
                    <FormContainer isShow={modeForm} onSubmit={handleSubmit} className="mx-auto flex w-full flex-col">
                        <div className="grid w-full gap-x-5 gap-y-3 md:grid-cols-2">
                            <Input {...addField('name', 'Name')} />
                            <Input {...addField('email', 'Email')} type="email" />
                        </div>
                        <div className="flex gap-5 md:col-span-2">
                            <Button label="Save" />
                            <Button label="Cancel" variant="destructive" onClick={setModeForm(false)} />
                        </div>
                    </FormContainer>
                </div>
            </section>
        </AppLayout>
    );
}
