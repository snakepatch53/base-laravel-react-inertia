import Link from '@/components/common/link';
import { ServiceT } from '@/types';
import { usePage } from '@inertiajs/react';
import { ArrowRightIcon } from 'lucide-react';
import Button from '../button';
import SingleServiceView from '../single-service-view';
import Title from '../title';

export default function ServiceOffert() {
    const { parentServices } = usePage<{ parentServices: ServiceT[] }>().props;
    return (
        <section className="dark:bg-c1/5 px-5 py-16">
            <div className="container mx-auto">
                <Title text="" className="text-left" />
            </div>
            <div className="relative flex w-full flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <Title text="OTHER SERVICES {WE OFFER}" className="max-w-2xl text-left" />
                <Button
                    as={Link}
                    href={route('web.services')}
                    variant="solid"
                    label="SEE ALL TRADES"
                    icon={ArrowRightIcon}
                    className="hidden w-fit self-end uppercase md:inline-flex md:self-auto"
                />
            </div>
            <div className="grid w-full grid-cols-1 gap-8 p-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {parentServices.slice(0, 5).map((service, index) => (
                    <SingleServiceView key={index} service={service} index={index} />
                ))}
            </div>
        </section>
    );
}
