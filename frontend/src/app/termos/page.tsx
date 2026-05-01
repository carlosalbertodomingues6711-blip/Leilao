"use client";

import React from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FileText, ShieldCheck, Scale, Gavel } from "lucide-react";

export default function TermosPage() {
  const sections = [
    {
      title: "1. Da habilitação",
      content: "Para participar dos leilões, o interessado deverá realizar o cadastro completo no site, fornecendo documentos válidos e aceitando os termos de uso. A conta será liberada após análise da equipe administrativa.",
      icon: ShieldCheck
    },
    {
      title: "2. Dos Lances",
      content: "Todos os lances registrados no sistema são irrevogáveis e irretratáveis. Ao dar um lance, o usuário assume o compromisso de compra caso seja o vencedor.",
      icon: Gavel
    },
    {
      title: "3. Taxas e Comissões",
      content: "Sobre o valor do arremate, incidirão 5% de comissão do leiloeiro e taxa administrativa conforme descrito na página de cada lote. O não pagamento resultará em multa de 20%.",
      icon: Scale
    },
    {
      title: "4. Entrega e Retirada",
      content: "Após a confirmação do pagamento, o usuário terá o prazo estabelecido em edital para retirar o veículo do pátio, portando a documentação necessária fornecida pela leiloaria.",
      icon: FileText
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-grow py-24">
        <div className="container mx-auto px-4 max-w-5xl">
           <div className="text-center mb-20">
              <h1 className="text-4xl md:text-6xl font-black text-primary uppercase tracking-tighter">Termos e Condições</h1>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mt-4">Regulamento Oficial dos Leilões Auto Landrini</p>
           </div>

           <div className="space-y-10">
              {sections.map((section, i) => (
                 <div key={i} className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                       <section.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                       <h3 className="text-xl font-black text-gray-800 uppercase tracking-tighter mb-4">{section.title}</h3>
                       <p className="text-sm text-gray-500 leading-relaxed font-bold uppercase">{section.content}</p>
                    </div>
                 </div>
              ))}
           </div>

           <div className="mt-20 p-10 bg-primary/5 rounded-[2.5rem] border border-primary/10 text-center">
              <p className="text-xs font-black text-primary uppercase leading-relaxed">
                 Ao utilizar nossa plataforma, você declara estar de acordo com todas as regras aqui estabelecidas. Em caso de dúvidas, entre em contato com nossa assessoria jurídica antes de dar lances.
              </p>
           </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
