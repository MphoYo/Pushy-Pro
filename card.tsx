
import React from 'react'
export function Card({children, className}:{children:React.ReactNode, className?:string}) { return <div className={"bg-white border rounded-2xl "+(className||'')}>{children}</div> }
export function CardHeader({children, className}:{children:React.ReactNode, className?:string}) { return <div className={className}>{children}</div> }
export function CardContent({children, className}:{children:React.ReactNode, className?:string}) { return <div className={"px-4 pb-4 "+(className||'')}>{children}</div> }
export function CardFooter({children, className}:{children:React.ReactNode, className?:string}) { return <div className={"px-4 pb-4 flex items-center justify-between "+(className||'')}>{children}</div> }
export function CardTitle({children, className}:{children:React.ReactNode, className?:string}) { return <div className={"font-semibold "+(className||'')}>{children}</div> }
