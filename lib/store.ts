import { create } from 'zustand'

export interface CartItem {
    id: string
    name: string
    price: number
    quantity: number
    stock: number
}

interface POSStore {
    cart: CartItem[]
    addToCart: (product: any) => void
    removeFromCart: (productId: string) => void
    updateQuantity: (productId: string, quantity: number) => void
    clearCart: () => void
    total: number
}

export const usePOSStore = create<POSStore>((set, get) => ({
    cart: [],
    total: 0,
    addToCart: (product) => {
        if (product.stock <= 0) return
        const { cart } = get()
        const existingItem = cart.find((item) => item.id === product.id)

        if (existingItem) {
            if (existingItem.quantity >= product.stock) return
            const updatedCart = cart.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            )
            set({
                cart: updatedCart,
                total: updatedCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
            })
        } else {
            const updatedCart = [...cart, { ...product, quantity: 1 }]
            set({
                cart: updatedCart,
                total: updatedCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
            })
        }
    },
    removeFromCart: (productId) => {
        const updatedCart = get().cart.filter((item) => item.id !== productId)
        set({
            cart: updatedCart,
            total: updatedCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
        })
    },
    updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
            get().removeFromCart(productId)
            return
        }
        const updatedCart = get().cart.map((item) =>
            item.id === productId ? { ...item, quantity } : item
        )
        set({
            cart: updatedCart,
            total: updatedCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
        })
    },
    clearCart: () => set({ cart: [], total: 0 }),
}))
