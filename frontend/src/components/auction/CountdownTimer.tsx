"use client";

import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  endDate: string;
  className?: string;
  compact?: boolean;
}

export function CountdownTimer({ endDate, className = "", compact = false }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<any>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(endDate) - +new Date();
      let timeLeft = null;

      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return timeLeft;
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [endDate]);

  if (!timeLeft) {
    return <span className="text-red-500 font-black uppercase italic">Leilão Encerrado</span>;
  }

  if (compact) {
    return (
      <span className={className}>
        {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
      </span>
    );
  }

  return (
    <div className={`flex flex-col items-center text-[#00a859] ${className}`}>
      <div className="flex items-center gap-3">
         <span className="text-3xl font-black italic tracking-tighter">
            {timeLeft.days} {timeLeft.days === 1 ? 'dia' : 'dias'}
         </span>
      </div>
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-300">
        {String(timeLeft.hours).padStart(2, '0')}:
        {String(timeLeft.minutes).padStart(2, '0')}:
        {String(timeLeft.seconds).padStart(2, '0')} restantes
      </p>
    </div>
  );
}
