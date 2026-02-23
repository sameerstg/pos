import { getProducts } from "@/app/actions/products"
import { ProductGrid } from "@/components/pos/ProductGrid"
import { CartSidebar } from "@/components/pos/CartSidebar"
import DashboardLayout from "./(dashboard)/layout"

export default async function POSPage() {
  const { products = [] } = await getProducts()

  return (
    <DashboardLayout>
      <div className="flex h-full">
        {/* Main Content */}
        <div className="flex-1 p-6 overflow-hidden flex flex-col space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight">POINT OF SALE</h1>
              <p className="text-muted-foreground text-sm">Select products to add to current sale</p>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            <ProductGrid initialProducts={products} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-96 min-w-[384px]">
          <CartSidebar />
        </div>
      </div>
    </DashboardLayout>
  )
}
