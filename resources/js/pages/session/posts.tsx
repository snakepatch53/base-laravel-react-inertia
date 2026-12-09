import Button from '@/components/session/button';
import ButtonGroupSticky from '@/components/session/button-group-sticky';
import { FormContainer, Input, InputMarkdown, InputTagsSuggest } from '@/components/session/form';
import InputImagePicker from '@/components/session/form/input-image-picker';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import { openImageViewer } from '@/hooks/common/use-image-viewer';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import type { PostT } from '@/types';

export default function Posts({ posts }: { posts: PostT[] }) {
    const { addField, modeForm, setModeForm, handleSubmit, setDeleteMode, handleNew, setData } = useCrud<PostT>('auth.posts');
    const diffTags = new Set<string>();
    posts.forEach((post) => post.tags_list.forEach((tag) => diffTags.add(tag)));

    return (
        <AppLayout title="Posts" breadcrumbs={[{ title: 'Posts', href: route('auth.posts.index') }]}>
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
                        data={posts}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} className="w-0" />
                                <Td className="w-32">
                                    <div className="flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-md border">
                                        {item.image ? (
                                            <img
                                                className="size-full cursor-pointer object-cover transition-transform duration-200 hover:scale-105"
                                                src={item.image.url}
                                                alt={item.title}
                                                onClick={() => openImageViewer(item.image, posts.map((i) => i.image).filter(Boolean))}
                                            />
                                        ) : (
                                            <span className="text-xs text-red-500">No Image</span>
                                        )}
                                    </div>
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
                        <div className="flex w-full flex-col gap-5 sm:flex-row">
                            <div className="grid flex-1 gap-x-5 gap-y-1 lg:grid-cols-2">
                                <InputImagePicker {...addField('image_id', 'Image')} maxLength={1} className="lg:col-span-2" />
                                <Input
                                    {...addField('title', 'Title')}
                                    onChange={(v) => {
                                        setData('title', v);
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
                                <Input {...addField('author', 'Author')} />
                                <InputTagsSuggest {...addField('tags', 'Tags')} options={Array.from(diffTags)} />
                                <InputMarkdown {...addField('content', 'Content')} className="lg:col-span-2" />
                            </div>
                        </div>
                        <ButtonGroupSticky>
                            <Button label="Save" />
                            <Button label="Cancel" variant="destructive" onClick={setModeForm(false)} type="button" />
                        </ButtonGroupSticky>
                    </FormContainer>
                </div>
            </section>
        </AppLayout>
    );
}
