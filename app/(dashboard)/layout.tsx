"use client"

import { Navbar } from "@/components/layout/Navbar"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex h-screen overflow-hidden bg-black selection:bg-blue-500/30">
            <Navbar />
            <main className="flex-1 overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(37,99,235,0.05),_transparent)] pointer-events-none" />
                {children}
            </main>
        </div>
    )
}
