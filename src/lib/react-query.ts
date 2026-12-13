import { QueryClient } from "@tanstack/react-query";

export const QUERY_KEYS = {
    gameLevels: ["game-levels"],
    progress: ["progress"],
} as const;

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 0,
            staleTime: Infinity,
            gcTime: Infinity,
            refetchOnWindowFocus: false,
        },
    },
});
