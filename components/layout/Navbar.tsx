"use client"

import { signOut, useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, LogOut, Package, ShoppingBag, Settings, Wifi, WifiOff } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function Navbar() {
    const { data: session } = useSession()
    const pathname = usePathname()
    const [isOnline, setIsOnline] = useState(true)

    useEffect(() => {
        setIsOnline(navigator.onLine)
        const handleOnline = () => setIsOnline(true)
        const handleOffline = () => setIsOnline(false)

        window.addEventListener("online", handleOnline)
        window.addEventListener("offline", handleOffline)

        return () => {
            window.removeEventListener("online", handleOnline)
            window.removeEventListener("offline", handleOffline)
        }
    }, [])

    const role = (session?.user as any)?.role
    const isAdmin = role === "admin"

    const navItems = [
        { label: "POS", href: "/", icon: ShoppingBag },
        { label: "Inventory", href: "/admin", icon: Package, adminOnly: true },
        { label: "Reports", href: "/admin/management", icon: LayoutDashboard, adminOnly: true },
        { label: "Settings", href: "/admin/settings", icon: Settings, adminOnly: true },
    ]

    return (
        <nav className="h-full w-64 flex flex-col border-r border-white/5 bg-zinc-950 p-4 space-y-8">
            <div className="flex items-center gap-3 px-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
                    <LayoutDashboard className="h-5 w-5 text-white" />
                </div>
                <div className="overflow-hidden">
                    <h1 className="text-sm font-black text-white tracking-tighter truncate uppercase italic">Modern POS</h1>
                    <div className="flex items-center gap-1.5">
                        <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", isOnline ? "bg-green-500" : "bg-red-500")} />
                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{isOnline ? "Online" : "Offline Mode"}</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col space-y-1">
                <div className="px-2 pb-2 text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">Navigation</div>
                {navItems.map((item) => {
                    if (item.adminOnly && !isAdmin) return null;

                    const Icon = item.icon
                    const isActive = pathname === item.href

                    return (
                        <Link key={item.href} href={item.href}>
                            <div className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                                isActive
                                    ? "bg-blue-600/10 text-blue-400 border border-blue-500/10"
                                    : "text-zinc-500 hover:text-white hover:bg-white/5 border border-transparent"
                            )}>
                                <Icon className={cn("h-5 w-5", isActive ? "text-blue-400" : "text-zinc-500 group-hover:text-white")} />
                                <span className="text-sm font-bold uppercase tracking-tight">{item.label}</span>
                                {isActive && (
                                    <div className="ml-auto w-1 h-4 bg-blue-500 rounded-full" />
                                )}
                            </div>
                        </Link>
                    )
                })}
            </div>

            <div className="mt-auto space-y-4">
                {session?.user && (
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 font-black text-xs border border-blue-500/20">
                            {session.user.name?.[0]?.toUpperCase() || "U"}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-xs font-bold text-white truncate">{session.user.name}</p>
                            <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest leading-none mt-0.5">{role}</p>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => signOut()}
                            className="ml-auto h-7 w-7 text-zinc-500 hover:text-destructive hover:bg-destructive/10"
                        >
                            <LogOut className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>
        </nav>
    )
}
