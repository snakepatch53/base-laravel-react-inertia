import { ServiceT } from '@/types';
import { usePage } from '@inertiajs/react';
import { CheckCircle } from 'lucide-react';
import Button from '../button';
import Tittle from '../title';

export default function ServicesHero() {
    const { parentServices } = usePage<{ parentServices: ServiceT[] }>().props;

    return (
        <section className="relative flex min-h-[70vh] items-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2NhcGluZyUyMHNlcnZpY2VzfGVufDF8fHx8MTczNzA0MTYwMHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Landscaping and pressure washing services"
                    className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 dark:from-black/90 dark:via-black/80 dark:to-black/60"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 py-20">
                <div className="max-w-4xl">
                    <Tittle text="Our {Services}" className="text-1xl" invert />

                    <Tittle
                        description="We offer a wide range of professional pressure washing, landscaping, maintenance and repair services to transform your home and garden."
                        className="mb-8 max-w-2xl text-lg leading-relaxed md:text-xl"
                        invert
                    />

                    {/* Features List */}
                    <ul className="mb-8 space-y-3">
                        {parentServices.map((service) => (
                            <li key={service.id} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-400" />
                                <span className="text-gray-200">{service.name}</span>
                            </li>
                        ))}
                    </ul>

                    {/* CTA Buttons */}
                    <div className="flex flex-col gap-4 sm:flex-row">
                        <Button
                            size="lg"
                            as="a"
                            href="web.contact"
                            variant="primary"
                            label="Solicita tu Cotización"
                            className="group w-fit bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-xl transition-all hover:from-blue-700 hover:to-green-700 hover:shadow-2xl"
                        />
                        <Button
                            as="a"
                            href="services"
                            size="lg"
                            variant="outline"
                            label="Explorar Servicios"
                            className="border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 dark:bg-white/5 dark:hover:bg-white/10"
                        />
                    </div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="from-background absolute right-0 bottom-0 left-0 z-[1] h-32 bg-gradient-to-t to-transparent"></div>
        </section>
    );
}
