export type InfosT = {
    id: number;
    label: string;
    type: string;
    field: string;
    value: string | File;
    formatted: string;
};

export type InfoT = {
    logo: string;
    favicon: string;
    name: string;
    founder: string;
    founded: string;
    phone: string;
    email: string;
    license: string;
    address: string;
    map_iframe_src: string;
    google_place_id: string;
    google_place_api_key?: string;
    google_captcha_api_sitekey: string;
    google_captcha_secret_key?: string;
    lbsupp_api_url?: string;
    lbsupp_api_key?: string;
};

export type ImageT = {
    id: number;
    name: string;
    alt: string;
    url: string;
    date?: string;
};

export type SlideT = {
    id: number;
    badge: string;
    title: string;
    description: string;
    cta: string;
    cta_link: string;
    image_id: number;
    image?: ImageT;
};

export type SocialT = {
    id: number;
    name: string;
    icon: string;
    link: string;
};

export type MailT = {
    id: number;
    name: string;
    first_name?: string;
    last_name?: string;
    email: string;
    phone: string;
    address: string;
    zip_code?: string;
    service: string;
    servicearea: string;
    message: string;
    marketing_consent?: boolean;
    non_marketing_consent?: boolean;

    created_at: string;
    updated_at: string;
};

export type EmailT = {
    id: number;
    name: string;
    email: string;
};

export type MilestoneT = {
    id: number;
    icon: string;
    title: string;
    date: string;
    description: string;
};

export type VideoT = {
    id: number;
    name: string;
    title: string;
    label: string;
    url: string;
    video_id: string;
};

export type VideoPluckT = {
    about_hero: VideoT;
    events_hero: VideoT;
    testimonials_hero: VideoT;
    testimonials_success_story: VideoT;
};

export type EventT = {
    id: number;
    image: string;
    image_url: string;
    title: string;
    description: string;
    date: string;
    is_past: boolean;
    actual_date: string;
    place: string;
    assists: number;
    inscription_url: string;
    page: string;
};

export type CommunityHourT = {
    id: number;
    title: string;
    description: string;
    date: string;
    video_url: string;
    video_id: string;
    is_past: boolean;
    actual_date: string;
    inscriptions: CommunityHourInscriptionT[];
};

export type CustomerT = {
    id: number;
    name: string;
    email: string;
    phone: string;
    inscriptions?: CommunityHourInscriptionT[];
    created_at: string;
    updated_at: string;
};

export type CommunityHourInscriptionT = {
    id: number;
    community_hour_id: number;
    community_hour?: CommunityHourT;
    customer_id: number;
    customer?: CustomerT;
    created_at: string;
    updated_at: string;
};

export type TestimonialT = {
    id: number;
    name: string;
    video_url: string;
    video_id: string;
    thumbnail: string;
    thumbnail_url: string;
    nationality_id: number;
    nationality?: NationalityT;
};

export type NationalityT = {
    id: number;
    name: string;
    image: string;
    image_url: string;
    testimonials?: TestimonialT[];
};

export type ServiceT = {
    id: number;
    name: string;
    slug: string;
    icon: string;
    tagline: string;
    projects: number;
    description: string;
    features: string;
    features_list: string[];
    process: string;
    process_list: string[];
    page: string;
    faqs?: SewrviceFaqT[];
    sub_services?: {
        title: string;
        desc: string;
    }[];
    cta?: {
        title: string;
        body: string;
    };

    parent_service_id?: number;
    parent_service?: ServiceT;
    // sub_services?: ServiceT[];
    image_id: number;
    image?: ImageT;
    image_ids: number[];
    images: ImageT[];
};

export type PartnerT = {
    id: number;
    image: string;
    image_url: string;
    name: string;
};

export type ScheduleT = {
    id: number;
    days: string;
    hours: string;
};

export type MilestoneT = {
    id: number;
    icon: string;
    title: string;
    year: string;
    description: string;
};

export type ScriptT = {
    id: number;
    name: string;
    content: string;
    location: 'head' | 'body';
    is_active: boolean;
    branch_id: number;
    branch?: BranchT;
};

export type GhlT = {
    form_enabled: boolean;
    chat_enabled: boolean;
    reviews_enabled: boolean;
    form_embed_url: string;
    form_embed_script: string;
    form_id: string;
    form_height: number;
    reviews_widget_url: string;
    reviews_script_url: string;
};

export type ServiceAreaT = {
    id: number;
    title: string;
    slug: string;
    description: string;
    features: string;
    features_list: string[];
    images: {
        thumbnail: string;
        full: string;
    };
    google: {
        maps_url: string;
        iframe_src: string;
    };
};

export type ServiceFaqT = {
    id: number;
    question: string;
    answer: string;
    service_id: number;
    service?: ServiceT;
};

export type PostT = {
    id: number;
    title: string;
    slug: string;
    author: string;
    content: string | null;
    description: string | null;
    tags: string | null;
    tags_list: string[];
    image_id: number;
    image?: ImageT | null;
    date_str: string;
    created_at: string;
    updated_at: string;
};

export type UserT = {
    id: number;
    name: string;
    email: string;
    type: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    password?: string;
    password_confirmation?: string;
};

export type ProjectT = {
    id: number;
    name: string;
    description: string;
    image_before_id: number;
    image_before: ImageT;
    image_after_id: number;
    image_after: ImageT;
};

export type ClaimTypeT = {
    id: number;
    name: string;
    slug: string;
    badge: string;
    icon: string;
    short: string;
    description: string;
    features: string;
    featuresList: string[];
    page: string;
};

// Chat
export type HistoryChatRoleT = 'user' | 'assistant';

export type GuestT = {
    session_id: string;
    historyChats: HistoryChat[];
    isAvailable: boolean;
};

export type HistoryChatT = {
    id: number;
    session_id: string;
    role: HistoryChatRoleT;
    content: string;
    created_at: string;
    updated_at: string;
};
