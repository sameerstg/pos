"use client"

import { usePOSStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Trash2, Plus, Minus, CreditCard } from "lucide-react"
import { useState } from "react"
import { CheckoutDialog } from "./CheckoutDialog"
import { useSettings } from "@/components/providers/settings-provider"

export function CartSidebar() {
    const { cart, total, removeFromCart, updateQuantity, clearCart } = usePOSStore()
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
    const { currencySymbol } = useSettings()

    const handleCheckout = () => {
        if (cart.length === 0) return
        setIsCheckoutOpen(true)
    }

    return (
        <div className="flex flex-col h-full border-l border-white/5 bg-black/20 backdrop-blur-sm p-4 space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                    <ShoppingCart className="h-5 w-5 text-blue-500" />
                    Current Cart
                </h2>
                <Button variant="ghost" size="icon" onClick={clearCart} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>

            <Separator className="bg-white/5" />

            <ScrollArea className="flex-1 -mr-2 pr-2">
                <div className="space-y-4">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground italic text-sm">
                            Cart is empty
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="group relative bg-white/5 rounded-lg p-3 space-y-2">
                                <div className="flex justify-between items-start">
                                    <div className="space-y-0.5">
                                        <h4 className="font-medium text-sm text-white leading-tight">{item.name}</h4>
                                        <p className="text-xs text-muted-foreground">{currencySymbol}{item.price.toFixed(2)} each</p>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => removeFromCart(item.id)}
                                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                                    >
                                        <Trash2 className="h-3 w-3" />
                                    </Button>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center bg-black/40 rounded-md border border-white/5 overflow-hidden">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-7 px-2 rounded-none text-[10px] border-r border-white/5"
                                            onClick={() => updateQuantity(item.id, item.quantity - 10)}
                                        >
                                            -10
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-7 w-7 rounded-none"
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        >
                                            <Minus className="h-3 w-3" />
                                        </Button>
                                        <span className="w-8 text-center text-xs font-bold text-white">{item.quantity}</span>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-7 w-7 rounded-none"
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            disabled={item.quantity >= item.stock}
                                        >
                                            <Plus className="h-3 w-3" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-7 px-2 rounded-none text-[10px] border-l border-white/5"
                                            onClick={() => updateQuantity(item.id, Math.min(item.stock, item.quantity + 10))}
                                            disabled={item.quantity >= item.stock}
                                        >
                                            +10
                                        </Button>
                                    </div>
                                    <span className="font-bold text-white">{currencySymbol}{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </ScrollArea>

            <Separator className="bg-white/5" />

            <div className="space-y-4 pt-2">
                <div className="flex justify-between items-end">
                    <span className="text-muted-foreground text-sm uppercase tracking-wider font-semibold">Total Amount</span>
                    <span className="text-2xl font-black text-blue-400">{currencySymbol}{total.toFixed(2)}</span>
                </div>

                <Button
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold"
                    disabled={cart.length === 0}
                    onClick={handleCheckout}
                >
                    <CreditCard className="mr-2 h-5 w-5" />
                    PAY & COMPLETE
                </Button>
            </div>

            <CheckoutDialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen} />
        </div>
    )
}
