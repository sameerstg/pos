"use client"

import React, { createContext, useContext, ReactNode, useState, useEffect } from "react"
import { updateTheme as updateThemeAction } from "@/app/actions/settings"

interface SettingsContextType {
    currencySymbol: string
    theme: string
    toggleTheme: () => Promise<void>
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

export function SettingsProvider({
    children,
    initialCurrencySymbol,
    initialTheme
}: {
    children: ReactNode
    initialCurrencySymbol: string
    initialTheme: string
}) {
    const [theme, setTheme] = useState(initialTheme)

    useEffect(() => {
        // Apply theme to document
        const root = window.document.documentElement
        root.classList.remove("light", "dark")
        root.classList.add(theme)
    }, [theme])

    const toggleTheme = async () => {
        const newTheme = theme === "dark" ? "light" : "dark"
        setTheme(newTheme)
        await updateThemeAction(newTheme)
    }

    return (
        <SettingsContext.Provider value={{
            currencySymbol: initialCurrencySymbol,
            theme,
            toggleTheme
        }}>
            {children}
        </SettingsContext.Provider>
    )
}

export function useSettings() {
    const context = useContext(SettingsContext)
    if (context === undefined) {
        return {
            currencySymbol: "$",
            theme: "dark",
            toggleTheme: async () => { }
        }
    }
    return context
}
