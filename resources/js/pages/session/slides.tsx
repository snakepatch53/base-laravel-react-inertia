import Button from '@/components/session/button';
import { FormContainer, Input, InputTextarea } from '@/components/session/form';
import InputImagePicker from '@/components/session/form/input-image-picker';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import { openImageViewer } from '@/hooks/common/use-image-viewer';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import type { SlideT } from '@/types';

export default function Slides({ slides }: { slides: SlideT[] }) {
    const { addField, modeForm, setModeForm, handleSubmit, setDeleteMode, handleNew } = useCrud<SlideT>('auth.slides');

    return (
        <AppLayout title="Slides" breadcrumbs={[{ title: 'Slides', href: route('auth.slides.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        isShow={!modeForm}
                        childrenHeader={<Button label="Create new" onClick={handleNew({})} />}
                        childrenTitles={
                            <>
                                <Th label="ID" />
                                <Th label="Image" />
                                <Th label="Title" />
                                <Th label="Actions" />
                            </>
                        }
                        data={slides}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} className="w-0" />
                                <Td className="w-32">
                                    <img
                                        className="aspect-video w-full cursor-pointer rounded object-cover transition-transform duration-200 hover:scale-105"
                                        src={item.image.url}
                                        alt={item.description}
                                        onClick={() =>
                                            openImageViewer(
                                                item.image,
                                                slides.map((s) => s.image),
                                            )
                                        }
                                    />
                                </Td>
                                <Td label={item.title} />
                                <TdActions className="w-0">
                                    <Button label="Edit" onClick={setModeForm(item)} />
                                    <Button label="Delete" variant="destructive" onClick={setDeleteMode(item)} />
                                </TdActions>
                            </>
                        )}
                    />
                    <FormContainer isShow={modeForm} onSubmit={handleSubmit} className="mx-auto flex w-full flex-col">
                        <div className="grid w-full gap-5 lg:grid-cols-2">
                            <InputImagePicker {...addField('image_id', 'Image')} maxLength={1} className="lg:col-span-2" />
                            <Input {...addField('title', 'Title')} className="lg:col-span-1" />
                            <Input {...addField('badge', 'Badge')} className="lg:col-span-1" />
                            <InputTextarea {...addField('description', 'Description')} className="lg:col-span-2" />
                            <Input {...addField('cta', 'Call to Action')} />
                            <Input {...addField('cta_link', 'Link')} />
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
