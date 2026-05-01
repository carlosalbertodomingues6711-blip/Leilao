"use client";

import React, { useState } from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { Lock, Mail, ArrowRight, ShieldCheck, User } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("E-mail ou senha incorretos. Por favor, tente novamente.");
      setLoading(false);
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow flex items-center justify-center px-4 py-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl border border-gray-50"
        >
          <div className="text-center space-y-2 mb-10">
             <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-2xl mb-4">
                <Lock className="w-8 h-8 text-[#00a859]" />
             </div>
             <h1 className="text-2xl font-black text-gray-900 uppercase italic tracking-tighter">Acesse sua Conta</h1>
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Painel do Arrematante Landrini</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-500 p-4 rounded-xl text-[10px] font-bold uppercase text-center border border-red-100">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">E-mail</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#00a859] transition-colors">
                   <Mail className="w-4 h-4" />
                </div>
                <input 
                  type="email" 
                  required
                  className="w-full bg-gray-50 border border-gray-100 py-3.5 pl-12 pr-4 rounded-xl text-xs font-bold outline-none focus:border-[#00a859] focus:bg-white transition-all"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Senha</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#00a859] transition-colors">
                   <Lock className="w-4 h-4" />
                </div>
                <input 
                  type="password" 
                  required
                  className="w-full bg-gray-50 border border-gray-100 py-3.5 pl-12 pr-4 rounded-xl text-xs font-bold outline-none focus:border-[#00a859] focus:bg-white transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-between items-center px-1">
               <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-[#00a859] focus:ring-[#00a859]" />
                  <span className="text-[9px] font-black text-gray-400 uppercase">Lembrar</span>
               </label>
               <button type="button" className="text-[9px] font-black text-[#00a859] uppercase hover:underline">Esqueci a senha</button>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-[#00a859] text-white py-4 rounded-2xl font-black uppercase text-xs shadow-xl shadow-green-100 hover:bg-black transition-all flex items-center justify-center gap-3 group"
            >
              {loading ? "Verificando..." : "Entrar Agora"}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Novo por aqui? <a href="/registro" className="text-[#00a859] hover:underline">Criar conta grátis</a>
            </p>
          </form>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
