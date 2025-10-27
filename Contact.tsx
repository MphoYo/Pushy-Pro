
import React from 'react'
import { BRAND } from '@/brand'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import Textarea from '@/components/ui/textarea'
import { Instagram, Mail, Phone } from 'lucide-react'
export default function Contact(){
  return (<section className="pt-10 max-w-3xl"><h2 className="text-3xl font-bold mb-2">Contact</h2><p className="text-neutral-600 mb-6">Bookings, fittings or custom requests — we’d love to hear from you.</p><div className="grid md:grid-cols-3 gap-4 mb-6"><div className="border rounded-2xl p-4 text-sm"><Mail className="inline h-4 w-4 mr-2"/>{BRAND.email}</div><div className="border rounded-2xl p-4 text-sm"><Phone className="inline h-4 w-4 mr-2"/>{BRAND.phone1}</div><div className="border rounded-2xl p-4 text-sm"><Phone className="inline h-4 w-4 mr-2"/>{BRAND.phone2}</div></div><form className="grid gap-4"><div className="grid md:grid-cols-2 gap-4"><Input placeholder="Your name" required /><Input type="email" placeholder="Email" required /></div><Input placeholder="Subject" /><Textarea placeholder="Tell us about your event, date and style preferences…" className="min-h-40" /><div className="flex gap-3"><Button type="button">Send enquiry</Button><a href={BRAND.whatsapp} target="_blank" className="inline-flex"><Button variant="outline">WhatsApp</Button></a><a href={BRAND.instagram} target="_blank" className="inline-flex"><Button variant="outline"><Instagram className="h-4 w-4 mr-2"/> Instagram</Button></a></div></form></section>)
}
