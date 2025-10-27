import React from "react";
import { BRAND } from "@/brand";
// FIX: default import (no curly braces)
import Button from "@/components/ui/button";


export default function Home() {
  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-b from-pink-100 via-white to-pink-50 text-center py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <img
            src="/pushypro-logo.png"
            alt="Pushy Pro Logo"
            className="h-28 w-auto mx-auto drop-shadow-md"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            {BRAND.name}
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Custom-made fashion for women & men • Delivering Nationwide
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <a
              href="https://wa.me/27725469892"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl font-medium transition border select-none
               bg-pink-600 hover:bg-pink-700 text-white border-black px-6 py-3 shadow-lg"
            >
               Book via WhatsApp
            </a>

            <a
              href="https://instagram.com/pushy.pro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl font-medium transition border select-none
               bg-black hover:bg-gray-800 text-white border-black px-6 py-3 shadow-lg"
            >
              Follow us on Instagram
            </a>
          </div>

        </div>
      </section>

      {/* BUSINESS INFO */}
      <section className="max-w-4xl mx-auto text-center mt-12 space-y-4 px-4">
        <h2 className="text-2xl font-semibold text-gray-800">
          Welcome to Pushy Pro (Pty Ltd)
        </h2>
        <p className="text-gray-700 leading-relaxed">
          <strong>Open 24 hours • Apparel & Clothing</strong>
          <br />
          We design <strong>women’s and men’s fashion</strong>. You can choose
          from our catalogue or suggest your own design and we’ll customise it
          just for you.
        </p>
        <p className="text-gray-700 italic">
          <strong>Note:</strong> Your order is only valid after a{" "}
          <strong>50% deposit</strong>. It’s advisable to deposit as early as
          possible (7–14 days before) to avoid unnecessary pressure.
          <br />
          Please book your appointment in advance —{" "}
          <strong>no walk-ins accepted.</strong>
        </p>
        <p className="text-gray-700">
          For faster communication please call{" "}
          <a
            href="tel:+27725469892"
            className="text-pink-600 font-semibold hover:underline"
          >
            072 546 9892
          </a>
          <br />
          Follow us on Instagram{" "}
          <a
            href="https://instagram.com/pushy.pro"
            target="_blank"
            rel="noreferrer"
            className="text-pink-600 font-semibold hover:underline"
          >
            @pushy.pro
          </a>
        </p>
        <p className="text-gray-700">
          Matanzhe Street, Thohoyandou, Limpopo 0950
          <br />
          (Street after Jerusalem House 3)
        </p>
      </section>

      {/* SOCIAL & FOOTER INFO */}
      <section className="max-w-4xl mx-auto text-center mt-10 mb-20 px-4 space-y-3 text-gray-700">
        
        <p className="text-sm text-gray-500">
          Business Account • WhatsApp Business • Joined January 2020
        </p>
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Pushy Pro (Pty Ltd) • Thohoyandou, LP, South Africa
        </p>
      </section>
    </main>
  );
}
