"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Loader2 } from "lucide-react"
import { addProduct } from "@/app/actions/products"
import { toast } from "sonner"

export function AddProductDialog() {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        costPrice: "",
        stock: "",
        sku: "",
        category: "",
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const result = await addProduct({
                ...formData,
                price: parseFloat(formData.price),
                costPrice: parseFloat(formData.costPrice) || 0,
                stock: parseInt(formData.stock),
            })

            if (result.error) {
                toast.error(result.error)
            } else {
                toast.success("Product added successfully")
                setOpen(false)
                setFormData({ name: "", price: "", costPrice: "", stock: "", sku: "", category: "" })
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-500 text-white font-bold gap-2 rounded-xl shadow-lg shadow-blue-500/20">
                    <Plus className="h-5 w-5" />
                    Add Product
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-zinc-950 border-white/5 sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-black">Add New Product</DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                        Fill in the details below to add a new product to your inventory.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Product Name</Label>
                        <Input
                            id="name"
                            placeholder="e.g. Wireless Mouse"
                            className="bg-white/5 border-white/5"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="costPrice">Cost Price ($)</Label>
                            <Input
                                id="costPrice"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                className="bg-white/5 border-white/5"
                                value={formData.costPrice}
                                onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="price">Selling Price ($)</Label>
                            <Input
                                id="price"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                className="bg-white/5 border-white/5"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="stock">Initial Stock</Label>
                        <Input
                            id="stock"
                            type="number"
                            placeholder="0"
                            className="bg-white/5 border-white/5"
                            value={formData.stock}
                            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                            required
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="sku">SKU / ID Code</Label>
                        <Input
                            id="sku"
                            placeholder="e.g. WM-100 (Optional)"
                            className="bg-white/5 border-white/5"
                            value={formData.sku}
                            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="category">Category</Label>
                        <Input
                            id="category"
                            placeholder="e.g. Electronics"
                            className="bg-white/5 border-white/5"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        />
                    </div>
                    <DialogFooter className="pt-4">
                        <Button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-500 font-bold h-12"
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="animate-spin mr-2" /> : null}
                            {loading ? "Adding Product..." : "Create Product"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
