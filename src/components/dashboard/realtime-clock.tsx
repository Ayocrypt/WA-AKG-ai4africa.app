"use client";

import { useEffect, useState } from "react";
import moment from "moment-timezone";
import { Clock } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const TZ_STORAGE_KEY = "wa-akg-timezone";

const TIMEZONES = [
    { id: "Africa/Lagos", label: "Lagos (WAT)" },
    { id: "Africa/Nairobi", label: "Nairobi (EAT)" },
    { id: "Africa/Johannesburg", label: "Johannesburg" },
    { id: "Africa/Cairo", label: "Cairo" },
    { id: "Africa/Accra", label: "Accra (GMT)" },
    { id: "Africa/Casablanca", label: "Casablanca" },
    { id: "UTC", label: "UTC" },
    { id: "Europe/London", label: "London" },
    { id: "America/New_York", label: "New York" },
    { id: "Asia/Dubai", label: "Dubai" },
    { id: "Asia/Jakarta", label: "Jakarta" },
];

const DEFAULT_TZ = "Africa/Lagos";

export function RealtimeClock() {
    const [time, setTime] = useState("");
    const [timezone, setTimezone] = useState(DEFAULT_TZ);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const saved = localStorage.getItem(TZ_STORAGE_KEY);
        if (saved && moment.tz.zone(saved)) {
            setTimezone(saved);
            return;
        }
        fetch("/api/settings/system")
            .then((r) => r.json())
            .then((data) => {
                const tz = data?.data?.timezone as string | undefined;
                if (!tz || localStorage.getItem(TZ_STORAGE_KEY)) return;
                if (tz === "Asia/Jakarta" || !moment.tz.zone(tz)) {
                    setTimezone(DEFAULT_TZ);
                    localStorage.setItem(TZ_STORAGE_KEY, DEFAULT_TZ);
                } else {
                    setTimezone(tz);
                }
            })
            .catch(() => {});
    }, []);

    useEffect(() => {
        if (!mounted) return;
        const updateTime = () => {
            setTime(moment().tz(timezone).format("HH:mm:ss"));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, [timezone, mounted]);

    const onTzChange = (tz: string) => {
        setTimezone(tz);
        localStorage.setItem(TZ_STORAGE_KEY, tz);
    };

    if (!mounted) return null;

    return (
        <div className="flex items-center gap-1.5 rounded-lg border border-border bg-muted/60 px-2 py-1">
            <Clock className="h-4 w-4 text-brand shrink-0" />
            <span className="text-sm font-medium tabular-nums text-foreground shrink-0 min-w-[4.5rem]">
                {time}
            </span>
            <Select value={timezone} onValueChange={onTzChange}>
                <SelectTrigger className="h-7 w-[7.5rem] sm:w-[9.5rem] border-0 bg-transparent shadow-none px-1 text-xs text-muted-foreground focus:ring-0">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {TIMEZONES.map((tz) => (
                        <SelectItem key={tz.id} value={tz.id} className="text-xs">
                            {tz.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
