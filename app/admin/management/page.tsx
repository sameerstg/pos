import { getSalesReport } from "@/app/actions/sales"
import { getProducts } from "@/app/actions/products"
import DashboardLayout from "@/app/(dashboard)/layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    TrendingUp,
    CreditCard,
    Banknote,
    Calendar,
    History
} from "lucide-react"
import { TransactionList } from "@/components/admin/TransactionList"
import { getCurrencySymbol } from "@/app/actions/settings"

export default async function ManagementPage() {
    const { sales = [] } = await getSalesReport()
    const { products = [] } = await getProducts()
    const currencySymbol = await getCurrencySymbol()

    // Calculate stats
    const totalRevenue = sales.reduce((sum: number, sale: any) => sum + sale.totalAmount, 0)
    const totalCostOfGoodsSold = sales.reduce((sum: number, sale: any) =>
        sum + (sale.items as any[]).reduce((iSum: number, item: any) => iSum + ((item.product.costPrice || 0) * item.quantity), 0), 0)
    const grossProfit = totalRevenue - totalCostOfGoodsSold

    const totalItemsSold = sales.reduce((sum: number, sale: any) =>
        sum + (sale.items as any[]).reduce((iSum: number, item: any) => iSum + item.quantity, 0), 0)

    const inventoryCost = products.reduce((sum: number, p: any) => sum + ((p.costPrice || 0) * p.stock), 0)
    const inventoryRetail = products.reduce((sum: number, p: any) => sum + (p.price * p.stock), 0)

    return (
        <DashboardLayout>
            <div className="p-8 space-y-8 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tight">BUSINESS OVERVIEW</h1>
                        <p className="text-muted-foreground text-sm">Performance tracking and sales history</p>
                    </div>
                    <div className="text-[10px] bg-white/5 border border-white/5 px-2 py-1 rounded text-zinc-500 uppercase tracking-widest font-bold">
                        Live Feed: Active
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="bg-zinc-900 border-white/5 overflow-hidden relative group hover:border-blue-500/50 transition-colors">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                            <TrendingUp className="h-12 w-12 text-blue-500" />
                        </div>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Total Revenue</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-black text-white">{currencySymbol}{totalRevenue.toFixed(2)}</div>
                            <p className="text-[10px] text-zinc-500 font-bold mt-1">Cost of items: {currencySymbol}{totalCostOfGoodsSold.toFixed(2)}</p>
                        </CardContent>
                    </Card>

                    <Card className="bg-zinc-900 border-white/5 overflow-hidden relative group hover:border-emerald-500/50 transition-colors">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Gross Profit</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-black text-emerald-500">{currencySymbol}{grossProfit.toFixed(2)}</div>
                            <div className="flex items-center gap-1 mt-1">
                                <span className="text-[10px] text-zinc-400">Margin:</span>
                                <span className="text-[10px] text-emerald-500 font-bold">
                                    {totalRevenue > 0 ? ((grossProfit / totalRevenue) * 100).toFixed(1) : 0}%
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-zinc-900 border-white/5 overflow-hidden group hover:border-amber-500/50 transition-colors">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Items Sold</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-black text-white">{totalItemsSold}</div>
                            <p className="text-[10px] text-zinc-500 mt-1">{sales.length} Transactions processed</p>
                        </CardContent>
                    </Card>

                    <Card className="bg-zinc-900 border-white/5 overflow-hidden group hover:border-purple-500/50 transition-colors">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Inventory Value</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-black text-white">
                                {currencySymbol}{inventoryRetail.toFixed(2)}
                            </div>
                            <p className="text-[10px] text-zinc-500 mt-1">Cost basis: {currencySymbol}{inventoryCost.toFixed(2)}</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Transaction History Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white">
                        <History className="h-5 w-5 text-blue-500" />
                        <h2 className="text-lg font-bold">TRANSACTION HISTORY</h2>
                    </div>

                    <TransactionList initialSales={sales} />
                </div>
            </div>
        </DashboardLayout>
    )
}
