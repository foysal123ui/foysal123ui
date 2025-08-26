
"use client";

import React from 'react';

export default function TradeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-background">
            <main className="flex-grow">{children}</main>
        </div>
    );
}
