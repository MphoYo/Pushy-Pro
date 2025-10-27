
import React, { useMemo, useState } from 'react'
import Header, { Page } from '@/components/Header'
import Footer from '@/components/Footer'
import Home from '@/pages/Home'
import Shop from '@/pages/Shop'
import Lookbook from '@/pages/Lookbook'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import CartDrawer, { CartItem } from '@/components/CartDrawer'
import { Product } from '@/data/products'

export default function App(){
  const [page,setPage] = useState<Page>('Home')
  const [openNav,setOpenNav] = useState(false)
  const [cartOpen,setCartOpen] = useState(false)
  const [cart,setCart] = useState<CartItem[]>([])

  const cartCount = useMemo(()=> cart.reduce((n,i)=>n+i.qty,0), [cart])

  function addToCart(p: Product){
    const img = p.photos?.[0] ?? 'https://picsum.photos/seed/pushy/600/800'
    setCart(prev => {
      const idx = prev.findIndex(i=> i.id===p.id)
      if(idx>=0){ const copy=[...prev]; copy[idx]={...copy[idx], qty:copy[idx].qty+1}; return copy }
      return [...prev, { id:p.id, name:p.name, price:p.price, img, qty:1 }]
    })
    setCartOpen(true)
  }
  const inc=(id:string)=> setCart(prev=> prev.map(i=> i.id===id?{...i, qty:i.qty+1}:i))
  const dec=(id:string)=> setCart(prev=> prev.map(i=> i.id===id?{...i, qty:Math.max(1,i.qty-1)}:i))
  const rm=(id:string)=> setCart(prev=> prev.filter(i=> i.id!==id))

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800">
      <Header page={page} setPage={setPage} setOpenNav={setOpenNav} cartCount={cartCount} setCartOpen={setCartOpen} />
      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-24">
        {page==='Home' && <Home goShop={()=>setPage('Shop')} />}
        {page==='Shop' && <Shop addToCart={addToCart} />}
        {page==='Lookbook' && <Lookbook />}
        {page==='About' && <About />}
        {page==='Contact' && <Contact />}
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} items={cart} inc={inc} dec={dec} rm={rm} />
    </div>
  )
}
