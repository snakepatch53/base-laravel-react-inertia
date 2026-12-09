import Button from '@/components/session/button';
import ButtonGroupSticky from '@/components/session/button-group-sticky';
import { FormContainer, Input, InputTags, InputTextarea } from '@/components/session/form';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import { cn } from '@/lib/utils';
import type { SearchLocationResultT, ServiceAreaT } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function ServiceAreas({ serviceAreas }: { serviceAreas: ServiceAreaT[] }) {
    const { addField, modeForm, setModeForm, handleSubmit, setDeleteMode, handleNew, setData, data } = useCrud<ServiceAreaT>('auth.service-areas');
    const onLocationPick = (result: SearchLocationResultT) => {
        const normalizedTitle = formatServiceAreaTitle(result);
        setData('title', normalizedTitle);
        setData('slug', slugify(normalizedTitle));
    };

    return (
        <AppLayout title="Service Areas" breadcrumbs={[{ title: 'Service Areas', href: route('auth.service-areas.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        isShow={!modeForm}
                        childrenHeader={<Button label="Create new" onClick={handleNew({})} />}
                        childrenTitles={
                            <>
                                <Th label="ID" />
                                <Th label="Title" />
                                <Th label="Actions" />
                            </>
                        }
                        data={serviceAreas}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} className="w-0" />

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
                                <SearchGoogleMapArea className="lg:col-span-2" onPick={onLocationPick} />
                                <Input
                                    {...addField('title', 'Title')}
                                    onChange={(v) => {
                                        setData('title', v);
                                        setData('slug', slugify(v));
                                    }}
                                />
                                <Input {...addField('slug', 'Slug')} />
                                {/* <InputTags {...addField('includes', 'Includes')} /> */}
                                <InputTextarea {...addField('description', 'Description')} />
                                <InputTags {...addField('features', 'Features')} />
                                <Preview title={data.title} className="lg:col-span-2" />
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

function Preview({ className = '', title }: { className?: string; title: string }) {
    const encodedTitle = encodeURIComponent(title);
    const slug = slugify(title);
    const mapSrc = `https://google.com/maps?q=${encodedTitle}&output=embed`;
    const imageSrc = `https://picsum.photos/seed/${slug}/1200/800`;

    return (
        <div className={cn('mt-2', className)}>
            <p className="mb-2 text-xs font-semibold tracking-[0.08em] text-slate-500 uppercase">Map Preview</p>
            <div className="flex h-70 w-full gap-5">
                <div className="flex-1 overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
                    {mapSrc ? (
                        <iframe
                            title="Service Area Map Preview"
                            src={mapSrc}
                            className="h-full w-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center bg-slate-50 text-sm text-slate-500 dark:bg-white/5 dark:text-slate-400">
                            Select a city or paste a map URL to preview it here.
                        </div>
                    )}
                </div>
                <img
                    src={imageSrc}
                    alt={title}
                    className="flex-1 overflow-hidden rounded-xl border border-black/10 object-cover dark:border-white/10"
                />
            </div>
        </div>
    );
}

function SearchGoogleMapArea({ className = '', onPick }: { className?: string; onPick: (result: SearchLocationResultT) => void }) {
    const { locationResults } = usePage<{ locationResults: SearchLocationResultT[] }>().props;
    const [value, setValue] = useState('');
    const [focused, setFocused] = useState(false);

    useEffect(() => {
        const query = value.trim();
        if (query.length < 3) return;

        const timer = setTimeout(() => {
            router.get(
                route('auth.service-areas.index'),
                { search: query },
                { preserveState: true, replace: true, preserveScroll: true, only: ['locationResults'] },
            );
        }, 350);

        return () => clearTimeout(timer);
    }, [value]);

    return (
        <div className={cn('relative', className)}>
            <Input
                label="Search"
                placeholder="Type city/state (min. 3 chars) and pick a result"
                value={value}
                onChange={setValue}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                error=""
            />
            {focused && value.trim().length >= 3 && (
                <div className="scroll-style absolute top-[calc(100%-20px)] z-10 flex max-h-60 w-full flex-col gap-1 overflow-y-auto rounded-lg border border-black/5 bg-white/20 p-2 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-black/20">
                    {locationResults?.length > 0 &&
                        locationResults.map((result) => {
                            const label = formatServiceAreaTitle(result);
                            return (
                                <button
                                    key={result.place_id}
                                    type="button"
                                    className="flex items-start rounded-lg border bg-white/80 px-2 py-1 text-left transition-colors duration-200 hover:bg-white/90 dark:border-white/10 dark:bg-black/50 dark:hover:bg-black"
                                    title={label}
                                    onMouseDown={() => {
                                        onPick(result);
                                        setValue('');
                                        setFocused(false);
                                    }}
                                >
                                    <span className="truncate text-sm">{label}</span>
                                </button>
                            );
                        })}
                    {locationResults?.length === 0 && <div className="text-center text-gray-500">No results found</div>}
                </div>
            )}
        </div>
    );
}

function slugify(value: string) {
    return (value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}

function formatServiceAreaTitle(result: SearchLocationResultT) {
    const addr = result.address || {};
    const city = addr.city || addr.town || addr.village || addr.county || result.name || '';
    const state = addr.state || '';
    return [city, state].filter(Boolean).join(', ') || result.display_name;
}
