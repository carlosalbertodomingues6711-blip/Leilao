import React from 'react';

interface AuctionCardProps {
  image: string;
  title: string;
  lotsCount: number;
  openingDate: string;
  closingDate: string;
  countdown: string;
}

export const AuctionCard: React.FC<AuctionCardProps> = ({
  image,
  title,
  lotsCount,
  openingDate,
  closingDate,
  countdown,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-md transition-shadow group">
      {/* Imagem do Leilão */}
      <div className="relative h-40 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/20">
          {lotsCount} Lotes
        </div>
      </div>

      {/* Informações do Leilão */}
      <div className="p-4 space-y-3">
        <h3 className="font-bold text-gray-800 line-clamp-1 uppercase text-xs">{title}</h3>
        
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

        <div className="flex flex-col gap-2">
           <div className="flex items-center gap-2 text-primary">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-bold text-xs">{countdown}</span>
           </div>
           <button className="bg-primary hover:bg-primary/90 text-white w-full py-2 rounded-lg text-xs font-bold transition-colors">
              Aberto para lances
           </button>
        </div>
      </div>
    </div>
  );
};
