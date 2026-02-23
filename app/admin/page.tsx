import { getProducts } from "@/app/actions/products"
import DashboardLayout from "../(dashboard)/layout"
import { InventoryTable } from "@/components/admin/InventoryTable"
import { AddProductDialog } from "@/components/admin/AddProductDialog"

export default async function AdminPage() {
    const { products = [] } = await getProducts()

    return (
        <DashboardLayout>
            <div className="p-8 space-y-8 max-w-6xl mx-auto h-full overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tight">INVENTORY</h1>
                        <p className="text-muted-foreground">Manage your products and track stock levels</p>
                    </div>
                    <AddProductDialog />
                </div>

                <div className="bg-secondary/10 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
                    <InventoryTable products={products} />
                </div>
            </div>
        </DashboardLayout>
    )
}
