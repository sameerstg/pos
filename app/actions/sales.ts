"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function createSale(data: {
    totalAmount: number
    paymentType: string
    items: { productId: string; quantity: number; price: number }[]
    sellerId: string
}) {
    try {
        const sale = await prisma.$transaction(async (tx: any) => {
            // 1. Create Sale
            const newSale = await tx.sale.create({
                data: {
                    totalAmount: data.totalAmount,
                    paymentType: data.paymentType,
                    sellerId: data.sellerId,
                },
            })

            // 2. Create SaleItems and update stock
            for (const item of data.items) {
                // Create SaleItem
                await tx.saleItem.create({
                    data: {
                        saleId: newSale.id,
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.price
                    }
                })

                // Update product stock
                await tx.product.update({
                    where: { id: item.productId },
                    data: { stock: { decrement: item.quantity } }
                })
            }

            return newSale
        })

        revalidatePath("/")
        revalidatePath("/admin")
        revalidatePath("/admin/management")
        return { sale }
    } catch (error) {
        console.error("Sale Creation Error:", error)
        return { error: "Failed to process sale" }
    }
}

export async function getSalesReport() {
    try {
        const sales = await prisma.sale.findMany({
            include: { items: { include: { product: true } } },
            orderBy: { createdAt: "desc" }
        })
        return { sales }
    } catch (error) {
        return { error: "Failed to fetch sales" }
    }
}

export async function deleteSale(saleId: string) {
    try {
        await prisma.$transaction(async (tx: any) => {
            // 1. Get sale and its items to reverse stock
            const sale = await tx.sale.findUnique({
                where: { id: saleId },
                include: { items: true }
            })

            if (!sale) throw new Error("Sale not found")

            // 2. Reverse stock for each item
            for (const item of sale.items) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: { stock: { increment: item.quantity } }
                })
            }

            // 3. Delete the sale (SaleItems will be deleted via Cascade)
            await tx.sale.delete({
                where: { id: saleId }
            })
        })

        revalidatePath("/")
        revalidatePath("/admin")
        revalidatePath("/admin/management")
        return { success: true }
    } catch (error) {
        console.error("Delete Sale Error:", error)
        return { error: "Failed to delete transaction" }
    }
}

export async function updateSale(saleId: string, data: {
    paymentType?: string
    items?: { id: string; productId: string; quantity: number }[]
}) {
    try {
        const result = await prisma.$transaction(async (tx: any) => {
            // 1. Get original sale for comparison
            const oldSale = await tx.sale.findUnique({
                where: { id: saleId },
                include: { items: true }
            })

            if (!oldSale) throw new Error("Sale not found")

            // 2. Handle Item adjustments if provided
            if (data.items) {
                for (const itemUpdate of data.items) {
                    const oldItem = oldSale.items.find((i: any) => i.id === itemUpdate.id)
                    if (!oldItem) continue

                    const diff = oldItem.quantity - itemUpdate.quantity // if diff > 0, we added items back to stock

                    if (diff !== 0) {
                        // Update SaleItem quantity
                        await tx.saleItem.update({
                            where: { id: itemUpdate.id },
                            data: { quantity: itemUpdate.quantity }
                        })

                        // Reconcile Product stock
                        await tx.product.update({
                            where: { id: itemUpdate.productId },
                            data: { stock: { increment: diff } }
                        })
                    }
                }

                // 3. Recalculate total amount
                const updatedItems = await tx.saleItem.findMany({
                    where: { saleId: saleId }
                })
                const newTotal = updatedItems.reduce((acc: number, item: any) => acc + (item.quantity * item.price), 0)

                await tx.sale.update({
                    where: { id: saleId },
                    data: {
                        totalAmount: newTotal,
                        paymentType: data.paymentType ?? oldSale.paymentType
                    }
                })
            } else if (data.paymentType) {
                // Just update payment type if no items provided
                await tx.sale.update({
                    where: { id: saleId },
                    data: { paymentType: data.paymentType }
                })
            }

            return { success: true }
        })

        revalidatePath("/")
        revalidatePath("/admin")
        revalidatePath("/admin/management")
        return result
    } catch (error) {
        console.error("Update Sale Error:", error)
        return { error: "Failed to update transaction" }
    }
}
