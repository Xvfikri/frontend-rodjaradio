const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
        },
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
}

// News API
export const newsAPI = {
    getAll: (params?: { page?: number; limit?: number; category?: string; search?: string }) => {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.category) queryParams.append('category', params.category);
        if (params?.search) queryParams.append('search', params.search);

        const query = queryParams.toString();
        return fetchAPI(`/news${query ? `?${query}` : ''}`);
    },

    getBySlug: (slug: string) => fetchAPI(`/news/slug/${slug}`),

    getById: (id: number) => fetchAPI(`/news/${id}`),
};

// Programs API
export const programsAPI = {
    getAll: () => fetchAPI('/programs'),

    getSchedule: () => fetchAPI('/programs/schedule'),

    getById: (id: number) => fetchAPI(`/programs/${id}`),
};

// Rate Cards API
export const rateCardsAPI = {
    getAll: () => fetchAPI('/rate-cards'),

    getById: (id: number) => fetchAPI(`/rate-cards/${id}`),
};

// Metadata API
export const metadataAPI = {
    getCurrent: () => fetchAPI('/metadata/current'),

    getHistory: (limit?: number) => {
        const query = limit ? `?limit=${limit}` : '';
        return fetchAPI(`/metadata/history${query}`);
    },
};

// Stream API
export const streamAPI = {
    getStatus: () => fetchAPI('/stream/status'),

    getUrl: () => fetchAPI('/stream/url'),
};
