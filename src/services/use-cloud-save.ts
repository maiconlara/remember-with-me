import { useMutation, useQuery } from "@tanstack/react-query";

import {
    QUERY_KEYS,
    deleteCloudAccount,
    getCloudSyncStatus,
    signInToCloud,
    signOutOfCloud,
    waitForCloudAccount,
} from "@/lib";

/**
 * Google account the progress is saved to, or `null` when signed out. Kept
 * up to date by the account listener of the cloud sync.
 */
export const useGetCloudAccount = () => useQuery({ queryKey: QUERY_KEYS.cloudAccount, queryFn: waitForCloudAccount });

export const useGetCloudSyncStatus = () =>
    useQuery({ queryKey: QUERY_KEYS.cloudSyncStatus, queryFn: getCloudSyncStatus });

export const useSignInToCloud = () => useMutation({ mutationFn: signInToCloud });

export const useSignOutOfCloud = () => useMutation({ mutationFn: signOutOfCloud });

export const useDeleteCloudAccount = () => useMutation({ mutationFn: deleteCloudAccount });
