import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from '@/components/ui/sidebar';
import {
    BoxIcon,
    CalendarIcon,
    CodeIcon,
    FileIcon,
    HourglassIcon,
    ImagesIcon,
    InfoIcon,
    LayoutGridIcon,
    MailPlusIcon,
    MailsIcon,
    MapPin,
    Share2Icon,
} from 'lucide-react';
import SidebarNavOption from './sidebar-nav-option';

export function NavMain() {
    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
                <SidebarNavOption title="Information" href={route('auth.home')} icon={InfoIcon} />
                <SidebarNavOption title="Scripts" href={route('auth.scripts.index')} icon={CodeIcon} />
                <SidebarNavOption title="Gallery" href={route('auth.images.index')} icon={ImagesIcon} />
                <SidebarNavOption title="Slides" href={route('auth.slides.index')} icon={ImagesIcon} />
                {/* <SidebarNavOption title="Partners" href={route('auth.partners.index')} icon={DicesIcon} /> */}
                <SidebarNavOption title="Schedules" href={route('auth.schedules.index')} icon={CalendarIcon} />
                <SidebarNavOption title="Socials" href={route('auth.socials.index')} icon={Share2Icon} />
                <SidebarNavOption title="Services" href={route('auth.services.index')} icon={LayoutGridIcon} />
                <SidebarNavOption title="Areas" href={route('auth.service-areas.index')} icon={MapPin} />
                <SidebarNavOption title="Projects" href={route('auth.projects.index')} icon={BoxIcon} />
                <SidebarNavOption title="Blog" href={route('auth.posts.index')} icon={FileIcon} />
                <SidebarNavOption title="Milestones" href={route('auth.milestones.index')} icon={HourglassIcon} />
            </SidebarMenu>
            <SidebarGroupLabel>Mails</SidebarGroupLabel>
            <SidebarMenu>
                <SidebarNavOption href={route('auth.emails.index')} title="Receivers" icon={MailPlusIcon} />
                <SidebarNavOption href={route('auth.mails.index')} title="Mailbox" icon={MailsIcon} />
            </SidebarMenu>
        </SidebarGroup>
    );
}
