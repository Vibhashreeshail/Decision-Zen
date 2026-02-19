
import React, { useState, useEffect } from 'react';
import { DecisionList, DecisionItem, ViewMode } from './types';
import { DEFAULT_LISTS, AVAILABLE_ICONS } from './constants';
import ListCard from './components/ListCard';
import DecisionWheel from './components/DecisionWheel';
import { getAIsuggestions } from './services/geminiService';
import { 
  Plus, 
  ArrowLeft, 
  Trash2, 
  Zap, 
  Settings, 
  Smile, 
  Clock, 
  PlusCircle, 
  Loader2,
  X
} from 'lucide-react';

const App: React.FC = () => {
  const [lists, setLists] = useState<DecisionList[]>(() => {
    const saved = localStorage.getItem('decision_zen_lists');
    return saved ? JSON.parse(saved) : DEFAULT_LISTS;
  });
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.DASHBOARD);
  const [activeListId, setActiveListId] = useState<string | null>(null);
  const [newItemName, setNewItemName] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');
  const [newListIcon, setNewListIcon] = useState(AVAILABLE_ICONS[0]);

  useEffect(() => {
    localStorage.setItem('decision_zen_lists', JSON.stringify(lists));
  }, [lists]);

  const activeList = lists.find(l => l.id === activeListId);

  const createList = (title: string) => {
    const newList: DecisionList = {
      id: Date.now().toString(),
      title,
      icon: newListIcon,
      items: []
    };
    setLists(prev => [...prev, newList]);
    setNewListTitle('');
    setNewListIcon(AVAILABLE_ICONS[0]);
    setIsModalOpen(false);
    setActiveListId(newList.id);
    setViewMode(ViewMode.LIST_DETAIL);
  };

  const deleteList = (id: string) => {
    if (window.confirm('Delete this list?')) {
      setLists(prev => prev.filter(l => l.id !== id));
      setViewMode(ViewMode.DASHBOARD);
    }
  };

  const addItem = (listId: string, name: string) => {
    if (!name.trim()) return;
    setLists(prev => prev.map(l => 
      l.id === listId 
        ? { ...l, items: [...l.items, { id: Date.now().toString(), name }] } 
        : l
    ));
    setNewItemName('');
  };

  const removeItem = (listId: string, itemId: string) => {
    setLists(prev => prev.map(l => 
      l.id === listId 
        ? { ...l, items: l.items.filter(i => i.id !== itemId) } 
        : l
    ));
  };

  const suggestAI = async () => {
    if (!activeList) return;
    setIsAiLoading(true);
    try {
      const suggestions = await getAIsuggestions(activeList.title);
      const newItems: DecisionItem[] = suggestions.map((s: { name: string }) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: s.name
      }));
      setLists(prev => prev.map(l => 
        l.id === activeListId 
          ? { ...l, items: [...l.items, ...newItems] } 
          : l
      ));
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setViewMode(ViewMode.DASHBOARD)}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold font-outfit">Z</div>
            <h1 className="text-xl font-bold font-outfit tracking-tight text-indigo-950">Decision Zen</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {viewMode === ViewMode.DASHBOARD ? (
          <div className="space-y-8 animate-in fade-in duration-500">
            <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-200">
              <div className="relative z-10 max-w-lg">
                <h2 className="text-3xl font-bold font-outfit mb-2">Beat Decision Fatigue</h2>
                <p className="text-indigo-100 mb-6">Stop scrolling, start doing. Let destiny (or AI) pick your next move.</p>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white text-indigo-600 px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-50 transition-all active:scale-95"
                >
                  <Plus size={20} />
                  New List
                </button>
              </div>
              <div className="absolute right-0 top-0 h-full opacity-10 flex items-center p-8">
                <Smile size={180} />
              </div>
            </section>

            <section>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Clock size={14} />
                Your Decision Lists
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lists.map(list => (
                  <ListCard 
                    key={list.id} 
                    list={list} 
                    onClick={() => {
                      setActiveListId(list.id);
                      setViewMode(ViewMode.LIST_DETAIL);
                    }} 
                  />
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <button 
              onClick={() => setViewMode(ViewMode.DASHBOARD)}
              className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition-colors"
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column: List Management */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold font-outfit text-indigo-950 flex items-center gap-2">
                        <span>{activeList?.icon}</span>
                        <span>{activeList?.title}</span>
                      </h2>
                      <p className="text-slate-400 text-sm">Add options or use AI suggestions</p>
                    </div>
                    <button 
                      onClick={() => activeListId && deleteList(activeListId)}
                      className="p-2 text-rose-300 hover:text-rose-500 transition-colors"
                      title="Delete List"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (activeListId) addItem(activeListId, newItemName);
                    }}
                    className="flex gap-2 mb-6"
                  >
                    <input 
                      type="text" 
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      placeholder="Add an option..."
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                    <button 
                      type="submit"
                      className="bg-indigo-600 text-white p-2.5 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
                    >
                      <Plus size={24} />
                    </button>
                  </form>

                  <div className="space-y-2 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                    {activeList?.items.map(item => (
                      <div key={item.id} className="group flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-transparent hover:border-slate-200 hover:bg-white transition-all">
                        <span className="font-medium text-slate-700">{item.name}</span>
                        <button 
                          onClick={() => activeListId && removeItem(activeListId, item.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-slate-300 hover:text-rose-500 transition-all"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                    {activeList?.items.length === 0 && (
                      <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl">
                        <Zap size={32} className="mx-auto mb-2 opacity-20" />
                        <p>No options yet</p>
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={suggestAI}
                    disabled={isAiLoading}
                    className="w-full mt-6 bg-emerald-50 text-emerald-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-100 transition-colors disabled:opacity-50"
                  >
                    {isAiLoading ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} />}
                    AI Suggestions
                  </button>
                </div>
              </div>

              {/* Right Column: The Wheel */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
                {activeList && activeList.items.length >= 2 ? (
                  <DecisionWheel 
                    items={activeList.items} 
                    onResult={(item) => console.log('Picked:', item.name)} 
                  />
                ) : (
                  <div className="text-center py-20 px-8">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                      <PlusCircle size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2 font-outfit">Need more options!</h3>
                    <p className="text-slate-500">Add at least two items to start spinning the wheel of destiny.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modal for New List */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/20 backdrop-blur-sm p-6">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 animate-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-bold font-outfit text-indigo-950 mb-6">Create New List</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Category Name</label>
                <input 
                  type="text" 
                  autoFocus
                  value={newListTitle}
                  onChange={(e) => setNewListTitle(e.target.value)}
                  placeholder="e.g. Weekend Trip Ideas"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-lg"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Choose Icon</label>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_ICONS.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setNewListIcon(icon)}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${
                        newListIcon === icon 
                          ? 'bg-indigo-600 text-white scale-110 shadow-lg shadow-indigo-200' 
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:scale-105'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => createList(newListTitle)}
                  disabled={!newListTitle.trim()}
                  className="flex-[2] bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 disabled:opacity-50"
                >
                  Create List
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer / Persistent CTA */}
      <footer className="mt-20 border-t border-slate-200 bg-white/50 backdrop-blur-md py-8">
        <div className="max-w-4xl mx-auto px-6 text-center text-slate-400 text-sm">
          <p>© 2024 Decision Zen • Powered by Gemini AI</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
