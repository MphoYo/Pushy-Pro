
import React, {createContext, useContext, useState, cloneElement} from 'react'
const Ctx = createContext<{open:boolean,setOpen:(b:boolean)=>void}|null>(null)
export function Dialog({children}:{children:React.ReactNode}){ const [open,setOpen]=useState(false); return <Ctx.Provider value={{open,setOpen}}>{children}</Ctx.Provider> }
export function DialogTrigger({asChild, children}:{asChild?:boolean, children:any}){ const ctx=useContext(Ctx)!; if(asChild && React.isValidElement(children)){ return cloneElement(children, { onClick: (e:any)=>{children.props?.onClick?.(e); ctx.setOpen(true)} }) } return <button onClick={()=>ctx.setOpen(true)}>{children}</button> }
export function DialogContent({children, className}:{children:React.ReactNode, className?:string}){ const ctx=useContext(Ctx)!; if(!ctx.open) return null; return (<div className={"fixed inset-0 z-50 flex items-center justify-center"} onClick={()=>ctx.setOpen(false)}><div className="absolute inset-0 bg-black/40" /><div className={"relative bg-white rounded-2xl max-h-[90vh] overflow-auto p-4 "+(className||'')} onClick={(e)=>e.stopPropagation()}>{children}</div></div>) }
export function DialogHeader({children}:{children:React.ReactNode}){ return <div className="mb-2">{children}</div> }
export function DialogTitle({children}:{children:React.ReactNode}){ return <div className="text-lg font-semibold">{children}</div> }
