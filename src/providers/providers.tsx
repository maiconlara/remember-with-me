import { ReactNode } from "react";

import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient, startCloudSync, startDailyReminders } from "@/lib";

import { AppReadyGate } from "./app-ready-gate";

interface IProvidersProps {
    children: ReactNode;
}

startCloudSync();
startDailyReminders();

export const Providers = ({ children }: IProvidersProps) => (
    <QueryClientProvider client={queryClient}>
        <AppReadyGate>{children}</AppReadyGate>
    </QueryClientProvider>
);
