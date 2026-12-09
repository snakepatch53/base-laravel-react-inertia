import { WidgetManual } from '@/components/common/widgets';
import AppLayout from '@/layouts/auth/app-layout';

export default function ManualPage() {
    return (
        <AppLayout title="User Manual" breadcrumbs={[{ title: 'User Manual', href: route('auth.manual') }]}>
            <div className="relative z-50 flex flex-col p-5">
                <WidgetManual />
            </div>
        </AppLayout>
    );
}
