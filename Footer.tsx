
import React from 'react'
import { BRAND } from '@/brand'
export default function Footer(){
  return (
    <footer className="border-t mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-neutral-600">© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</div>
        <div className="text-xs text-neutral-500">Site crafted by HuForge • 2025 Model</div>
      </div>
    </footer>
  )
}
