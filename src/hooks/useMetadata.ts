import { useEffect, useState } from 'react';
import { Metadata } from '@/lib/types';
import { metadataAPI } from '@/lib/api';

export function useMetadata(pollingInterval: number = 10000) {
    const [metadata, setMetadata] = useState<Metadata | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const fetchMetadata = async () => {
            try {
                const response: any = await metadataAPI.getCurrent();
                if (isMounted && response.success) {
                    setMetadata(response.data);
                    setError(null);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err instanceof Error ? err.message : 'Failed to fetch metadata');
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        // Initial fetch
        fetchMetadata();

        // Set up polling
        const interval = setInterval(fetchMetadata, pollingInterval);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, [pollingInterval]);

    return { metadata, isLoading, error };
}
