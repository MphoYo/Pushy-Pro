
import React, { useState } from 'react'
import Button from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'
export default function DressViewer({ photos }:{photos:string[]}){
  const [idx, setIdx] = useState(0)
  const next = ()=> setIdx(i=> (i+1)%photos.length)
  const prev = ()=> setIdx(i=> (i-1+photos.length)%photos.length)
  return (
    <div className="relative">
      <img src={photos[idx]} alt="dress" className="w-full h-[28rem] md:h-[34rem] object-cover rounded-2xl" />
      <Button variant="ghost" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full" onClick={prev}><ChevronLeft className="h-6 w-6"/></Button>
      <Button variant="ghost" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full" onClick={next}><ChevronRight className="h-6 w-6"/></Button>
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1">
        {photos.map((_,i)=>(<span key={i} className={`h-1.5 w-6 rounded-full ${i===idx?'bg-black':'bg-black/30'}`}></span>))}
      </div>
    </div>
  )
}
