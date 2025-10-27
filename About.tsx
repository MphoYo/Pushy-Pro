import React from "react";
import { BRAND } from "@/brand";

export default function About() {
  return (
    <section className="pt-10 grid md:grid-cols-2 gap-10 items-start">
  
      <img
        src="/images/pro_1.jpg"
        className="rounded-3xl object-cover h-[28rem] w-full"
        alt="Pushy Pro Studio"
      />

      <div>
        <h2 className="text-3xl font-bold">About {BRAND.name}</h2>
        <p className="text-neutral-600 mt-3 max-w-prose">
          Pushy Pro designs and manufactures custom garments for moments that
          matter — from graduations to weddings. We pride ourselves on precise
          measurements, quality fabrics and quick delivery.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {[
            "Custom patterns",
            "Hand finishing",
            "Premium fabrics",
            "Fitting sessions",
          ].map((t) => (
            <div key={t} className="border rounded-2xl p-4 text-sm">
              {t}
            </div>
          ))}
        </div>

        {/* 👇🏽 Added your business details */}
        <section className="max-w-4xl mx-auto text-left mt-10 px-4 space-y-5">
          <h2 className="text-2xl font-semibold text-gray-800">
            About Pushy Pro (Pty Ltd)
          </h2>

          <p className="text-gray-700 leading-relaxed">
            Pushy Pro is a fashion and apparel brand based in Thohoyandou that
            specialises in custom-made clothing for both men and women. Our
            studio is open 24 hours to serve our clients conveniently.
          </p>

          <ul className="list-disc ml-6 text-gray-700 space-y-2">
            <li>Design women’s and men’s fashion for all occasions.</li>
            <li>
              Clients can choose from our catalogue or bring their own design
              ideas.
            </li>
            <li>Each order is customised and crafted with premium care.</li>
          </ul>

          <p className="text-gray-700 italic">
            <strong>Important:</strong> Orders require a 50% deposit for
            confirmation. Deposits should be made 7–14 days in advance to avoid
            delays or pressure. Book appointments only —{" "}
            <strong>no walk-ins</strong>.
          </p>

          <p className="text-gray-700">
            <strong>Contact us:</strong> 072 546 9892 (WhatsApp Business) or
            visit us at Madanzhe Street, Thohoyandou, LP 0950. <br />
            Follow us on Instagram{" "}
            <a
              href="https://instagram.com/pushy.pro"
              className="text-pink-600 hover:underline"
            >
              @pushy.pro
            </a>{" "}
            | Facebook 
          </p>

          <p className="text-gray-600 text-sm">
            Business Account • Joined January 2020 • Pushy Pro (Pty Ltd)
          </p>
        </section>
      </div>
    </section>
  );
}
