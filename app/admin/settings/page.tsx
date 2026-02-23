import DashboardLayout from "@/app/(dashboard)/layout"
import { CurrencySettings } from "@/components/admin/CurrencySettings"
import { AppearanceSettings } from "@/components/admin/AppearanceSettings"
import { getSystemSettings } from "@/app/actions/settings"
import { Settings } from "lucide-react"

export default async function SettingsPage() {
    const settings = await getSystemSettings()

    return (
        <DashboardLayout>
            <div className="p-8 space-y-8 max-w-4xl mx-auto h-full overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tight flex items-center gap-3">
                            <Settings className="h-10 w-10 text-blue-500" />
                            SYSTEM SETTINGS
                        </h1>
                        <p className="text-muted-foreground text-sm">Configure your POS system preferences</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <AppearanceSettings />
                    <CurrencySettings initialSymbol={settings.currencySymbol} />

                    {/* Future settings placeholders */}
                    <div className="p-12 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-zinc-600 gap-2 bg-white/5">
                        <Settings className="h-8 w-8 opacity-20" />
                        <p className="text-xs uppercase font-bold tracking-widest text-center">
                            Additional settings will be added as the system grows
                        </p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
