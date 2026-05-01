"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, Phone, FileText, ChevronRight, ShieldCheck, ArrowRight } from 'lucide-react';

export function RegisterForm() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    phone: '',
    document_cpf: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:3001/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Erro ao realizar cadastro');
      }

      router.push('/login?registered=true');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, icon: Icon, type, name, placeholder }: any) => (
    <div className="space-y-1.5">
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#00a859] transition-colors">
           <Icon className="w-4 h-4" />
        </div>
        <input 
          type={type}
          name={name}
          placeholder={placeholder}
          required
          className="w-full bg-gray-50 border border-gray-100 py-3.5 pl-12 pr-4 rounded-xl text-xs font-bold outline-none focus:border-[#00a859] focus:bg-white transition-all"
          onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
        />
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-[2.5rem] p-10 shadow-2xl border border-gray-50">
      <div className="text-center space-y-2 mb-10">
         <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-2xl mb-4">
            <ShieldCheck className="w-8 h-8 text-[#00a859]" />
         </div>
         <h1 className="text-2xl font-black text-gray-900 uppercase italic tracking-tighter">Criar Conta</h1>
         <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Acesse os melhores leilões do Brasil</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <InputField label="Nome Completo" icon={User} type="text" name="full_name" placeholder="Ex: João Silva" />
        <InputField label="E-mail" icon={Mail} type="email" name="email" placeholder="seu@email.com" />
        
        <div className="grid grid-cols-2 gap-4">
           <InputField label="CPF" icon={FileText} type="text" name="document_cpf" placeholder="000.000.000-00" />
           <InputField label="Telefone" icon={Phone} type="text" name="phone" placeholder="(00) 00000-0000" />
        </div>

        <InputField label="Senha" icon={Lock} type="password" name="password" placeholder="••••••••" />

        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-xl text-[10px] font-bold uppercase text-center border border-red-100">
             {error}
          </div>
        )}

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-[#00a859] text-white py-4 rounded-2xl font-black uppercase text-xs shadow-xl shadow-green-100 hover:bg-black transition-all flex items-center justify-center gap-2 group"
        >
          {loading ? 'Processando...' : 'Finalizar Cadastro'}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
           Já tem uma conta? <a href="/login" className="text-[#00a859] hover:underline">Fazer Login</a>
        </p>
      </form>
    </div>
  );
}
