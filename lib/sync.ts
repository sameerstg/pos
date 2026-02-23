import { prisma } from "./prisma"
import { supabase } from "./supabase"

export async function syncToCloud() {
    if (!supabase || !navigator.onLine) return { status: "offline" }

    try {
        // 1. Sync Products (Incremental sync could be better, but let's do a simple bulk upsert)
        const localProducts = await prisma.product.findMany()

        // Using Supabase upsert
        const { error: pError } = await supabase
            .from("products")
            .upsert(localProducts.map((p: any) => ({
                id: p.id,
                name: p.name,
                price: p.price,
                stock: p.stock,
                sku: p.sku,
                category: p.category,
                updated_at: p.updatedAt
            })))

        if (pError) throw pError

        // 2. Sync Sales (Only unsynced ones)
        const unsyncedSales = await prisma.sale.findMany({
            where: { synced: false },
            include: { items: true }
        })

        for (const sale of unsyncedSales) {
            const { error: sError } = await supabase
                .from("sales")
                .insert({
                    id: sale.id,
                    total_amount: sale.totalAmount,
                    seller_id: sale.sellerId,
                    created_at: sale.createdAt
                })

            if (sError) continue // Skip this one if it fails

            // Sync items
            const { error: iError } = await supabase
                .from("sale_items")
                .insert(sale.items.map((item: any) => ({
                    id: item.id,
                    sale_id: item.saleId,
                    product_id: item.productId,
                    quantity: item.quantity,
                    price: item.price
                })))

            if (!iError) {
                // Mark as synced locally
                await prisma.sale.update({
                    where: { id: sale.id },
                    data: { synced: true }
                })
            }
        }

        return { status: "success", syncedCount: unsyncedSales.length }
    } catch (error) {
        console.error("Sync Error:", error)
        return { status: "error", error }
    }
}
