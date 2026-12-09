import CtaContact from '@/components/web/sections/cta-contact';
import FaqsOnly from '@/components/web/sections/faqs-only';
import { DefaultLayout } from '@/layouts/web/default-layout';
import { statics } from '@/lib/utils';

export default function Faqs() {
    return (
        <DefaultLayout
            title="Frequently Asked Questions"
            breadcrumbs={{
                title: 'REAL ANSWERS, NO SALES TALK ',
                subTitle: `The questions we hear most often from Pittsburgh homeowners. Don't see yours? Call us directly.`,
                badge: 'FREQUENTLY ASKED ',
                bgImage: statics('serviceareas.webp'),
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'FAQS', href: route('web.faqs') },
                ],
            }}
        >
            <section className="px-5 py-20">
                <div className="container mx-auto transition-all duration-1000">
                    {/* FAQ Accordion usando los datos de la base de datos */}
                    <FaqsOnly numberOfFaqs={0} />
                </div>
            </section>
            <CtaContact />
            {/* <FaqsSection /> */}
        </DefaultLayout>
    );
}

// function FaqsSection({ className = '' }: { className?: string }) {
//     const { info, allServices } = usePage<{ info: InfoT; allServices: ServiceT[] }>().props;
//     const servicesWithFaqs = allServices.filter((s) => s?.faqs?.length > 0);

//     return (
//         <section className={cn('section relative py-12', className)}>
//             <div className="dark:bg-c3 sticky top-24 z-10 mt-10 bg-white">
//                 <div className="px-5 py-3">
//                     <div className="no-scrollbar container mx-auto flex overflow-x-auto">
//                         <div className="flex min-w-full shrink-0 justify-center gap-3">
//                             {servicesWithFaqs.map((service) => (
//                                 <Button
//                                     key={service.id}
//                                     label={service.name}
//                                     as="a"
//                                     href={`#faq-${service.slug ?? service.id}`}
//                                     size="md"
//                                     variant="outline"
//                                     className="[&_.label]:font-c2 hover:bg-c1/20 text-c2 shrink-0 border-2 px-3 py-2 dark:text-gray-300"
//                                 />
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//             <div className="mt-10 px-5">
//                 <div className="container mx-auto flex flex-col gap-10">
//                     <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
//                         <div className="space-y-8 lg:col-span-2">
//                             {servicesWithFaqs.map((service) => (
//                                 <div key={service.id} id={`faq-${service.slug ?? service.id}`} className="flex scroll-mt-24 flex-col gap-5">
//                                     <Title text={service.name} size="md" className="mb-0 text-left font-normal [&_.text]:m-0 [&_.text]:p-0" />
//                                     <div className="bg-c1 mb-4 h-1 w-full" />
//                                     {service?.faqs?.map((faq, index) => <SingleFaq key={index} faq={faq} num={index + 1} className="bg-c2/5" />)}
//                                 </div>
//                             ))}
//                         </div>
//                         <div className="lg:col-span-1">
//                             <div className="sticky top-44 space-y-8">
//                                 <div className="bg-c2/5 rounded-lg p-6 shadow-md">
//                                     <h3 className="font-c2 text-c2 mb-4 text-xl font-bold dark:text-gray-300">Quick Links</h3>
//                                     <ul className="space-y-2">
//                                         {allServices.map((service) => (
//                                             <li key={service.id}>
//                                                 <Link href={route('web.service', service.slug)} className="text-c1 hover:underline">
//                                                     {service.name}
//                                                 </Link>
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 </div>
//                                 <div className="bg-c1 rounded-lg p-6 text-white">
//                                     <h3 className="font-c2 mb-3 text-xl font-bold">Still Have Questions?</h3>
//                                     <p className="mb-4">Our team is ready to answer any questions you have about your home renovation project.</p>
//                                     <a
//                                         href={`tel:${info.phone}`}
//                                         className="text-c1 block w-full rounded-lg bg-white px-6 py-3 text-center font-semibold transition-colors hover:bg-gray-100"
//                                     >
//                                         Call: {info.phone}
//                                     </a>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }
