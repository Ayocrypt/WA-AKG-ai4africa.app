"use client";

import { MobileNav } from "@/components/dashboard/mobile-nav";
import { SessionSelector } from "@/components/dashboard/session-selector";
import { RealtimeClock } from "@/components/dashboard/realtime-clock";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { AI4AFRICA_AGENT_CTA_URL } from "@/lib/brand";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles } from "lucide-react";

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
                <Link
                    href={AI4AFRICA_AGENT_CTA_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-brand px-3 text-xs font-semibold text-white shadow-sm shadow-brand/20 transition-transform hover:bg-brand-hover active:scale-95 sm:px-4 sm:text-sm"
                >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Deploy AI agent</span>
                    <span className="sm:hidden">AI agent</span>
                    <span className="hidden rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide sm:inline">
                        Free
                    </span>
                </Link>
                <span className="hidden sm:inline-flex">
                    <RealtimeClock />
                </span>
                <SessionSelector />
                <ThemeToggle />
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
