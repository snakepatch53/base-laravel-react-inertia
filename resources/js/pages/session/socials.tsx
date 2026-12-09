import { FontAwesomeIcon } from '@/components/common/font-awesome-icon';
import Button from '@/components/session/button';
import { FormContainer, Input, InputSelect } from '@/components/session/form';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import { socialOptions } from '@/lib/constants';
import type { SocialT } from '@/types';
import { router } from '@inertiajs/react';
import { Reorder } from 'framer-motion';
import { GripVertical } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Socials({ socials: socialsDB }: { socials: SocialT[] }) {
    const [socials, setSocials] = useState<SocialT[]>(socialsDB);
    useEffect(() => setSocials(socialsDB), [socialsDB]);
    const { addField, modeForm, setModeForm, handleSubmit, setDeleteMode, handleNew, setData } = useCrud<SocialT>('auth.socials');

    return (
        <AppLayout title="Socials" breadcrumbs={[{ title: 'Socials', href: route('auth.socials.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        as={Reorder.Group}
                        tableProps={{ as: 'table', axis: 'y', values: socials, onReorder: setSocials, className: 'w-full' }}
                        isShow={!modeForm}
                        childrenHeader={<Button label="Create new" onClick={handleNew({})} />}
                        childrenTitles={
                            <>
                                <Th label="" className="w-0" />
                                <Th label="Icon" />
                                <Th label="Name" />
                                <Th label="Link" />
                                <Th label="Actions" className="w-0" />
                            </>
                        }
                        data={socials}
                        withTr={false}
                        onRow={(item) => (
                            <Reorder.Item
                                key={String(item.id)}
                                as="tr"
                                value={item}
                                onDragEnd={() => {
                                    if (!socials.some((social, index) => social.id !== socialsDB[index].id)) return;
                                    router.post(route('auth.socials.index') + '?_method=get', { orderedIds: socials.map((s) => s.id) });
                                }}
                            >
                                <Td className="cursor-grab opacity-50 transition-opacity duration-300 hover:opacity-100">
                                    <GripVertical className="size-4" />
                                </Td>
                                <Td>
                                    <FontAwesomeIcon icon={item?.icon} className="text-[1rem]" />
                                </Td>
                                <Td label={item.name} />
                                <Td>
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                        {item.link}
                                    </a>
                                </Td>
                                <TdActions>
                                    <Button label="Edit" onClick={setModeForm(item)} />
                                    <Button label="Delete" variant="destructive" onClick={setDeleteMode(item)} />
                                </TdActions>
                            </Reorder.Item>
                        )}
                    />
                    <FormContainer isShow={modeForm} onSubmit={handleSubmit} className="mx-auto flex w-full flex-col">
                        <div className="grid w-full gap-x-5 gap-y-3 md:grid-cols-2">
                            <InputSelect
                                {...addField('icon', 'Icon')}
                                onChange={(v) => {
                                    setData('icon', v);
                                    const selectedOption = socialOptions.find((option) => option.icon === v);
                                    if (selectedOption) setData('name', selectedOption.name);
                                    else setData('name', '');
                                }}
                                className="md:col-span-2"
                            >
                                {[{ name: 'Select an Icon', icon: '' }, ...socialOptions].map((option) => (
                                    <option key={option.name} value={option.icon}>
                                        {option.name}
                                    </option>
                                ))}
                            </InputSelect>
                            <Input {...addField('name', 'Name')} />
                            <Input {...addField('link', 'Link')} type="url" />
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
