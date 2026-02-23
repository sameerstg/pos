"use client"

import { useSettings } from "@/components/providers/settings-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sun, Moon, Laptop } from "lucide-react"
import { cn } from "@/lib/utils"

export function AppearanceSettings() {
    const { theme, toggleTheme } = useSettings()

    return (
        <Card className="bg-zinc-900 border-white/5 overflow-hidden">
            <CardHeader className="border-b border-white/5 bg-white/5">
                <div className="flex items-center gap-2">
                    <Sun className="h-4 w-4 text-amber-500 dark:hidden" />
                    <Moon className="h-4 w-4 text-blue-500 hidden dark:block" />
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-white">Appearance</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-6">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <p className="text-[10px] font-bold text-zinc-500 uppercase">Select Theme</p>
                        <div className="grid grid-cols-2 gap-4 max-w-sm">
                            <button
                                onClick={theme === "light" ? undefined : toggleTheme}
                                className={cn(
                                    "flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all",
                                    theme === "light"
                                        ? "border-blue-600 bg-blue-600/10 text-white"
                                        : "border-white/5 bg-white/5 text-zinc-500 hover:bg-white/10"
                                )}
                            >
                                <Sun className="h-6 w-6" />
                                <span className="text-xs font-bold uppercase">Light</span>
                            </button>
                            <button
                                onClick={theme === "dark" ? undefined : toggleTheme}
                                className={cn(
                                    "flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all",
                                    theme === "dark"
                                        ? "border-blue-600 bg-blue-600/10 text-white"
                                        : "border-white/5 bg-white/5 text-zinc-500 hover:bg-white/10"
                                )}
                            >
                                <Moon className="h-6 w-6" />
                                <span className="text-xs font-bold uppercase">Dark</span>
                            </button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
