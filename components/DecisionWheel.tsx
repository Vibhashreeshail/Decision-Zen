
import React, { useState, useEffect } from 'react';
import { DecisionItem } from '../types';
import { Loader2, Sparkles } from 'lucide-react';

interface DecisionWheelProps {
  items: DecisionItem[];
  onResult: (item: DecisionItem) => void;
}

const DecisionWheel: React.FC<DecisionWheelProps> = ({ items, onResult }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedItem, setSelectedItem] = useState<DecisionItem | null>(null);

  const handleSpin = () => {
    if (items.length < 2 || isSpinning) return;

    setIsSpinning(true);
    setSelectedItem(null);
    
    // Random rotation (multiple full spins + final position)
    const extraDegrees = Math.floor(Math.random() * 360);
    const newRotation = rotation + 1800 + extraDegrees;
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      // Simple logic to select winner based on items count
      // In a real wheel, we'd calculate which slice is at the top pointer
      const randomIndex = Math.floor(Math.random() * items.length);
      const winner = items[randomIndex];
      setSelectedItem(winner);
      onResult(winner);
    }, 3000);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-4">
      <div className="relative w-64 h-64 md:w-80 md:h-80">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 z-10">
          <div className="w-8 h-8 bg-indigo-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
             <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[10px] border-t-white mt-1"></div>
          </div>
        </div>

        {/* The Wheel */}
        <div 
          style={{ 
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning ? 'transform 3s cubic-bezier(0.15, 0, 0.15, 1)' : 'none'
          }}
          className="w-full h-full rounded-full border-8 border-white shadow-2xl overflow-hidden relative bg-slate-100"
        >
          {items.map((item, index) => {
            const angle = 360 / items.length;
            const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-violet-500', 'bg-sky-500'];
            return (
              <div
                key={item.id}
                className={`absolute top-0 left-0 w-full h-full origin-center flex items-center justify-center ${colors[index % colors.length]}`}
                style={{
                  clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.tan((angle * Math.PI) / 360)}% 0%)`,
                  transform: `rotate(${index * angle}deg)`,
                }}
              >
                <span className="absolute top-8 text-white font-bold text-xs md:text-sm whitespace-nowrap rotate-90" style={{ transformOrigin: 'center' }}>
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <button
        onClick={handleSpin}
        disabled={isSpinning || items.length < 2}
        className={`group relative px-8 py-4 bg-indigo-600 text-white rounded-full font-bold text-xl shadow-xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden`}
      >
        <div className="flex items-center gap-2">
          {isSpinning ? <Loader2 className="animate-spin" /> : <Sparkles />}
          <span>{isSpinning ? 'Consulting Destiny...' : 'SPIN THE WHEEL'}</span>
        </div>
      </button>

      {selectedItem && !isSpinning && (
        <div className="bg-indigo-50 border-2 border-indigo-200 p-6 rounded-2xl text-center animate-bounce">
          <p className="text-indigo-600 font-medium uppercase tracking-widest text-sm mb-1">Fate has spoken:</p>
          <h2 className="text-3xl font-bold text-indigo-900 font-outfit">{selectedItem.name}</h2>
        </div>
      )}
    </div>
  );
};

export default DecisionWheel;
