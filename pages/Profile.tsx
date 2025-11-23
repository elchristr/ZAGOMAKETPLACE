import React from 'react';
import { useStore } from '../context/StoreContext';
import { ListingCard } from '../components/ListingCard';
import { Button } from '../components/Button';
import { Mail, Calendar, Settings, Grid, Camera } from 'lucide-react';
import { Navigate } from 'react-router-dom';

export const Profile: React.FC = () => {
  const { user, listings, updateUserAvatar } = useStore();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const myListings = listings.filter(l => l.authorId === user.id);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          updateUserAvatar(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Profile Header */}
      <div className="border-4 border-black bg-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] mb-12">
        <div className="h-32 bg-[#FF4500] border-b-4 border-black relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')]"></div>
        </div>
        <div className="px-6 pb-8">
          <div className="relative flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:space-x-8">
            <div className="relative group">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-32 h-32 border-4 border-black bg-white object-cover"
              />
              <label className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity border-4 border-transparent">
                 <Camera className="w-8 h-8 text-white" />
                 <input 
                   type="file" 
                   accept="image/*" 
                   className="hidden" 
                   onChange={handleAvatarChange}
                 />
              </label>
            </div>
            
            <div className="mt-4 sm:mt-0 text-center sm:text-left flex-1">
              <h1 className="text-4xl font-black text-black uppercase">{user.name}</h1>
              <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-2 font-mono text-sm">
                <div className="flex items-center bg-black text-white px-2 py-1">
                  <Mail className="w-3 h-3 mr-2" />
                  {user.email}
                </div>
                <div className="flex items-center border-2 border-black px-2 py-1">
                  <Calendar className="w-3 h-3 mr-2" />
                  DEPI 2024
                </div>
              </div>
            </div>
            <div className="mt-6 sm:mt-0">
               <Button variant="outline" size="sm">
                 <Settings className="w-4 h-4 mr-2" />
                 KONFIGIRASYON
               </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="font-mono text-xs font-bold uppercase mb-2">Anons Aktif</div>
          <div className="text-5xl font-black text-[#FF4500]">{myListings.length}</div>
        </div>
        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="font-mono text-xs font-bold uppercase mb-2">Vant Total</div>
          <div className="text-5xl font-black text-black">0</div>
        </div>
        <div className="bg-black text-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(100,100,100,1)]">
          <div className="font-mono text-xs font-bold uppercase mb-2 text-gray-400">Repitasyon</div>
          <div className="text-5xl font-black text-[#FF4500]">5.0</div>
        </div>
      </div>

      {/* Listings */}
      <div>
        <div className="flex items-center justify-between mb-8 border-b-4 border-black pb-4">
          <h2 className="text-3xl font-black uppercase flex items-center gap-2">
            <Grid className="w-8 h-8" />
            ENVANTÈ
          </h2>
        </div>
        
        {myListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {myListings.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="bg-gray-100 border-4 border-black border-dashed p-12 text-center">
            <p className="font-mono font-bold text-gray-500 mb-6 text-xl">VID / EMPTY</p>
            <Button onClick={() => window.location.href='/#/create'}>
              KÒMANSE YON VANT
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};