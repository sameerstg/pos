"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, Plus, Minus } from "lucide-react"
import { toast } from "sonner"
import { updateProduct } from "@/app/actions/products"
import type { Product } from "@prisma/client"

interface EditProductDialogProps {
    product: Product
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function EditProductDialog({ product, open, onOpenChange }: EditProductDialogProps) {
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: product.name,
        price: product.price.toString(),
        costPrice: product.costPrice?.toString() || "0",
        stock: product.stock.toString(),
        category: product.category || "",
        sku: product.sku || "",
    })

    const handleUpdate = async () => {
        setLoading(true)
        try {
            const result = await updateProduct(product.id, {
                name: formData.name,
                price: parseFloat(formData.price),
                costPrice: parseFloat(formData.costPrice),
                stock: parseInt(formData.stock),
                category: formData.category,
                sku: formData.sku,
            })

            if (result.error) {
                toast.error(result.error)
            } else {
                toast.success("Product updated successfully")
                onOpenChange(false)
            }
        } catch (error) {
            toast.error("Failed to update product")
        } finally {
            setLoading(false)
        }
    }

    const adjustStock = (amount: number) => {
        const currentStock = parseInt(formData.stock) || 0
        setFormData({ ...formData, stock: Math.max(0, currentStock + amount).toString() })
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-white/5 text-white">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Edit Product</DialogTitle>
                </DialogHeader>

                <div className="py-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2 col-span-2">
                            <Label htmlFor="edit-name" className="text-xs font-bold text-zinc-500 uppercase">Product Name</Label>
                            <Input
                                id="edit-name"
                                className="bg-zinc-900 border-white/10"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="edit-cost" className="text-xs font-bold text-zinc-500 uppercase">Cost Price ($)</Label>
                            <Input
                                id="edit-cost"
                                type="number"
                                step="0.01"
                                className="bg-zinc-900 border-white/10"
                                value={formData.costPrice}
                                onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="edit-price" className="text-xs font-bold text-zinc-500 uppercase">Selling Price ($)</Label>
                            <Input
                                id="edit-price"
                                type="number"
                                step="0.01"
                                className="bg-zinc-900 border-white/10"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="edit-category" className="text-xs font-bold text-zinc-500 uppercase">Category</Label>
                            <Input
                                id="edit-category"
                                className="bg-zinc-900 border-white/10"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-4 pt-2">
                        <Label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Inventory Management</Label>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-zinc-400">Current Stock Level</span>
                                <div className="flex items-center gap-3">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-8 w-8 rounded-lg border-white/10 hover:bg-white/10"
                                        onClick={() => adjustStock(-1)}
                                    >
                                        <Minus className="h-3 w-3" />
                                    </Button>
                                    <Input
                                        type="number"
                                        className="w-16 h-8 text-center bg-transparent border-none text-lg font-bold p-0"
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                    />
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-8 w-8 rounded-lg border-white/10 hover:bg-white/10"
                                        onClick={() => adjustStock(1)}
                                    >
                                        <Plus className="h-3 w-3" />
                                    </Button>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex-1 text-[10px] h-7 border-white/10"
                                    onClick={() => adjustStock(10)}
                                >
                                    +10 Units
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex-1 text-[10px] h-7 border-white/10"
                                    onClick={() => adjustStock(50)}
                                >
                                    +50 Units
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="edit-sku" className="text-xs font-bold text-zinc-500 uppercase">SKU (Stock Keeping Unit)</Label>
                        <Input
                            id="edit-sku"
                            className="bg-zinc-900 border-white/10 font-mono text-xs"
                            value={formData.sku}
                            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                        />
                    </div>
                </div>

                <DialogFooter className="pt-4">
                    <Button
                        className="w-full h-12 bg-blue-600 hover:bg-blue-500 font-bold"
                        onClick={handleUpdate}
                        disabled={loading}
                    >
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
