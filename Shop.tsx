
import React, { useState } from 'react'
import { products, Product } from '@/data/products'
import DressViewer from '@/components/DressViewer'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import Button from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import Input from '@/components/ui/input'

export default function Shop({ addToCart }:{addToCart:(p:Product)=>void}){
  const [query,setQuery] = useState('')
  const shown = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <section className="pt-10">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-bold">Shop</h2>
          <p className="text-neutral-600">Tap a dress to open a full viewer and browse all sides with the NEXT arrow.</p>
        </div>
        <Input placeholder="Search dresses..." value={query} onChange={e=>setQuery(e.target.value)} className="max-w-xs" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map(p => (
          <Card key={p.id} className="overflow-hidden rounded-2xl">
            <CardHeader className="p-0">
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer"><DressViewer photos={p.photos}/></div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <DialogHeader><DialogTitle>{p.name}</DialogTitle></DialogHeader>
                  <DressViewer photos={p.photos}/>
                  {p.accent && <p className="text-neutral-600 mt-2">{p.accent}</p>}
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="pt-4">
              <CardTitle className="text-lg">{p.name}</CardTitle>
              {p.accent && <p className="text-sm text-neutral-500">{p.accent}</p>}
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              {/* <div className="font-semibold">R {p.price.toLocaleString()}</div> */}
              <Button onClick={()=>addToCart(p)}>Add to cart</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}
