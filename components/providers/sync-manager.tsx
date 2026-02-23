"use client"

import { useEffect } from "react"
import { syncToCloud } from "@/lib/sync"
import { toast } from "sonner"

export function SyncManager() {
    useEffect(() => {
        const interval = setInterval(async () => {
            if (navigator.onLine) {
                const result = await syncToCloud()
                if (result.status === "success" && (result.syncedCount ?? 0) > 0) {
                    toast.success(`Synced ${result.syncedCount} sales to cloud`, {
                        id: "sync-toast" // Prevent duplicates
                    })
                }
            }
        }, 30000) // Sync every 30 seconds

        return () => clearInterval(interval)
    }, [])

    return null
}
