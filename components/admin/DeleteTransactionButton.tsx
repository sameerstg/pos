"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Trash2, Loader2 } from "lucide-react"
import { deleteSale } from "@/app/actions/sales"
import { toast } from "sonner"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

export function DeleteTransactionButton({ saleId }: { saleId: string }) {
    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)

    const handleDelete = async () => {
        setLoading(true)
        try {
            const result = await deleteSale(saleId)
            if (result.success) {
                toast.success("Transaction deleted and stock reversed")
                setOpen(false)
            } else {
                toast.error(result.error || "Failed to delete transaction")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-destructive hover:bg-destructive/10">
                    <Trash2 className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-zinc-950 border-white/5 text-white">
                <DialogHeader>
                    <DialogTitle>Delete Transaction?</DialogTitle>
                    <DialogDescription className="text-zinc-400">
                        This will permanently remove the transaction and add the item quantities back into your inventory stock. This action cannot be undone.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="gap-2 sm:gap-0 mt-4">
                    <Button variant="ghost" onClick={() => setOpen(false)} disabled={loading} className="text-zinc-400 hover:text-white hover:bg-white/5">
                        Cancel
                    </Button>
                    <Button variant="destructive" onClick={handleDelete} disabled={loading} className="font-bold">
                        {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                        {loading ? "Deleting..." : "Confirm Delete"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
