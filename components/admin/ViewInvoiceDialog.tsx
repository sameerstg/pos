"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Eye, Printer, X } from "lucide-react"
import { useSettings } from "@/components/providers/settings-provider"

interface ViewInvoiceDialogProps {
    sale: any
}

export function ViewInvoiceDialog({ sale }: ViewInvoiceDialogProps) {
    const [open, setOpen] = useState(false)
    const { currencySymbol } = useSettings()

    const printInvoice = () => {
        const printContent = document.getElementById(`invoice-view-${sale.id}`)
        const windowPrint = window.open('', '', 'left=0,top=0,width=800,height=900,toolbar=0,scrollbars=0,status=0')
        if (windowPrint && printContent) {
            windowPrint.document.write(`
        <html>
          <head>
            <title>Invoice #${sale.id.slice(-8).toUpperCase()}</title>
            <style>
              body { font-family: sans-serif; padding: 20px; color: black; }
              .invoice-card { max-width: 400px; margin: 0 auto; }
              .text-center { text-center: center; }
              .flex { display: flex; }
              .justify-between { justify-content: space-between; }
              .border-y { border-top: 1px dashed #ccc; border-bottom: 1px dashed #ccc; }
              .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
              .space-y-1 > * + * { margin-top: 0.25rem; }
              .space-y-6 > * + * { margin-top: 1.5rem; }
              .text-xs { font-size: 0.75rem; }
              .text-2xl { font-size: 1.5rem; }
              .font-black { font-weight: 900; }
              .uppercase { text-transform: uppercase; }
              .italic { font-style: italic; }
              table { width: 100%; border-collapse: collapse; }
              th { text-align: left; border-bottom: 1px solid #eee; padding-bottom: 8px; }
              td { padding: 8px 0; border-bottom: 1px dashed #eee; }
              .text-right { text-align: right; }
              .font-bold { font-weight: bold; }
            </style>
          </head>
          <body>
            <div class="invoice-card">
              ${printContent.innerHTML}
            </div>
            <script>
              window.onload = function() { window.print(); window.close(); }
            </script>
          </body>
        </html>
      `)
            windowPrint.document.close()
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-blue-500">
                    <Eye className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[450px] bg-zinc-950 border-white/5 text-white p-0 overflow-hidden">
                <div className="max-h-[80vh] overflow-y-auto p-6 custom-scrollbar">
                    <div id={`invoice-view-${sale.id}`} className="bg-white text-black p-8 rounded-lg space-y-6">
                        <div className="text-center space-y-1">
                            <h2 className="text-2xl font-black tracking-tighter uppercase italic">MODERN POS</h2>
                            <p className="text-[10px] text-gray-500">123 Business Avenue, Tech City</p>
                        </div>

                        <div className="border-y border-dashed py-4 space-y-1 text-xs">
                            <div className="flex justify-between">
                                <span>Date:</span>
                                <span>{new Date(sale.createdAt).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Invoice #:</span>
                                <span className="font-mono">{sale.id.slice(-8).toUpperCase()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Payment:</span>
                                <span className="uppercase font-bold">{sale.paymentType}</span>
                            </div>
                        </div>

                        <table className="w-full text-xs">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left pb-2">Item</th>
                                    <th className="text-center pb-2">Qty</th>
                                    <th className="text-right pb-2">Price</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-dashed text-gray-700">
                                {sale.items.map((item: any) => (
                                    <tr key={item.id}>
                                        <td className="py-2">{item.product.name}</td>
                                        <td className="py-2 text-center">{item.quantity}</td>
                                        <td className="py-2 text-right">{currencySymbol}{(item.price * item.quantity).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="border-t border-dashed pt-4">
                            <div className="flex justify-between text-lg font-bold">
                                <span>TOTAL</span>
                                <span>{currencySymbol}{sale.totalAmount.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="text-center pt-4">
                            <p className="text-[10px] text-gray-400">Thank you for your business!</p>
                        </div>
                    </div>
                </div>
                <div className="p-4 bg-zinc-900 flex gap-2 border-t border-white/5">
                    <Button onClick={printInvoice} variant="secondary" className="flex-1 gap-2">
                        <Printer className="h-4 w-4" /> Print Invoice
                    </Button>
                    <Button onClick={() => setOpen(false)} variant="ghost" className="flex-1">
                        Close
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
