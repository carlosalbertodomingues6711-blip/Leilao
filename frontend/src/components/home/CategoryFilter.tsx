import React from 'react';

const categories = [
  { icon: '🚗', label: 'Veículos', count: 72 },
  { icon: '🏍️', label: 'Motocicletas', count: 32 },
  { icon: '🚚', label: 'Caminhões', count: 18 },
  { icon: '🏗️', label: 'Maquinários', count: 12 },
  { icon: '🚜', label: 'Tratores', count: 8 },
  { icon: '🛥️', label: 'Náutica', count: 5 },
];

export const CategoryFilter = () => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
      <div className="flex gap-4 border-b border-gray-100 mb-6">
        <button className="pb-2 border-b-2 border-primary text-primary font-bold text-sm">Pesquisa</button>
        <button className="pb-2 text-muted-foreground font-medium text-sm hover:text-primary transition-colors">Fabricantes</button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <input 
            type="text" 
            placeholder="Digite o modelo, marca, leilão ou lote" 
            className="w-full p-3 pl-10 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <svg className="w-5 h-5 absolute left-3 top-3 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity">
          Pesquisar
        </button>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        {categories.map((cat) => (
          <div key={cat.label} className="flex flex-col items-center p-3 rounded-xl border border-gray-100 hover:border-primary/30 hover:bg-primary/5 cursor-pointer transition-all">
            <span className="text-2xl mb-1">{cat.icon}</span>
            <span className="text-[10px] font-bold text-gray-700 uppercase">{cat.label}</span>
            <span className="text-[10px] text-primary font-bold">{cat.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
