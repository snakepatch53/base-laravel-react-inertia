// Ticket types

export type ApiTicketStateT = 'open' | 'closed' | 'in_progress' | 'resolved';

export type ApiTicketT = {
    id: number;
    code: string;
    title: string;
    state: ApiTicketStateT;
    created_at: string;
    created_at_formatted: string;
    updated_at: string;
    updated_at_formatted: string;
    api_user_id: number;
    user?: ApiUserT;
    responses?: ApiTicketResponseT[];
};

export type TicketResponseT = {
    tickets: ApiTicketT[];
    pusher_key: string;
    pusher_cluster: string;
    logo_url: string;
    favicon_url: string;
};

export type ApiTicketStatusT = {
    label: string;
    color: string;
    icon: LucideIcon;
};

export type ApiTicketWithStatusT = ApiTicketT & { statusConfig: ApiTicketStatusT };

export type ApiTicketResponseT = {
    id: number;
    response: string;
    file: string;
    file_url: string;
    created_at: string;
    updated_at: string;
    api_user_id: number;
    user?: ApiUserT;
    api_ticket_id: number;
    ticket?: ApiTicketT;
};
