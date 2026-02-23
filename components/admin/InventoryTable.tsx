"use client"

import { useState } from "react"
import type { Product } from "@prisma/client"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Package, Edit, Trash2, Box } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { EditProductDialog } from "./EditProductDialog"
import { DeleteProductDialog } from "./DeleteProductDialog"
import { useSettings } from "@/components/providers/settings-provider"

export function InventoryTable({ products }: { products: Product[] }) {
    const [editingProduct, setEditingProduct] = useState<Product | null>(null)
    const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)
    const { currencySymbol } = useSettings()

    return (
        <div className="w-full">
            <div className="grid grid-cols-6 p-4 border-b border-white/5 text-xs font-bold uppercase tracking-wider text-muted-foreground bg-white/5">
                <div className="col-span-2">Product</div>
                <div>SKU / ID</div>
                <div>Cost</div>
                <div>Price</div>
                <div>Stock Status</div>
            </div>
            <div className="divide-y divide-white/5">
                {products.length === 0 ? (
                    <div className="p-12 text-center text-muted-foreground flex flex-col items-center gap-2">
                        <Package className="h-8 w-8 opacity-20" />
                        No products found. Add your first product to get started.
                    </div>
                ) : (
                    products.map((product) => (
                        <div key={product.id} className="grid grid-cols-6 p-4 items-center hover:bg-white/5 transition-colors group">
                            <div className="col-span-2 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                                    <Package className="h-5 w-5" />
                                </div>
                                <div>
                                    <div className="font-semibold text-white">{product.name}</div>
                                    <div className="text-xs text-muted-foreground">{product.category || "Uncategorized"}</div>
                                </div>
                            </div>
                            <div className="text-sm font-mono text-gray-400">{product.sku}</div>
                            <div className="text-sm font-bold text-zinc-500">{currencySymbol}{product.costPrice?.toFixed(2) || "0.00"}</div>
                            <div className="text-sm font-bold text-white">{currencySymbol}{product.price.toFixed(2)}</div>
                            <div className="flex items-center justify-between">
                                <Badge
                                    variant={product.stock > 10 ? "secondary" : product.stock > 0 ? "outline" : "destructive"}
                                    className={`rounded-md px-2 py-0 text-[10px] ${product.stock > 10 ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                                        product.stock > 0 ? "bg-amber-500/10 text-amber-500 border-amber-500/20" : ""
                                        }`}
                                >
                                    {product.stock} units
                                </Badge>

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="bg-zinc-900 border-white/10 text-white">
                                        <DropdownMenuLabel className="text-zinc-500 text-[10px] uppercase font-bold">Actions</DropdownMenuLabel>
                                        <DropdownMenuItem
                                            onClick={() => setEditingProduct(product)}
                                            className="gap-2 cursor-pointer focus:bg-white/5"
                                        >
                                            <Edit className="h-3.5 w-3.5" /> Edit & Adjust Stock
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator className="bg-white/5" />
                                        <DropdownMenuItem
                                            onClick={() => setDeletingProduct(product)}
                                            className="text-destructive gap-2 cursor-pointer focus:bg-destructive/10"
                                        >
                                            <Trash2 className="h-3.5 w-3.5" /> Delete Product
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Dialogs */}
            {editingProduct && (
                <EditProductDialog
                    product={editingProduct}
                    open={!!editingProduct}
                    onOpenChange={(open) => !open && setEditingProduct(null)}
                />
            )}
            {deletingProduct && (
                <DeleteProductDialog
                    product={deletingProduct}
                    open={!!deletingProduct}
                    onOpenChange={(open) => !open && setDeletingProduct(null)}
                />
            )}
        </div>
    )
}
