"use client"

import { useState } from "react"
import { usePOSStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { createSale } from "@/app/actions/sales"
import { toast } from "sonner"
import { Loader2, Printer, CreditCard, Banknote } from "lucide-react"
import { useSession } from "next-auth/react"
import { useSettings } from "@/components/providers/settings-provider"

interface CheckoutDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function CheckoutDialog({ open, onOpenChange }: CheckoutDialogProps) {
    const { cart, total, clearCart } = usePOSStore()
    const { data: session } = useSession()
    const { currencySymbol } = useSettings()
    const [loading, setLoading] = useState(false)
    const [paymentType, setPaymentType] = useState("cash")
    const [amountReceived, setAmountReceived] = useState("")
    const [showInvoice, setShowInvoice] = useState(false)
    const [saleResult, setSaleResult] = useState<any>(null)

    const change = paymentType === "cash" ? Math.max(0, (parseFloat(amountReceived) || 0) - total) : 0

    const handleProcessSale = async () => {
        if (paymentType === "cash" && (parseFloat(amountReceived) || 0) < total) {
            toast.error("Amount received is less than total")
            return
        }

        setLoading(true)
        try {
            const result = await createSale({
                totalAmount: total,
                paymentType,
                sellerId: (session?.user as any)?.id || "unknown",
                items: cart.map(item => ({
                    productId: item.id,
                    quantity: item.quantity,
                    price: item.price
                }))
            })

            if (result.error) {
                toast.error(result.error)
            } else {
                toast.success("Sale completed successfully!")
                setSaleResult(result.sale)
                setShowInvoice(true)
            }
        } catch (error) {
            toast.error("Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    const handleClose = () => {
        if (showInvoice) {
            clearCart()
            setShowInvoice(false)
            setSaleResult(null)
            setAmountReceived("")
            onOpenChange(false)
        } else {
            onOpenChange(false)
        }
    }

    const printInvoice = () => {
        window.print()
    }

    if (showInvoice) {
        return (
            <Dialog open={open} onOpenChange={handleClose}>
                <DialogContent className="sm:max-w-[400px] bg-white text-black p-0 overflow-hidden border-none invoice-print">
                    <div className="p-8 space-y-6" id="printable-invoice">
                        <div className="text-center space-y-1">
                            <h2 className="text-2xl font-black tracking-tighter uppercase italic">MODERN POS</h2>
                            <p className="text-xs text-gray-500">123 Business Avenue, Tech City</p>
                            <p className="text-xs text-gray-500">Tel: +1 234 567 890</p>
                        </div>

                        <div className="border-y border-dashed py-4 space-y-1 text-xs">
                            <div className="flex justify-between">
                                <span>Date:</span>
                                <span>{new Date(saleResult?.createdAt).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Invoice #:</span>
                                <span className="font-mono">{saleResult?.id.slice(-8).toUpperCase()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Seller:</span>
                                <span>{session?.user?.name}</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <table className="w-full text-xs">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left pb-2">Item</th>
                                        <th className="text-center pb-2">Qty</th>
                                        <th className="text-right pb-2">Price</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-dashed">
                                    {cart.map((item) => (
                                        <tr key={item.id}>
                                            <td className="py-2">{item.name}</td>
                                            <td className="py-2 text-center">{item.quantity}</td>
                                            <td className="py-2 text-right">{currencySymbol}{(item.price * item.quantity).toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="border-t border-dashed pt-4 space-y-2">
                            <div className="flex justify-between text-base font-bold">
                                <span>TOTAL</span>
                                <span>{currencySymbol}{total.toFixed(2)}</span>
                            </div>
                            <div className="text-xs space-y-1 pt-2 opacity-80">
                                <div className="flex justify-between">
                                    <span>Payment:</span>
                                    <span className="uppercase">{paymentType}</span>
                                </div>
                                {paymentType === "cash" && (
                                    <>
                                        <div className="flex justify-between">
                                            <span>Received:</span>
                                            <span>{currencySymbol}{parseFloat(amountReceived).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between font-bold">
                                            <span>Change:</span>
                                            <span>{currencySymbol}{change.toFixed(2)}</span>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="text-center pt-6 space-y-2">
                            <p className="text-xs font-medium">THANK YOU FOR YOUR PURCHASE!</p>
                            <div className="w-full h-8 bg-black"></div>
                        </div>
                    </div>
                    <div className="p-4 bg-gray-100 flex gap-2 no-print">
                        <Button onClick={printInvoice} variant="outline" className="flex-1 gap-2">
                            <Printer className="h-4 w-4" /> Print
                        </Button>
                        <Button onClick={handleClose} className="flex-1 bg-black text-white">
                            Done
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        )
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-white/5 text-white">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-black tracking-tight">COMPLETE SALE</DialogTitle>
                    <DialogDescription className="text-zinc-400">
                        Select payment method and finalize the transaction.
                    </DialogDescription>
                </DialogHeader>

                <div className="py-6 space-y-6">
                    <div className="space-y-4">
                        <Label className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Payment Method</Label>
                        <RadioGroup
                            value={paymentType}
                            onValueChange={setPaymentType}
                            className="grid grid-cols-2 gap-4"
                        >
                            <div>
                                <RadioGroupItem value="cash" id="cash" className="sr-only" />
                                <Label
                                    htmlFor="cash"
                                    className={`flex flex-col items-center justify-between rounded-xl border-2 p-4 transition-all cursor-pointer ${paymentType === "cash" ? "border-blue-600 bg-blue-600/10 text-white" : "border-white/5 bg-white/5 text-zinc-500 hover:bg-white/10"
                                        }`}
                                >
                                    <Banknote className="mb-3 h-6 w-6" />
                                    <span className="text-sm font-bold">CASH</span>
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="card" id="card" className="sr-only" />
                                <Label
                                    htmlFor="card"
                                    className={`flex flex-col items-center justify-between rounded-xl border-2 p-4 transition-all cursor-pointer ${paymentType === "card" ? "border-blue-600 bg-blue-600/10 text-white" : "border-white/5 bg-white/5 text-zinc-500 hover:bg-white/10"
                                        }`}
                                >
                                    <CreditCard className="mb-3 h-6 w-6" />
                                    <span className="text-sm font-bold">CARD</span>
                                </Label>
                            </div>
                        </RadioGroup>
                    </div>

                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                        <div className="flex justify-between items-end">
                            <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Grand Total</span>
                            <span className="text-3xl font-black text-white">{currencySymbol}{total.toFixed(2)}</span>
                        </div>

                        {paymentType === "cash" && (
                            <div className="space-y-4 pt-4 border-t border-white/5">
                                <div className="space-y-2">
                                    <Label htmlFor="amount" className="text-xs font-bold text-zinc-400 uppercase">Amount Received</Label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-zinc-500 font-bold">{currencySymbol}</span>
                                        <Input
                                            id="amount"
                                            type="number"
                                            step="0.01"
                                            placeholder="0.00"
                                            className="pl-8 bg-zinc-900 border-white/10 text-white text-lg font-bold h-12 focus:ring-blue-600"
                                            value={amountReceived}
                                            onChange={(e) => setAmountReceived(e.target.value)}
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-between items-center bg-blue-600/10 p-4 rounded-xl border border-blue-600/20">
                                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Change Return</span>
                                    <span className="text-xl font-black text-blue-400">{currencySymbol}{change.toFixed(2)}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <DialogFooter>
                    <Button
                        className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-lg shadow-xl shadow-blue-500/20"
                        onClick={handleProcessSale}
                        disabled={loading}
                    >
                        {loading ? <Loader2 className="animate-spin mr-2" /> : null}
                        {loading ? "PROCESSING..." : "FINALIZE TRANSACTION"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
