
import React from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import Button from '@/components/ui/button'
import { Trash2 } from 'lucide-react'

export type CartItem = { id: string; name: string; price: number; img: string; qty: number }

export default function CartDrawer({ open, onOpenChange, items, inc, dec, rm }:{ open:boolean; onOpenChange:(b:boolean)=>void; items:CartItem[]; inc:(id:string)=>void; dec:(id:string)=>void; rm:(id:string)=>void; }){
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0)
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md overflow-auto">
        <SheetHeader><SheetTitle>Your Cart</SheetTitle></SheetHeader>
        <div className="mt-6 space-y-4">
          {items.length===0 && <p className="text-sm text-neutral-500">Your cart is empty.</p>}
          {items.map(it => (
            <div key={it.id} className="flex gap-4 items-center border rounded-xl p-3">
              <img src={it.img} className="h-20 w-16 object-cover rounded-lg" />
              <div className="flex-1">
                <div className="font-medium">{it.name}</div>
                <div className="text-sm text-neutral-500">R {it.price.toLocaleString()}</div>
                <div className="flex items-center gap-2 mt-2">
                  <Button size="sm" variant="outline" onClick={()=>dec(it.id)}>-</Button>
                  <span className="text-sm">{it.qty}</span>
                  <Button size="sm" variant="outline" onClick={()=>inc(it.id)}>+</Button>
                </div>
              </div>
              <Button variant="ghost" onClick={()=>rm(it.id)}><Trash2 className="h-5 w-5"/></Button>
            </div>
          ))}
        </div>
        <div className="mt-6 border-t pt-4">
          <div className="flex items-center justify-between text-lg font-semibold"><span>Subtotal</span><span>R {subtotal.toLocaleString()}</span></div>
          <Button className="w-full mt-4">Checkout</Button>
          <p className="text-xs text-neutral-500 mt-2">Demo only — connect PayFast/Yoco/Stripe later.</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}
