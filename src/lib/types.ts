export interface News {
    id: number;
    title: string;
    slug: string;
    content: string;
    excerpt?: string;
    imageUrl?: string;
    category: string;
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
}

export interface Program {
    id: number;
    name: string;
    description?: string;
    host: string;
    imageUrl?: string;
    dayOfWeek: string;
    startTime: string;
    endTime: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface RateCard {
    id: number;
    packageName: string;
    description?: string;
    duration: number;
    timeSlot: string;
    price: number;
    currency: string;
    features: string[];
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Metadata {
    artist: string;
    title: string;
    album?: string;
    listeners: number;
    bitrate: number;
    format: string;
    timestamp: string;
}

export interface StreamStatus {
    isOnline: boolean;
    listeners: number;
    bitrate?: number;
    serverStart?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

export interface PaginatedResponse<T> {
    news: T[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
