"use client";

import React from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShieldCheck, Award, Users, Globe } from "lucide-react";

export default function SobreNosPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-primary py-24 text-center text-white">
           <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Sobre Nós</h1>
           <p className="text-accent font-black uppercase tracking-[0.3em] text-[10px] mt-4">Transparência e Liderança em Leilões Online</p>
        </section>

        <section className="py-24 container mx-auto px-4 max-w-4xl">
           <div className="space-y-12 text-center">
              <div className="space-y-6">
                 <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">Quem somos</h2>
                 <p className="text-lg text-gray-600 leading-relaxed font-medium">
                    A Auto Landrini nasceu com a missão de democratizar o acesso a veículos retomados por instituições financeiras. Com mais de 15 anos de experiência no mercado automotivo, nos tornamos referência em segurança e agilidade nos processos de arremate.
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
                 {[
                   { icon: ShieldCheck, title: "100% Seguro", desc: "Processos auditados e transparentes." },
                   { icon: Award, title: "Referência", desc: "Líder em veículos retomados." },
                   { icon: Users, title: "Suporte Total", desc: "Equipe dedicada ao cliente." }
                 ].map((item, i) => (
                   <div key={i} className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100">
                      <item.icon className="w-10 h-10 text-primary mx-auto mb-6" />
                      <h4 className="text-xs font-black uppercase tracking-widest text-gray-800 mb-2">{item.title}</h4>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">{item.desc}</p>
                   </div>
                 ))}
              </div>

              <div className="pt-24 space-y-8">
                 <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">Nossa Missão</h2>
                 <p className="text-gray-500 leading-relaxed font-bold uppercase text-xs">
                    Proporcionar a melhor experiência de compra para investidores e consumidores finais, garantindo que cada leilão seja uma oportunidade real de economia e bons negócios, pautados pela ética e conformidade jurídica.
                 </p>
              </div>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
