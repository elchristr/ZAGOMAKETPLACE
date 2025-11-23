import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ListingCard } from '../components/ListingCard';
import { CATEGORIES, Category } from '../types';
import { Search, Filter, X } from 'lucide-react';
import { Input } from '../components/Input';

export const Home: React.FC = () => {
  const { listings, isLoading } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

  const filteredListings = useMemo(() => {
    return listings.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [listings, searchTerm, selectedCategory]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#f0f0f0]">
        <div className="text-4xl font-black uppercase animate-pulse">N'ap chaje...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <div className="mb-12 border-b-4 border-black pb-8">
        <h1 className="text-6xl font-black text-black mb-6 uppercase tracking-tight">Katalòg</h1>
        
        <div className="flex flex-col md:flex-row gap-6 items-end">
          <div className="w-full md:w-1/2">
            <Input
              placeholder="CHÈCHE YON ATIK..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="text-lg"
            />
          </div>
          
          <div className="w-full md:w-1/2">
             <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`px-4 py-2 text-sm font-bold uppercase border-2 border-black transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                    selectedCategory === 'All' 
                      ? 'bg-black text-white' 
                      : 'bg-white text-black hover:bg-[#FF4500] hover:text-white'
                  }`}
                >
                  TOUT
                </button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-sm font-bold uppercase border-2 border-black transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                      selectedCategory === cat 
                        ? 'bg-[#FF4500] text-white' 
                        : 'bg-white text-black hover:bg-black hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredListings.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border-4 border-black border-dashed bg-white">
          <div className="text-4xl font-black text-gray-300 uppercase mb-4">Pa gen anyen la a</div>
          <p className="font-mono text-gray-500 mb-6">Zòn vid. Eseye chanje kritè rechèch ou yo.</p>
          <button 
            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
            className="text-[#FF4500] font-bold uppercase underline hover:text-black"
          >
            RESET TOUT
          </button>
        </div>
      )}
    </div>
  );
};