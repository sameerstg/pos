"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function getProducts() {
    try {
        const products = await prisma.product.findMany({
            orderBy: { createdAt: "desc" },
        })
        return { products }
    } catch (error) {
        return { error: "Failed to fetch products" }
    }
}

export async function addProduct(data: {
    name: string
    price: number
    costPrice: number
    stock: number
    sku: string
    category: string
}) {
    const finalSku = data.sku || `PROD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`

    try {
        const product = await prisma.product.create({
            data: {
                name: data.name,
                price: data.price,
                costPrice: data.costPrice,
                stock: data.stock,
                sku: finalSku,
                category: data.category,
            },
        })
        revalidatePath("/admin")
        revalidatePath("/admin/management")
        revalidatePath("/")
        return { product }
    } catch (error) {
        console.error(error)
        return { error: "Failed to add product" }
    }
}

export async function updateProduct(productId: string, data: {
    name?: string
    price?: number
    costPrice?: number
    stock?: number
    sku?: string
    category?: string
}) {
    try {
        const product = await prisma.product.update({
            where: { id: productId },
            data,
        })
        revalidatePath("/admin")
        revalidatePath("/admin/management")
        revalidatePath("/")
        return { product }
    } catch (error) {
        return { error: "Failed to update product" }
    }
}

export async function deleteProduct(productId: string) {
    try {
        await prisma.product.delete({
            where: { id: productId },
        })
        revalidatePath("/admin")
        revalidatePath("/admin/management")
        revalidatePath("/")
        return { success: true }
    } catch (error) {
        return { error: "Failed to delete product" }
    }
}

export async function updateStock(productId: string, quantity: number) {
    try {
        const product = await prisma.product.update({
            where: { id: productId },
            data: { stock: { decrement: quantity } },
        })
        revalidatePath("/")
        revalidatePath("/admin")
        return { product }
    } catch (error) {
        return { error: "Failed to update stock" }
    }
}
