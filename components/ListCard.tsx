
import React from 'react';
import { DecisionList } from '../types';
import { ChevronRight, ListOrdered } from 'lucide-react';

interface ListCardProps {
  list: DecisionList;
  onClick: () => void;
}

const ListCard: React.FC<ListCardProps> = ({ list, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="group w-full bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all text-left flex items-center gap-4"
    >
      <div className="w-16 h-16 bg-indigo-50 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
        {list.icon}
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-bold text-slate-800 font-outfit">{list.title}</h3>
        <div className="flex items-center gap-1 text-slate-500 text-sm">
          <ListOrdered size={14} />
          <span>{list.items.length} options</span>
        </div>
      </div>
      <ChevronRight className="text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
    </button>
  );
};

export default ListCard;
