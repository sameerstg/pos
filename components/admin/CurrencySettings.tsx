"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings2, Loader2, Check } from "lucide-react"
import { toast } from "sonner"
import { updateCurrencySymbol } from "@/app/actions/settings"

interface CurrencySettingsProps {
    initialSymbol: string
}

export function CurrencySettings({ initialSymbol }: CurrencySettingsProps) {
    const [symbol, setSymbol] = useState(initialSymbol)
    const [loading, setLoading] = useState(false)
    const [lastSaved, setLastSaved] = useState(initialSymbol)

    const handleSave = async () => {
        if (!symbol.trim()) {
            toast.error("Currency symbol cannot be empty")
            return
        }

        setLoading(true)
        try {
            const result = await updateCurrencySymbol(symbol)
            if (result.success) {
                toast.success("Currency updated successfully")
                setLastSaved(symbol)
            } else {
                toast.error(result.error || "Failed to update currency")
            }
        } catch (error) {
            toast.error("Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    const hasChanges = symbol !== lastSaved

    return (
        <Card className="bg-zinc-900 border-white/5 overflow-hidden">
            <CardHeader className="border-b border-white/5 bg-white/5">
                <div className="flex items-center gap-2">
                    <Settings2 className="h-4 w-4 text-blue-500" />
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-white">System Settings</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-6">
                <div className="space-y-4 max-w-sm">
                    <div className="space-y-2">
                        <Label htmlFor="currency-symbol" className="text-[10px] font-bold text-zinc-500 uppercase">
                            Currency Symbol ($, £, Rs, etc.)
                        </Label>
                        <div className="flex gap-2">
                            <Input
                                id="currency-symbol"
                                value={symbol}
                                onChange={(e) => setSymbol(e.target.value)}
                                className="bg-zinc-950 border-white/10 font-bold text-lg h-12"
                                placeholder="$"
                                maxLength={5}
                            />
                            <Button
                                onClick={handleSave}
                                disabled={loading || !hasChanges}
                                className="h-12 px-6 bg-blue-600 hover:bg-blue-500 font-bold"
                            >
                                {loading ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : hasChanges ? (
                                    "Save"
                                ) : (
                                    <Check className="h-4 w-4 text-emerald-500" />
                                )}
                            </Button>
                        </div>
                        <p className="text-[10px] text-zinc-500">
                            This symbol will be used throughout the application for all price displays.
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
