"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function getSystemSettings() {
    try {
        const settings = await prisma.systemSettings.findUnique({
            where: { id: "default" }
        })
        return {
            currencySymbol: settings?.currencySymbol || "$",
            theme: settings?.theme || "dark"
        }
    } catch (error) {
        console.error("Failed to fetch settings:", error)
        return {
            currencySymbol: "$",
            theme: "dark"
        }
    }
}

export async function getCurrencySymbol() {
    const settings = await getSystemSettings()
    return settings.currencySymbol
}

export async function getTheme() {
    const settings = await getSystemSettings()
    return settings.theme
}

export async function updateSystemSettings(data: { currencySymbol?: string; theme?: string }) {
    try {
        await prisma.systemSettings.upsert({
            where: { id: "default" },
            update: data,
            create: {
                id: "default",
                currencySymbol: data.currencySymbol || "$",
                theme: data.theme || "dark"
            }
        })
        revalidatePath("/")
        return { success: true }
    } catch (error) {
        console.error("Failed to update settings:", error)
        return { error: "Failed to update settings" }
    }
}

export async function updateCurrencySymbol(symbol: string) {
    return updateSystemSettings({ currencySymbol: symbol })
}

export async function updateTheme(theme: string) {
    return updateSystemSettings({ theme: theme })
}
