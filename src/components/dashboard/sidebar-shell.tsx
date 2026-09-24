"use client";

import Image from "next/image";
import { SidebarNav } from "./sidebar-nav";
import { useSidebar } from "./sidebar-context";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

interface SidebarShellProps {
    appName: string;
    userName?: string | null;
    userEmail?: string | null;
    version: string;
}

export function SidebarShell({ appName, userName, userEmail, version }: SidebarShellProps) {
    const { isCollapsed } = useSidebar();

    return (
        <aside
            className={`
                bg-sidebar border-r border-sidebar-border
                hidden md:flex flex-col h-full sticky left-0 top-0 z-20
                transition-all duration-300 ease-in-out
                ${isCollapsed ? "w-[72px]" : "w-[248px]"}
            `}
        >
            <div className={`border-b border-sidebar-border transition-all duration-300 ${isCollapsed ? "px-3 py-4" : "px-4 py-5"}`}>
                {isCollapsed ? (
                    <div className="flex justify-center">
                        <Image
                            src="/logo-circle.png"
                            alt="AI4Africa"
                            width={36}
                            height={36}
                            className="h-9 w-9 rounded-full object-contain"
                            priority
                        />
                    </div>
                ) : (
                    <div className="flex items-center gap-2.5 min-w-0">
                        <Image
                            src="/logo-circle.png"
                            alt="AI4Africa"
                            width={36}
                            height={36}
                            className="h-9 w-9 shrink-0 rounded-full object-contain"
                            priority
                        />
                        <div className="min-w-0">
                            <h1 className="text-base font-bold tracking-tight text-brand truncate">
                                {appName}
                            </h1>
                            <p className="text-[10px] text-muted-foreground font-medium truncate">
                                WhatsApp inbox
                            </p>
                        </div>
                    </div>
                )}
            </div>

            <SidebarNav />

            <div
                suppressHydrationWarning={true}
                className={`border-t border-sidebar-border mt-auto transition-all duration-300 ${isCollapsed ? "p-2" : "p-3"}`}
            >
                {isCollapsed ? (
                    <div suppressHydrationWarning={true} className="flex flex-col items-center gap-2">
                        <div suppressHydrationWarning={true} className="h-8 w-8 rounded-lg bg-brand-muted flex items-center justify-center text-xs font-bold text-brand">
                            {userName?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <ThemeToggle />
                        <button
                            onClick={() => signOut({ callbackUrl: "/auth/login" })}
                            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                            title="Sign out"
                        >
                            <LogOut size={16} />
                        </button>
                    </div>
                ) : (
                    <>
                        <div suppressHydrationWarning={true} className="flex items-center gap-2.5 mb-2.5 min-w-0">
                            <div
                                suppressHydrationWarning={true}
                                className="h-8 w-8 shrink-0 rounded-lg bg-brand-muted flex items-center justify-center text-xs font-bold text-brand"
                            >
                                {userName?.charAt(0)?.toUpperCase() || "U"}
                            </div>
                            <div suppressHydrationWarning={true} className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-foreground truncate">{userName || "User"}</p>
                                <p className="text-[10px] text-muted-foreground truncate">{userEmail}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className="flex-1 flex items-center justify-center gap-2 text-xs h-8 rounded-lg border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors"
                                onClick={() => signOut({ callbackUrl: "/auth/login" })}
                            >
                                <LogOut size={14} /> Sign Out
                            </Button>
                            <ThemeToggle />
                        </div>
                        <p className="text-[9px] text-muted-foreground/50 text-center mt-2 font-mono">v{version}</p>
                    </>
                )}
            </div>
        </aside>
    );
}
