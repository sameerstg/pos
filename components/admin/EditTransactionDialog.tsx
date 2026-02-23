"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Edit2, Loader2, CreditCard, Banknote, Plus, Minus, Info } from "lucide-react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { updateSale } from "@/app/actions/sales"

export function EditTransactionDialog({ sale }: { sale: any }) {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [paymentType, setPaymentType] = useState(sale.paymentType)
    const [items, setItems] = useState(
        sale.items.map((item: any) => ({
            id: item.id,
            productId: item.productId,
            name: item.product.name,
            quantity: item.quantity,
            price: item.price,
            maxStock: item.product.stock + item.quantity // available stock if we returned everything
        }))
    )
    const router = useRouter()

    const total = items.reduce((acc: number, item: any) => acc + (item.quantity * item.price), 0)

    const updateItemQuantity = (id: string, newQty: number) => {
        setItems(items.map((item: any) =>
            item.id === id ? { ...item, quantity: Math.max(0, Math.min(item.maxStock, newQty)) } : item
        ))
    }

    const handleUpdate = async () => {
        setLoading(true)
        try {
            const result = await updateSale(sale.id, {
                paymentType,
                items: items.map((i: any) => ({
                    id: i.id,
                    productId: i.productId,
                    quantity: i.quantity
                }))
            })

            if (result.error) {
                toast.error(result.error)
            } else {
                toast.success("Transaction and stock levels updated successfully")
                setOpen(false)
                router.refresh()
            }
        } catch (error) {
            toast.error("Failed to update transaction")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-amber-500">
                    <Edit2 className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-white/5 text-white max-h-[90vh] overflow-y-auto custom-scrollbar">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Adjust Transaction</DialogTitle>
                    <p className="text-xs text-zinc-500 font-mono tracking-tight">ID: {sale.id.toUpperCase()}</p>
                </DialogHeader>

                <div className="py-6 space-y-8">
                    {/* Payment Method Section */}
                    <div className="space-y-4">
                        <Label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Update Payment Method</Label>
                        <RadioGroup
                            value={paymentType}
                            onValueChange={setPaymentType}
                            className="grid grid-cols-2 gap-4"
                        >
                            <div>
                                <RadioGroupItem value="cash" id={`edit-cash-${sale.id}`} className="sr-only" />
                                <Label
                                    htmlFor={`edit-cash-${sale.id}`}
                                    className={`flex items-center justify-center gap-2 rounded-xl border-2 p-3 transition-all cursor-pointer ${paymentType === "cash" ? "border-blue-600 bg-blue-600/10 text-white" : "border-white/5 bg-white/5 text-zinc-500 hover:bg-white/10"
                                        }`}
                                >
                                    <Banknote className="h-4 w-4" />
                                    <span className="text-xs font-bold">CASH</span>
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="card" id={`edit-card-${sale.id}`} className="sr-only" />
                                <Label
                                    htmlFor={`edit-card-${sale.id}`}
                                    className={`flex items-center justify-center gap-2 rounded-xl border-2 p-3 transition-all cursor-pointer ${paymentType === "card" ? "border-blue-600 bg-blue-600/10 text-white" : "border-white/5 bg-white/5 text-zinc-500 hover:bg-white/10"
                                        }`}
                                >
                                    <CreditCard className="h-4 w-4" />
                                    <span className="text-xs font-bold">CARD</span>
                                </Label>
                            </div>
                        </RadioGroup>
                    </div>

                    {/* Item Quantities Section */}
                    <div className="space-y-4">
                        <Label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Adjust Quantities & Reconciliation</Label>
                        <div className="space-y-3">
                            {items.map((item: any) => (
                                <div key={item.id} className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5 group">
                                    <div className="space-y-1">
                                        <p className="text-sm font-bold text-white leading-none">{item.name}</p>
                                        <p className="text-[10px] text-zinc-500">${item.price.toFixed(2)} / unit</p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center bg-black/40 rounded-lg border border-white/5 overflow-hidden">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 rounded-none border-r border-white/5 hover:bg-white/10"
                                                onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                                            >
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 rounded-none border-l border-white/5 hover:bg-white/10"
                                                onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                                                disabled={item.quantity >= item.maxStock}
                                            >
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-blue-600/10 border border-blue-500/20 p-4 rounded-xl space-y-2">
                        <div className="flex items-center gap-2 text-blue-400">
                            <Info className="h-4 w-4" />
                            <span className="text-xs font-bold uppercase tracking-wider">Adjustment Summary</span>
                        </div>
                        <div className="flex justify-between items-end border-t border-blue-500/10 pt-2 mt-2">
                            <span className="text-xs text-blue-300">New Grand Total</span>
                            <span className="text-xl font-black text-blue-400">${total.toFixed(2)}</span>
                        </div>
                        <p className="text-[10px] text-blue-300/60 italic pt-2 leading-relaxed">
                            Inventory will be automatically adjusted based on your changes.
                            The system calculated unit prices from the original transaction.
                        </p>
                    </div>
                </div>

                <DialogFooter className="pt-2">
                    <Button
                        className="w-full h-12 bg-blue-600 hover:bg-blue-500 font-bold"
                        onClick={handleUpdate}
                        disabled={loading}
                    >
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        FINALIZE UPDATES
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
