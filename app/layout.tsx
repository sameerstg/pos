import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/providers/session-provider";
import { Toaster } from "sonner";
import { SyncManager } from "@/components/providers/sync-manager";
import { SettingsProvider } from "@/components/providers/settings-provider";
import { getSystemSettings } from "@/app/actions/settings";
import { ReactNode } from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Modern POS System",
  description: "Offline-first POS with Cloud Sync",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const settings = await getSystemSettings();

  return (
    <html lang="en" className={settings.theme}>
      <body className={`${inter.className} antialiased bg-background text-foreground transition-colors duration-300`}>
        <SessionProvider>
          <SettingsProvider
            initialCurrencySymbol={settings.currencySymbol}
            initialTheme={settings.theme}
          >
            {children}
            <Toaster position="top-center" richColors />
            <SyncManager />
          </SettingsProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
