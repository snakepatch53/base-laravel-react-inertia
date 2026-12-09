import { LucideIcon } from '@/components/common/lucide-icon';
import Button from '@/components/session/button';
import { FormContainer, Input, InputObjects, InputSelect, InputTags, InputTextarea } from '@/components/session/form';
import InputImagePicker from '@/components/session/form/input-image-picker';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import { openImageViewer } from '@/hooks/common/use-image-viewer';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import type { ServiceT } from '@/types';
import * as LucideIcons from 'lucide-react';
import { PenIcon, TrashIcon } from 'lucide-react';

export default function Services({ services, parent = null }: { allServices?: ServiceT[]; services?: ServiceT[]; parent?: ServiceT }) {
    const { data, addField, modeForm, setModeForm, handleSubmit, setDeleteMode, handleNew, setData } = useCrud<ServiceT>('auth.services');
    const ctaField = addField('cta', 'Call to Action');
    const ctaValue = typeof data.cta === 'object' && data.cta ? data.cta : { title: '', body: '' };

    return (
        <AppLayout
            title="Services"
            breadcrumbs={[
                { title: 'Home', href: route('auth.home') },
                { title: 'Services', href: route('auth.services.index') },
                ...(parent ? [{ title: parent.name, href: route('auth.services.show', parent.slug) }] : []),
            ]}
        >
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        isShow={!modeForm}
                        childrenHeader={<Button label="Create new" onClick={handleNew(parent ? { parent_service_id: parent.id } : {})} />}
                        childrenTitles={
                            <>
                                <Th label="ID" />
                                <Th label="Image " />
                                <Th label="Name" />
                                <Th label="Slug" />
                                <Th label="Actions" />
                            </>
                        }
                        data={services}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} className="w-0" />
                                <Td className="w-32">
                                    <img
                                        className="aspect-video w-full cursor-pointer rounded object-cover transition-transform duration-200 hover:scale-105"
                                        src={item.image.url}
                                        alt={'Image of service ' + item.name}
                                        onClick={() =>
                                            openImageViewer(
                                                item.image,
                                                services.map((i) => i.image),
                                            )
                                        }
                                    />
                                </Td>
                                <Td label={item.name} />
                                <Td label={item.slug} />
                                <TdActions className="w-0">
                                    {/* <ShowIf condition={item.parent_service_id === null}>
                                        <Button
                                            icon={LayoutGridIcon}
                                            as={Link}
                                            href={route('auth.services.show', item.slug)}
                                            tooltip="Sub Services"
                                        />
                                    </ShowIf> */}
                                    {/* <Button icon={SheetIcon} as={Link} href={route('auth.services.edit', item.id)} tooltip="Page" /> */}
                                    <Button variant="secondary" icon={PenIcon} onClick={setModeForm(item)} tooltip="Edit" />
                                    <Button variant="destructive" icon={TrashIcon} onClick={setDeleteMode(item)} tooltip="Delete" />
                                </TdActions>
                            </>
                        )}
                    />
                    <FormContainer isShow={modeForm} onSubmit={handleSubmit} className="mx-auto flex w-full flex-col">
                        <div className="grid flex-1 gap-x-5 gap-y-1 lg:grid-cols-2">
                            <Input
                                {...addField('name', 'Name')}
                                onChange={(v) => {
                                    setData('name', v);
                                    setData(
                                        'slug',
                                        v
                                            .toLowerCase()
                                            .replace(/\s+/g, '-')
                                            .normalize('NFD')
                                            .replace(/[\u0300-\u036f]/g, ''),
                                    );
                                }}
                            />
                            <Input {...addField('slug', 'Slug')} />
                            {/* <InputSelect {...addField('parent_service_id', 'Parent Service')}>
                                <option value="">-- No Parent --</option>
                                {allServices
                                    ?.filter((s) => s.parent_service_id !== data.id && s.id !== data.id && !s.parent_service_id)
                                    .map((service) => (
                                        <option key={service.id} value={service.id}>
                                            {service.name}
                                        </option>
                                    ))}
                            </InputSelect> */}
                            <div className="flex gap-5 lg:col-span-2">
                                <InputSelect {...addField('icon', 'Lucide Icon')} className="flex-1">
                                    <option value="">Select an Icon</option>
                                    {Object.entries(LucideIcons)
                                        .filter(([key]) => key.toLowerCase().includes('icon'))
                                        .map(([key]) => (
                                            <option key={key} value={key}>
                                                {key}
                                            </option>
                                        ))}
                                </InputSelect>
                                <LucideIcon className="my-auto size-4" icon={data.icon || 'Share2'} />
                            </div>
                            <Input {...addField('tagline', 'Tagline')} className="lg:col-span-1" />
                            <Input {...addField('projects', 'Projects')} type="number" />
                            <InputTags {...addField('features', 'Features')} />
                            <InputTags {...addField('process', 'Process')} />
                            <InputTextarea {...addField('description', 'Description')} className="lg:col-span-2" />
                            <InputObjects
                                {...addField('faqs', 'FAQs')}
                                columns={[
                                    { key: 'question', label: 'Question' },
                                    { key: 'answer', label: 'Answer' },
                                ]}
                                className="lg:col-span-2"
                            />
                            <InputObjects
                                {...addField('sub_services', 'Sub Services')}
                                columns={[
                                    { key: 'title', label: 'Title' },
                                    { key: 'desc', label: 'Description' },
                                ]}
                                className="lg:col-span-2"
                            />
                            <InputObjects
                                label="Call to Action"
                                value={ctaValue}
                                onChange={(value) => setData('cta', value as ServiceT['cta'])}
                                error={ctaField.error}
                                disabled={ctaField.disabled}
                                columns={[
                                    { key: 'title', label: 'Title' },
                                    { key: 'body', label: 'Description' },
                                ]}
                                className="lg:col-span-2"
                            />
                            <InputImagePicker {...addField('image_id', 'Cover Image')} maxLength={1} />
                            <InputImagePicker {...addField('image_ids', 'Gallery Images')} maxLength={20} />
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
