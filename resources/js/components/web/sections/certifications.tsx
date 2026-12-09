import { CircleCheckIcon } from 'lucide-react';
import Title from '../title';

export default function Certifications() {
    const certifications = [
        'Licensed General Contractor - State of New Jersey',
        'BBB A+ Accredited Business',
        'James Hardie Preferred Contractor',
        'OSHA Safety Certified',
        'Fully Insured - General Liability & Workers Compensation',
        'CertainTeed SELECT ShingleMaster Certified',
        'GAF Master Elite Roofing Contractor',
        'Lead-Safe Certified Firm - EPA',
    ];
    return (
        <section className="dark:bg-c1/5 bg-slate-50 px-5 py-20">
            <div className="container mx-auto">
                <Title text="Licenses & Certifications" size="lg" />
            </div>
            <div className="container mx-auto mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {certifications.map((certification, index) => (
                    <div
                        key={index}
                        className="dark:bg-c1/10 flex items-center gap-4 rounded-lg bg-white p-6 shadow-md transition-all hover:scale-[1.02]"
                    >
                        {/* Icono: min-w-6 evita que se aplaste si el texto es muy largo */}
                        <CircleCheckIcon className="text-c1 size-6 min-w-6" />

                        {/* Texto: Eliminamos text-center para que fluya natural al lado del icono */}
                        <p className="text-xl text-gray-700 dark:text-gray-200">{certification}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
