import type { InfoSectionT } from '@/types';
import { BadgeInfo, Contact, Images, KeyRound, Shapes, type LucideIcon } from 'lucide-react';

export type InfoSectionMeta = {
    key: InfoSectionT;
    label: string;
    description: string;
    icon: LucideIcon;
    columns: 1 | 2 | 3;
};

export const INFO_SECTIONS: InfoSectionMeta[] = [
    {
        key: 'assets',
        label: 'Recursos de marca',
        description: 'Logo, favicon y archivos de identidad visual.',
        icon: Images,
        columns: 2,
    },
    {
        key: 'info',
        label: 'Información institucional',
        description: 'Datos base de la institución y contenido descriptivo.',
        icon: BadgeInfo,
        columns: 1,
    },
    {
        key: 'contact',
        label: 'Contacto',
        description: 'Datos que se muestran en el sitio público.',
        icon: Contact,
        columns: 2,
    },
    {
        key: 'integrations',
        label: 'Integraciones',
        description: 'Destinatarios y configuración de servicios externos.',
        icon: KeyRound,
        columns: 2,
    },
    {
        key: 'additional',
        label: 'Adicional',
        description: 'Campos auxiliares del sistema.',
        icon: Shapes,
        columns: 2,
    },
];

export const LEAD_FIELD_LABELS: Record<string, string> = {
    name: 'Nombre',
    email: 'Correo',
    phone: 'Teléfono',
    address: 'Dirección',
    subject: 'Motivo',
    service: 'Servicio',
    servicearea: 'Zona',
    message: 'Mensaje',
};
