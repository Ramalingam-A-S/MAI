import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useDashboardData() {
    const { data, error, isLoading } = useSWR('/api/dashboard', fetcher, {
        refreshInterval: 10000, // Poll every 10 seconds
    });

    return {
        data,
        isLoading,
        isError: error,
    };
}
