"use client"

import { useState } from "react"
import { useSettings } from "@/components/providers/settings-provider"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from "lucide-react"
import { DeleteTransactionButton } from "@/components/admin/DeleteTransactionButton"
import { ViewInvoiceDialog } from "@/components/admin/ViewInvoiceDialog"
import { EditTransactionDialog } from "@/components/admin/EditTransactionDialog"

interface TransactionListProps {
    initialSales: any[]
}

export function TransactionList({ initialSales }: TransactionListProps) {
    const [searchTerm, setSearchTerm] = useState("")
    const { currencySymbol } = useSettings()

    const filteredSales = initialSales.filter((sale) => {
        const saleIdMatch = sale.id.toLowerCase().includes(searchTerm.toLowerCase())
        const amountMatch = sale.totalAmount.toString().includes(searchTerm)
        const paymentMatch = sale.paymentType.toLowerCase().includes(searchTerm.toLowerCase())

        // Check item names
        const itemsMatch = sale.items.some((item: any) =>
            item.product.name.toLowerCase().includes(searchTerm.toLowerCase())
        )

        return saleIdMatch || amountMatch || paymentMatch || itemsMatch
    })

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                    <Input
                        placeholder="Search by ID, product, amount, or payment method..."
                        className="pl-9 bg-zinc-950 border-white/10 text-white"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm("")}
                            className="absolute right-3 top-2.5 text-zinc-500 hover:text-white"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>
                <div className="text-xs font-medium text-zinc-500 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                    Showing <span className="text-white">{filteredSales.length}</span> of {initialSales.length} transactions
                </div>
            </div>

            <div className="rounded-xl border border-white/5 overflow-hidden">
                <Table>
                    <TableHeader className="bg-white/5">
                        <TableRow className="border-white/5 hover:bg-transparent">
                            <TableHead className="text-zinc-500 font-bold uppercase text-[10px]">ID</TableHead>
                            <TableHead className="text-zinc-500 font-bold uppercase text-[10px]">Date</TableHead>
                            <TableHead className="text-zinc-500 font-bold uppercase text-[10px]">Amount</TableHead>
                            <TableHead className="text-zinc-500 font-bold uppercase text-[10px]">Method</TableHead>
                            <TableHead className="text-zinc-500 font-bold uppercase text-[10px]">Items</TableHead>
                            <TableHead className="text-zinc-500 font-bold uppercase text-[10px] text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody className="bg-zinc-950/50">
                        {filteredSales.map((sale) => (
                            <TableRow key={sale.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                                <TableCell className="font-mono text-zinc-400 text-xs">#{sale.id.slice(-6).toUpperCase()}</TableCell>
                                <TableCell className="text-zinc-300 text-xs">{new Date(sale.createdAt).toLocaleString()}</TableCell>
                                <TableCell className="font-bold text-white text-xs">{currencySymbol}{sale.totalAmount.toFixed(2)}</TableCell>
                                <TableCell>
                                    <Badge variant="outline" className={`text-[10px] uppercase ${sale.paymentType === "cash" ? "border-emerald-500/50 text-emerald-500" : "border-blue-500/50 text-blue-500"}`}>
                                        {sale.paymentType}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-zinc-400 text-xs text-nowrap">
                                    {sale.items.length} items
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-1">
                                        <ViewInvoiceDialog sale={sale} />
                                        <EditTransactionDialog sale={sale} />
                                        <DeleteTransactionButton saleId={sale.id} />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {filteredSales.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-20 text-zinc-500 text-xs italic">
                                    {searchTerm ? "No transactions match your search" : "No transactions recorded yet"}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
