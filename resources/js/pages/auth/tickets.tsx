import { WidgetChat } from '@/components/common/widgets';
import AppLayout from '@/layouts/auth/app-layout';

export default function Tickets() {
    return (
        <AppLayout title="Tickets" breadcrumbs={[{ title: 'Tickets', href: route('auth.tickets') }]}>
            <WidgetChat className="p-5" />
        </AppLayout>
    );
}
