import Link from '@/components/common/link';
import Button from '@/components/guest/button';
import { openImageViewer } from '@/hooks/common/use-image-viewer';
import { cn } from '@/lib/utils';
import { ImageT } from '@/types';
import { Search } from 'lucide-react';
import SingleGalleryImage from './single-gallery-image';

type ItemT = {
    id: number;
    name: string;
    images?: ImageT[];
};
export default function Sidenav({
    onSearch,
    items,
    item,
    ButtonWrapper,
    className = '',
}: {
    onSearch: (value: string) => void;
    items: ItemT[];
    item?: ItemT;
    ButtonWrapper: ({ service, children }: { service: ItemT; children: React.ReactNode }) => React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('', className)}>
            <div className="relative w-full overflow-hidden backdrop-blur-sm">
                <div className="relative z-1">
                    <div className="group/search focus-within:border-c1 focus-within:ring-c1/20 dark:focus-within:border-c1 dark:focus-within:ring-c1/20 mb-4 flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-2 transition-all duration-300 focus-within:ring-3 dark:border-white/10 dark:bg-white/5">
                        <span className="flex size-8 items-center justify-center rounded-full">
                            <Search className="size-4.5" />
                        </span>
                        <input
                            type="text"
                            placeholder="Search..."
                            onChange={(e) => onSearch(e.target.value)}
                            className="flex-1 bg-transparent pr-2 text-sm text-gray-900 outline-none placeholder:text-gray-400 dark:text-white dark:placeholder:text-gray-400"
                        />
                    </div>
                    <div className="scroll-style grid gap-1.5 overflow-y-auto lg:max-h-[calc(100dvh-32rem)]">
                        {items.map((s) => (
                            <div key={s.id} className="grid gap-1">
                                <div className="flex items-center gap-1">
                                    <div className="flex-1">
                                        <ButtonWrapper service={s}>
                                            <Button
                                                as="div"
                                                size="md"
                                                variant={s.id === item.id ? 'primary' : 'outline'}
                                                label={s.name}
                                                className="h-10 w-full justify-start border px-3.5 text-left text-sm"
                                            />
                                        </ButtonWrapper>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* <Button variant="solid" as={Link} label="See all" href={route('web.services')} className="mt-5 mb-6 h-10 w-full" /> */}
                    {item?.images && item.images.length > 0 && (
                        <>
                            <span className="mb-3 block text-lg font-black text-gray-900 dark:text-white">Gallery</span>
                            <div className="xs:grid-cols-4 grid grid-cols-2 gap-2">
                                {item?.images
                                    ?.slice(0, 4)
                                    ?.map((image) => (
                                        <SingleGalleryImage
                                            key={image.id}
                                            image={image}
                                            className="rounded-md"
                                            onClick={() => openImageViewer(image, item?.images)}
                                        />
                                    ))}
                            </div>

                            <Button variant="solid" as={Link} href={route('web.gallery')} label="View Gallery" className="mt-5 h-10 w-full" />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
