
import React, {createContext, useContext} from 'react'
const Ctx = createContext<{open:boolean, onOpenChange:(b:boolean)=>void}|null>(null)
export function Sheet({open, onOpenChange, children}:{open:boolean; onOpenChange:(b:boolean)=>void; children:React.ReactNode}){ return <Ctx.Provider value={{open, onOpenChange}}>{children}</Ctx.Provider> }
export function SheetContent({side='right', className, children}:{side?:'right'|'left'; className?:string; children:React.ReactNode}){
  const ctx=useContext(Ctx)!; if(!ctx.open) return null; const sideClass = side==='right' ? 'right-0' : 'left-0'
  return (<div className="fixed inset-0 z-50" onClick={()=>ctx.onOpenChange(false)}><div className="absolute inset-0 bg-black/40" /><div className={`absolute top-0 ${sideClass} h-full w-full sm:max-w-md bg-white p-4 overflow-auto ${className||''}`} onClick={(e)=>e.stopPropagation()}>{children}</div></div>)
}
export function SheetHeader({children}:{children:React.ReactNode}){ return <div className="mb-2">{children}</div> }
export function SheetTitle({children}:{children:React.ReactNode}){ return <div className="text-lg font-semibold">{children}</div> }
