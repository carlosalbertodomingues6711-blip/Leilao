"use client";

import React from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Gavel, ShieldCheck, CreditCard, CheckCircle, ArrowRight } from "lucide-react";

export default function ComoFuncionaPage() {
  const steps = [
    { title: "Faça seu Cadastro", desc: "Preencha seus dados e envie os documentos necessários para habilitação.", icon: ShieldCheck },
    { title: "Escolha seu Lote", desc: "Navegue pela nossa vitrine e encontre as melhores oportunidades do mercado.", icon: Gavel },
    { title: "Dê seu Lance", desc: "Participe em tempo real com lances manuais ou programe seus robôs de lance.", icon: CheckCircle },
    { title: "Arremate e Pague", desc: "Após vencer, realize o pagamento via TED ou PIX para liberar o veículo.", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-[#004d26] py-24 text-center px-4">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto space-y-6">
              <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">Como Funciona o Leilão</h1>
              <p className="text-white/60 text-sm font-bold uppercase tracking-widest max-w-2xl mx-auto">
                 Transparência e tecnologia para você arrematar o seu veículo com segurança e facilidade.
              </p>
           </motion.div>
        </section>

        {/* Steps Grid */}
        <section className="py-24 container mx-auto px-4 max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {steps.map((step, i) => (
                 <div key={i} className="relative group">
                    <div className="w-20 h-20 bg-[#f8f9fa] rounded-3xl flex items-center justify-center mb-8 group-hover:bg-[#00a859] transition-all group-hover:scale-110 shadow-sm group-hover:shadow-xl">
                       <step.icon className="w-8 h-8 text-gray-400 group-hover:text-white" />
                    </div>
                    <div className="space-y-4">
                       <h3 className="text-xl font-black text-gray-800 uppercase tracking-tight italic">
                          <span className="text-[#00a859] mr-2">0{i+1}.</span> {step.title}
                       </h3>
                       <p className="text-xs font-bold text-gray-400 uppercase leading-relaxed tracking-wider">
                          {step.desc}
                       </p>
                    </div>
                    {i < 3 && (
                       <div className="hidden md:block absolute top-10 -right-6 text-gray-100">
                          <ArrowRight className="w-8 h-8" />
                       </div>
                    )}
                 </div>
              ))}
           </div>
        </section>

        {/* FAQ CTA */}
        <section className="bg-gray-50 py-20">
           <div className="container mx-auto px-4 max-w-4xl text-center space-y-8">
              <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">Ainda tem dúvidas?</h2>
              <p className="text-gray-500 font-medium">Nossa equipe de suporte está pronta para te ajudar em todas as etapas do processo.</p>
              <button className="bg-[#00a859] text-white px-12 py-5 rounded-2xl font-black uppercase text-xs shadow-xl shadow-green-100 hover:bg-[#008f4c] transition-all">
                 Falar com Consultor no WhatsApp
              </button>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
