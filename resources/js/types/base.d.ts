import {Link} from "@/types/home-page";

export interface ValidationErrors {
    [key: string]: string[];
}

export interface ApiError {
    message: string;
    errors?: ValidationErrors;
}

export interface Meta {
    total: number
    limit: number
    offset: number
    has_more: boolean
}

export type MetaData<T, links = false> = {
    current_page: number
    data: T[]
    first_page_url: string
    from: number
    last_page: number
    last_page_url: string
    next_page_url: string
    links: links extends true ? Link[] : (Link[] | undefined)
    path: string
    per_page: number
    prev_page_url: any
    to: number
    total: number
}

export type Link = {
    url?: string
    label: string
    page?: number
    active: boolean
}

export type DetailedProduct = {
    id: string;
    name: string;
    description: string;
    sku: string;
    price: number;
    stock: number;
    rating: number;
    reference: string;
    image: string;
    cover_image_1: string;
    cover_image_2: string;
    cover_image_3: string;
    cover_image_4: string;
    cover_image_5: string;
    ean: string;
}
