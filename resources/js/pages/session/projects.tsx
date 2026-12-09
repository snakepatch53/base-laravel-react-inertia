import ImageCompare from '@/components/common/image-compare';
import Button from '@/components/session/button';
import { FormContainer, Input, InputTextarea } from '@/components/session/form';
import InputImagePicker from '@/components/session/form/input-image-picker';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import type { ProjectT } from '@/types';

export default function Projects({ projects }: { projects: ProjectT[] }) {
    const { addField, modeForm, setModeForm, handleSubmit, setDeleteMode, handleNew } = useCrud<ProjectT>('auth.projects');

    return (
        <AppLayout title="Projects" breadcrumbs={[{ title: 'Projects', href: route('auth.projects.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    {!modeForm && (
                        <>
                            <Button label="Create new" onClick={handleNew({})} />
                            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {projects.map((project) => (
                                    <div key={project.id} className="grid rounded-xl border p-4">
                                        <ImageCompare
                                            beforeImage={project.image_before.url}
                                            afterImage={project.image_after.url}
                                            className="aspect-square w-full"
                                        />
                                        <h3 className="mt-2 truncate text-center text-lg font-semibold">{project.name}</h3>
                                        <p className="text-muted-foreground line-clamp-3 text-sm hyphens-auto">{project.description}</p>
                                        <div className="mt-3 flex gap-3">
                                            <Button label="Edit" onClick={setModeForm(project)} className="flex-1" />
                                            <Button label="Delete" variant="destructive" onClick={setDeleteMode(project)} className="flex-1" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                    <FormContainer isShow={modeForm} onSubmit={handleSubmit} className="mx-auto flex w-full flex-col">
                        <div className="grid w-full gap-5 md:grid-cols-2">
                            <InputImagePicker {...addField('image_before_id', 'Image Before')} maxLength={1} />
                            <InputImagePicker {...addField('image_after_id', 'Image After')} maxLength={1} />
                            <Input {...addField('name', 'Name')} className="md:col-span-2" />
                            <InputTextarea {...addField('description', 'Description')} className="md:col-span-2" />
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
