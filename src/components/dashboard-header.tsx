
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

    const formattedDate = format(currentDate, "d MMMM yyyy");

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
            </div>
            <div className="font-bold text-lg">
                ${money.toLocaleString()}
            </div>
        </header>
    );
}
