"use client";

import { useMemo } from "react";
import { format } from "date-fns";

interface DashboardHeaderProps {
    currentDay: number;
    money: number;
}

export default function DashboardHeader({ currentDay, money }: DashboardHeaderProps) {
    const currentDate = useMemo(() => {
        const startDate = new Date(2022, 6, 1); // July 2022
        return addDays(startDate, currentDay - 1);
    }, [currentDay]);

    const formattedDate = format(currentDate, "MMMM yyyy");

    // Helper to add days without external library
    function addDays(date: Date, days: number): Date {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }

    return (
        <header className="p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
                <span className="font-bold">{formattedDate}</span>
                <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                    <div className="w-2 h-2 rounded-full bg-white/50"></div>
                    <div className="w-2 h-2 rounded-full bg-white/50"></div>
                    <div className="w-2 h-2 rounded-full bg-white/50"></div>
                </div>
            </div>
            <div className="font-bold text-lg">
                ${money.toLocaleString()}
            </div>
        </header>
    );
}
