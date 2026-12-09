import Button from '@/components/session/button';
import { FormContainer, Input, InputImage } from '@/components/session/form';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import { useImageViewer } from '@/hooks/common/use-image-viewer';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import type { PartnerT } from '@/types';

export default function Partners({ partners }: { partners: PartnerT[] }) {
    const { addField, modeForm, setModeForm, handleSubmit, setDeleteMode, data } = useCrud<PartnerT>('auth.partners');
    const { openImageViewer } = useImageViewer();

    return (
        <AppLayout title="Partners" breadcrumbs={[{ title: 'Partners', href: route('auth.partners.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        isShow={!modeForm}
                        childrenHeader={<Button label="Create new" onClick={setModeForm()} />}
                        childrenTitles={
                            <>
                                <Th label="ID" />
                                <Th label="Image" />
                                <Th label="Name" />
                                <Th label="Actions" />
                            </>
                        }
                        data={partners}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} className="w-0" />
                                <Td className="w-32">
                                    <img
                                        className="aspect-video w-full cursor-pointer rounded object-contain transition-transform duration-200 hover:scale-105"
                                        src={item.image_url}
                                        alt={'Image of partner ' + item.name}
                                        onClick={() =>
                                            openImageViewer(
                                                { id: item.id, name: item.name, alt: item.name, url: item.image_url },
                                                partners.map((i) => ({ id: i.id, name: i.name, alt: i.name, url: i.image_url })),
                                            )
                                        }
                                    />
                                </Td>
                                <Td label={item.name} />
                                <TdActions className="w-0">
                                    <Button label="Edit" onClick={setModeForm(item)} />
                                    <Button label="Delete" variant="destructive" onClick={setDeleteMode(item)} />
                                </TdActions>
                            </>
                        )}
                    />
                    <FormContainer isShow={modeForm} onSubmit={handleSubmit} className="mx-auto flex w-full flex-col">
                        <div className="flex w-full flex-col gap-5 sm:flex-row">
                            <div className="max-w-48 flex-1">
                                <InputImage {...addField('image', 'Image')} currentImageUrl={data.image_url} />
                            </div>
                            <div className="grid flex-1 gap-x-5 gap-y-1 lg:grid-cols-2">
                                <Input {...addField('name', 'Name')} className="lg:col-span-2" />
                            </div>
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
