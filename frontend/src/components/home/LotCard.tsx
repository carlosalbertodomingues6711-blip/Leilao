import React from 'react';

interface LotCardProps {
  image: string;
  title: string;
  openingDate: string;
  closingDate: string;
  countdown: string;
  currentBid: string;
}

export const LotCard: React.FC<LotCardProps> = ({
  image,
  title,
  openingDate,
  closingDate,
  countdown,
  currentBid,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-md transition-shadow group">
      {/* Imagem do Lote */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute top-2 left-2 bg-primary/90 text-white text-[10px] font-bold px-2 py-1 rounded">
          Lote em andamento
        </div>
        <div className="absolute top-2 right-2 bg-white/90 p-1 rounded-full shadow-sm">
           <div className="w-6 h-6 flex items-center justify-center text-primary">
              <svg fill="currentColor" viewBox="0 0 20 20" className="w-4 h-4"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"></path></svg>
           </div>
        </div>
      </div>

      {/* Informações do Lote */}
      <div className="p-4 space-y-3">
        <h3 className="font-bold text-gray-800 line-clamp-1 uppercase text-sm">{title}</h3>
        
        <div className="grid grid-cols-2 gap-2 text-[10px] text-muted-foreground border-b border-gray-100 pb-2">
           <div>
              <p className="font-bold">Abertura:</p>
              <p>{openingDate}</p>
           </div>
           <div>
              <p className="font-bold">Fechamento:</p>
              <p>{closingDate}</p>
           </div>
        </div>

        <div className="flex items-center gap-2 text-primary">
           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
           <span className="font-bold text-xs">{countdown}</span>
        </div>

        <div className="flex items-center justify-between pt-1">
           <div>
              <p className="text-[10px] text-muted-foreground font-bold">Lance Atual:</p>
              <p className="text-primary font-black">R$ {currentBid}</p>
           </div>
           <button className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              Aberto
           </button>
        </div>
      </div>
    </div>
  );
};
