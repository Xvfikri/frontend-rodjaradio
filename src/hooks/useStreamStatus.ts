import { useEffect, useState } from 'react';
import { StreamStatus } from '@/lib/types';
import { streamAPI } from '@/lib/api';

export function useStreamStatus(pollingInterval: number = 30000) {
    const [status, setStatus] = useState<StreamStatus | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const fetchStatus = async () => {
            try {
                const response: any = await streamAPI.getStatus();
                if (isMounted && response.success) {
                    setStatus(response.data);
                }
            } catch (err) {
                console.error('Failed to fetch stream status:', err);
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchStatus();
        const interval = setInterval(fetchStatus, pollingInterval);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, [pollingInterval]);

    return { status, isLoading };
}
