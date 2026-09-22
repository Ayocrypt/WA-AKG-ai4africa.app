"use client";

import { MobileNav } from "@/components/dashboard/mobile-nav";
import { SessionSelector } from "@/components/dashboard/session-selector";
import { RealtimeClock } from "@/components/dashboard/realtime-clock";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface NavbarProps {
    appName?: string;
}

export function Navbar({ appName }: NavbarProps) {
    const router = useRouter();

    return (
        <header className="bg-background/80 backdrop-blur-xl border-b border-border/60 h-16 flex items-center justify-between px-3 sm:px-6 sticky top-0 z-30 w-full">
            <div className="flex items-center gap-3 min-w-0">
                <MobileNav appName={appName} />
            </div>

            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <span className="hidden sm:inline-flex">
                    <RealtimeClock />
                </span>
                <SessionSelector />
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="rounded-full h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground"
                    onClick={() => router.refresh()}
                    title="Refresh"
                >
                    <RefreshCw className="h-4 w-4" />
                </Button>
                {/* Notifications hidden for cleaner AI4Africa UX
                <Popover>...</Popover>
                */}
            </div>
        </header>
    );
}
