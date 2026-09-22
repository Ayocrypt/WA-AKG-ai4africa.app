import { prisma } from "@/lib/prisma";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    Plus,
    Wifi,
    WifiOff,
    Bot,
    Send,
    Settings,
    QrCode,
    ArrowRight,
    Zap,
} from "lucide-react";

import { auth } from "@/lib/auth";
import { getAccessibleSessions } from "@/lib/api-auth";
import { redirect } from "next/navigation";

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
    const session = await auth();
    if (!session?.user) {
        redirect("/login");
    }

    const sessions = await getAccessibleSessions(session.user.id!, session.user.role || "OWNER");

    const totalSessions = sessions.length;
    const connectedSessions = sessions.filter(s => s.status === 'CONNECTED').length;
    const disconnectedSessions = totalSessions - connectedSessions; // Anything not connected is disconnected
    const otherSessions = 0;

    // Fetch auto-reply count for accessible sessions
    let autoReplyCount = 0;
    try {
        const sessionIds = sessions.map(s => s.sessionId);
        if (sessionIds.length > 0) {
            autoReplyCount = await prisma.autoReply.count({
                where: { sessionId: { in: sessionIds } }
            });
        }
    } catch {
        // If auto-reply table doesn't exist yet, just show 0
    }

    const stats = [
        {
            title: "Total Sessions",
            value: totalSessions,
            icon: QrCode,
            description: "Registered sessions",
            color: "text-brand",
            bg: "bg-brand-muted",
        },
        {
            title: "Connected",
            value: connectedSessions,
            icon: Wifi,
            description: "Online & ready",
            color: "text-brand-light",
            bg: "bg-brand-muted",
        },
        {
            title: "Disconnected",
            value: disconnectedSessions,
            icon: WifiOff,
            description: "Needs reconnection",
            color: "text-red-500",
            bg: "bg-red-50",
        },
        {
            title: "Auto-Reply Rules",
            value: autoReplyCount,
            icon: Zap,
            description: "Active automations",
            color: "text-amber-600",
            bg: "bg-amber-50",
        },
    ];

    const quickActions = [
        { href: "/dashboard/sessions", label: "New Session", icon: Plus, description: "Connect a new device" },
        { href: "/dashboard/chat", label: "Send Message", icon: Send, description: "Open chat interface" },
        { href: "/dashboard/bot-settings", label: "Bot Settings", icon: Bot, description: "Configure chatbot" },
        { href: "/dashboard/webhooks", label: "Webhooks & API", icon: Settings, description: "Keys and callbacks" },
    ];

    return (
        <div className="space-y-6 sm:space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 min-w-0">
                <div className="min-w-0">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground truncate">Dashboard</h2>
                    <p className="text-sm text-muted-foreground mt-1">Overview of your WhatsApp gateway</p>
                </div>
                <Link href="/dashboard/sessions" className="shrink-0">
                    <Button size="sm" className="gap-2 w-full sm:w-auto bg-brand hover:bg-brand-hover text-brand-foreground">
                        <Plus className="h-4 w-4" /> Add Session
                    </Button>
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.title} className="brand-card hover-lift">
                            <CardContent className="brand-card-pad">
                                <div className="flex items-start justify-between gap-2 min-w-0">
                                    <div className="space-y-1 min-w-0 flex-1">
                                        <p className="text-[10px] sm:text-xs font-bold text-muted-foreground uppercase tracking-wider truncate">{stat.title}</p>
                                        <p className="text-2xl sm:text-3xl font-extrabold text-foreground">{stat.value}</p>
                                        <p className="text-[11px] sm:text-xs text-muted-foreground truncate">{stat.description}</p>
                                    </div>
                                    <div className={`${stat.bg} p-2 sm:p-2.5 rounded-xl shrink-0`}>
                                        <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${stat.color}`} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Quick Actions */}
            <div>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Quick Actions</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {quickActions.map((action) => {
                        const Icon = action.icon;
                        return (
                            <Link key={action.href} href={action.href} className="min-w-0">
                                <Card className="brand-card hover-lift group cursor-pointer h-full">
                                    <CardContent className="p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3 min-w-0">
                                        <div className="bg-brand-muted p-2 sm:p-2.5 rounded-xl group-hover:bg-brand transition-colors shrink-0">
                                            <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-brand group-hover:text-brand-foreground transition-colors" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-semibold text-foreground truncate">{action.label}</p>
                                            <p className="text-[11px] sm:text-xs text-muted-foreground truncate">{action.description}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Sessions List */}
            <div>
                <div className="flex items-center justify-between mb-3 gap-2">
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Sessions</h3>
                    <Link href="/dashboard/sessions" className="text-xs text-brand hover:text-brand-hover font-medium flex items-center gap-1 transition-colors shrink-0">
                        View all <ArrowRight size={14} />
                    </Link>
                </div>

                {sessions.length === 0 ? (
                    <Card className="border-dashed border-2 border-border shadow-none">
                        <CardContent className="py-12 text-center px-4">
                            <div className="bg-brand-muted h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-3">
                                <QrCode className="h-6 w-6 text-brand" />
                            </div>
                            <p className="text-sm font-medium text-foreground mb-1">No sessions yet</p>
                            <p className="text-xs text-muted-foreground mb-4">Connect your first WhatsApp device to get started</p>
                            <Link href="/dashboard/sessions">
                                <Button size="sm" variant="outline" className="gap-2 border-brand/30 text-brand">
                                    <Plus className="h-4 w-4" /> Create Session
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {sessions.map(s => {
                            const isConnected = s.status === 'CONNECTED';

                            return (
                                <Link key={s.id} href={`/dashboard/sessions/${s.sessionId}`} className="min-w-0">
                                    <Card className="brand-card hover-lift cursor-pointer h-full">
                                        <CardContent className="p-4">
                                            <div className="flex items-start justify-between gap-2 mb-2 min-w-0">
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-bold text-foreground truncate">{s.name}</p>
                                                    <p className="text-xs text-muted-foreground font-mono truncate mt-1">{s.sessionId}</p>
                                                </div>
                                                <div className={`flex items-center gap-1.5 text-[10px] sm:text-xs font-medium px-2 py-1 rounded-full shrink-0 max-w-[45%]
                                                    ${isConnected ? 'bg-brand-muted text-brand' : 'bg-red-50 text-red-600'}
                                                `}>
                                                    <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${isConnected ? 'bg-brand' : 'bg-red-400'}`} />
                                                    <span className="truncate">{s.status}</span>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
