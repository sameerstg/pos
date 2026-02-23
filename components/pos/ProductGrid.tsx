"use client"

import { useState } from "react"
import type { Product } from "@prisma/client"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { usePOSStore } from "@/lib/store"
import { Search, Package, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { useSettings } from "@/components/providers/settings-provider"

interface ProductGridProps {
    initialProducts: Product[]
}

export function ProductGrid({ initialProducts }: ProductGridProps) {
    const [search, setSearch] = useState("")
    const addToCart = usePOSStore((state) => state.addToCart)
    const { currencySymbol } = useSettings()

    const filteredProducts = initialProducts.filter(
        (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.sku?.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search products by name or SKU (ID)..."
                    className="pl-10 bg-secondary/50 border-white/5"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pr-2 custom-scrollbar">
                {filteredProducts.map((product) => {
                    const outOfStock = product.stock <= 0
                    return (
                        <Card
                            key={product.id}
                            className={cn(
                                "group relative overflow-hidden transition-all select-none border-white/5",
                                outOfStock
                                    ? "bg-zinc-900/40 opacity-50 cursor-not-allowed border-dashed"
                                    : "bg-secondary/20 hover:bg-secondary/40 cursor-pointer"
                            )}
                            onClick={() => !outOfStock && addToCart(product)}
                        >
                            <CardContent className="p-4 flex flex-col items-center text-center space-y-2">
                                <div className={cn(
                                    "w-16 h-16 rounded-full flex items-center justify-center transition-transform",
                                    outOfStock ? "bg-zinc-800 text-zinc-600" : "bg-blue-500/10 text-blue-500 group-hover:scale-110"
                                )}>
                                    <Package className="h-8 w-8" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className={cn("font-semibold text-sm line-clamp-1", outOfStock ? "text-zinc-500" : "text-white")}>
                                        {product.name}
                                    </h3>
                                    <p className="text-[10px] text-muted-foreground font-mono">{product.sku}</p>
                                </div>
                                <div className="flex items-center justify-between w-full pt-2">
                                    <span className={cn("text-lg font-black", outOfStock ? "text-zinc-600" : "text-white")}>
                                        {currencySymbol}{product.price.toFixed(2)}
                                    </span>
                                    <Badge
                                        variant={outOfStock ? "destructive" : "secondary"}
                                        className={cn(
                                            "text-[10px] uppercase font-bold px-1.5 py-0",
                                            !outOfStock && product.stock <= 5 && "bg-amber-500/10 text-amber-500 border-amber-500/20"
                                        )}
                                    >
                                        {outOfStock ? "Sold Out" : `${product.stock} Stock`}
                                    </Badge>
                                </div>

                                {!outOfStock && (
                                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-200">
                                        <div className="bg-blue-600 rounded-full p-1.5 shadow-xl shadow-blue-500/20">
                                            <Plus className="h-3.5 w-3.5 text-white stroke-[3px]" />
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
