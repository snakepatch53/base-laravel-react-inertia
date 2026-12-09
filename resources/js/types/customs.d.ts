import { Link as LinkInertia } from '@inertiajs/react';
import type { route as routeFn, RouteParams } from 'ziggy-js';

export type AtLeastOne<T, K extends keyof T = keyof T> = K extends keyof T ? Required<Pick<T, K>> & Partial<Omit<T, K>> : never;

export type LinkRoutePropsT =
    | {
          [K in Parameters<typeof routeFn>[0]]: {
              route: K;
              params?: RouteParams<K>;
              absolute?: Parameters<typeof routeFn>[2];
              href?: never;
          };
      }[Parameters<typeof routeFn>[0]]
    | {
          href: string;
          route?: never;
          params?: never;
          absolute?: never;
      };

export type LinkPropsT = LinkRoutePropsT & {
    onActive?: (isActive: boolean) => void;
} & React.ComponentPropsWithoutRef<typeof LinkInertia> & {
        children: React.ReactNode;
    };

// File area value type
export type FileAreaValueT = {
    id: string | number;
    name: string;
    type: string;
    previewUrl: string;
    file?: File;
};

// Web Header
type NavItemT = { id: number | string; icon?: React.ReactNode | string; label: string; href: string; subList?: NavItemT[] };

//

export type BreadcrumbItemT = {
    title: string;
    href: string;
};

export type BreadcrumbsPropsT = {
    items: BreadcrumbItemT[];
    badge?: string;
    title?: string;
    subTitle?: string;
    bgImage?: string;
    className?: string;
};

export type PaginationT<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
    next_page_url: string | null;
    prev_page_url: string | null;
    total: number;
    per_page: number;
};

export type SearchLocationResultT = {
    place_id: number;
    licence: string;
    osm_type: string;
    osm_id: number;
    lat: string;
    lon: string;
    class: string;
    type: string;
    place_rank: number;
    importance: number;
    addresstype: string;
    name: string;
    display_name: string;
    address: {
        house_number?: string;
        road?: string;
        city?: string;
        town?: string;
        village?: string;
        county?: string;
        state?: string;
        'ISO3166-2-lvl4'?: string;
        region?: string;
        postcode?: string;
        country?: string;
        country_code?: string;
    };
    boundingbox: [string, string, string, string];
    geojson?: {
        type: string;
        coordinates: any;
    };
};

export type ReviewT = {
    name: string;
    relativePublishTimeDescription: string;
    rating: 1 | 2 | 3 | 4 | 5;
    text: {
        text: string;
        languageCode: string;
    };
    originalText: {
        text: string;
        languageCode: string;
    };
    authorAttribution: {
        displayName: string;
        uri: string;
        photoUri: string;
    };
    publishTime: string;
    flagContentUri: string;
    googleMapsUri: string;
};
