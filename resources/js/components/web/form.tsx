import Button from '@/components/web/button';
import FormLegalFooter from '@/components/web/form-legal-footer';
import { cn } from '@/lib/utils';
import type { ServiceAreaT, ServiceT } from '@/types';
import { useForm, usePage } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { toast } from 'react-toastify';

type FormInputs = {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address: string;
    zip_code: string;
    service: string;
    servicearea: string;
    message: string;
    marketing_consent: boolean;
    non_marketing_consent: boolean;
};

type FormProps = {
    className?: string;
    classInput?: string;
    withLabels?: boolean;
};

export default function Form({ className = '', classInput = '', withLabels = false }: FormProps) {
    const { parentServices, serviceAreas } = usePage<{
        parentServices: ServiceT[];
        serviceAreas: ServiceAreaT[];
    }>().props;
    const { post, data, setData, errors, setError, processing, reset, transform } = useForm<FormInputs>({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: '',
        zip_code: '',
        service: '',
        servicearea: '',
        message: '',
        marketing_consent: false,
        non_marketing_consent: false,
    });
    const { executeRecaptcha } = useGoogleReCaptcha();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (processing) return;

        const payload = { ...data, name: `${data.first_name} ${data.last_name}`.trim() };
        if (executeRecaptcha) {
            const token = await executeRecaptcha('contact_form');
            transform(() => ({ ...payload, captcha_token: token }));
        } else {
            transform(() => payload);
        }

        post(route('send-mail'), {
            onSuccess: () => {
                reset();
                toast.success('Message sent successfully!');
            },
            onError: (error) => {
                const firstError = Object.values(error)[0];
                if (firstError) toast.error(firstError as string);
                else toast.error('Failed to send message. Please try again.');
            },
            preserveScroll: true,
        });
    };

    const registerField = (name: keyof FormInputs, label: string, placeholder = '', type = 'text', as = 'input', cols = 1, required = false) => {
        const fieldClassName = cn('relative', { 'sm:col-span-2': cols === 2 }, classInput);
        const error = errors?.[name] || '';
        const value = data?.[name] ?? '';
        const onChange = (e, value) => {
            setData(name, e?.target?.value ?? value);
            setError(name, '');
        };
        return {
            name,
            label: withLabels ? label : '',
            placeholder,
            type,
            as,
            error,
            value,
            onChange,
            processing,
            className: fieldClassName,
            required,
        };
    };

    return (
        <form onSubmit={handleSubmit} className={cn('grid gap-x-4 gap-y-1 text-black sm:grid-cols-2 dark:text-white', className)}>
            <Input {...registerField('first_name', 'First Name', 'Enter your first name', 'text', 'input', 1, true)} />
            <Input {...registerField('last_name', 'Last Name', 'Enter your last name', 'text', 'input', 1, true)} />
            <Input {...registerField('email', 'Email (optional)', 'your@email.com', 'email', 'input', 1)} />
            <Input {...registerField('phone', 'Phone (optional)', '+1 (555) 123-4567', 'tel', 'input', 1)} />
            <Input {...registerField('address', 'Address (optional)', '123 Main St, City, State', 'text', 'input', 2)} />
            <Input {...registerField('zip_code', 'ZIP Code (optional)', '15213', 'text', 'input', 2)} />
            <Input {...registerField('service', 'Service (optional)', 'Your service', 'text', 'select', 1)}>
                <option className="dark:bg-c3 dark:text-white" value="">
                    Select a service
                </option>
                {parentServices.map((service) => (
                    <option key={service.id} className="dark:bg-c3 dark:text-white" value={service.name}>
                        {service.name}
                    </option>
                ))}
            </Input>
            <Input {...registerField('servicearea', 'Service Area (optional)', 'Your service area', 'text', 'select', 1)}>
                <option className="dark:bg-c3 dark:text-white" value="">
                    Select a service area
                </option>
                {serviceAreas.map((serviceArea) => (
                    <option key={serviceArea.id} className="dark:bg-c3 dark:text-white" value={serviceArea.title}>
                        {serviceArea.title}
                    </option>
                ))}
            </Input>
            <Input
                {...registerField(
                    'message',
                    'Tell us what is going on (optional)',
                    'Storm damage, age of roof, leak location, photos to share, etc',
                    'text',
                    'textarea',
                    2,
                )}
            />
            {/* <FormA2pConsents
                marketingConsent={data.marketing_consent}
                nonMarketingConsent={data.non_marketing_consent}
                onMarketingChange={(checked) => setData('marketing_consent', checked)}
                onNonMarketingChange={(checked) => setData('non_marketing_consent', checked)}
                processing={processing}
            /> */}
            <Button
                label="SUBMIT REQUEST"
                variant="solid"
                icon={ArrowRight}
                className={cn('custom-col mx-auto mt-1 w-full sm:col-span-2', classInput)}
                disabled={processing}
            />
            <FormLegalFooter className="sm:col-span-2" />
        </form>
    );
}

function Input({
    icon: Icon = undefined,
    label = '',
    as = 'input',
    error = '',
    processing,
    className = '',
    classInput = '',
    children = undefined,
    required = false,
    ...props
}) {
    const Component = as as any;

    return (
        <label className={cn('text-gray-700 dark:text-gray-300', className, { 'opacity-50': processing })}>
            {label && (
                <div className="mb-1 flex gap-x-1 pl-1 text-sm font-medium">
                    {Icon && <Icon className="size-3.5" />}
                    {label}
                    {required ? '' : ''}:
                </div>
            )}
            <div className="relative">
                <Component
                    className={cn(
                        'input peer focus:ring-c1 dark:focus:ring-c1-accent border-c1/10 dark:border-c1/20 bg-c4 w-full rounded-xs border px-3 py-2 text-gray-900 focus:ring-2 focus:outline-none dark:bg-white/2 dark:text-white dark:placeholder-gray-400',
                        {
                            'field-sizing-content min-h-20 resize-none': as === 'textarea',
                            'cursor-pointer appearance-none bg-[url("/statics/chevron-down-light.webp")] bg-size-[9px]! bg-position-[calc(100%-10px)_center] bg-no-repeat text-gray-600 dark:bg-[url("/statics/chevron-down-dark.webp")] dark:text-gray-400':
                                as === 'select',
                        },
                        classInput,
                    )}
                    {...props}
                    disabled={processing}
                >
                    {as === 'select' ? children : undefined}
                </Component>
                {as !== 'select' && children}
            </div>
            <p className="mt-1 min-h-2.5 pl-0.5 text-sm leading-2 text-red-500 dark:text-red-400">{error}</p>
        </label>
    );
}
