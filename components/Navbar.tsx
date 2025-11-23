import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PlusCircle, User, LogOut, Menu, X, Search, MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const { user, logout } = useStore();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const isActive = (path: string) => location.pathname === path 
    ? "bg-black text-white" 
    : "text-black hover:bg-[#FF4500] hover:text-white";

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 md:h-24">
          {/* LOGO SECTION */}
          <div className="flex items-center overflow-hidden">
            <Link to="/" className="flex-shrink-0 flex items-center justify-center group h-full py-2" aria-label="ZAGO Home">
              {/* Image rognée via CSS : object-cover + scale pour zoomer à l'intérieur et cacher les bords blancs */}
              <div className="relative h-10 sm:h-14 md:h-20 w-32 sm:w-48 md:w-60 overflow-hidden flex items-center justify-center">
                <img 
                  src="https://i.postimg.cc/g2Bwvk2f/zago.png" 
                  alt="ZAGO" 
                  className="absolute w-full h-full object-contain scale-[2.0] md:scale-[2.5] transition-transform duration-200 group-hover:rotate-2" 
                />
              </div>
            </Link>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex md:items-center md:space-x-2">
            <Link to="/" className={`px-4 py-2 text-sm font-bold uppercase border-2 border-transparent hover:border-black transition-all ${isActive('/')}`}>
              Lakay
            </Link>
            <Link to="/listings" className={`px-4 py-2 text-sm font-bold uppercase border-2 border-transparent hover:border-black transition-all flex items-center gap-2 ${isActive('/listings')}`}>
              <Search className="w-4 h-4" />
              Anons
            </Link>
            
            {user ? (
              <>
                <Link to="/chat" className={`px-4 py-2 text-sm font-bold uppercase border-2 border-transparent hover:border-black transition-all flex items-center gap-2 ${isActive('/chat')}`}>
                  <MessageSquare className="w-4 h-4" />
                  Chat
                </Link>
                <Link to="/create" className={`px-4 py-2 text-sm font-bold uppercase border-2 border-transparent hover:border-black transition-all flex items-center gap-2 ${isActive('/create')}`}>
                  <PlusCircle className="w-4 h-4" />
                  Vann
                </Link>
                <Link to="/profile" className={`px-4 py-2 text-sm font-bold uppercase border-2 border-transparent hover:border-black transition-all flex items-center gap-2 ${isActive('/profile')}`}>
                  <User className="w-4 h-4" />
                  Pwofil
                </Link>
                <div className="h-8 w-1 bg-black mx-4 rotate-12"></div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold bg-black text-white px-2 py-1 transform -rotate-2">{user.name}</span>
                  <Button variant="outline" size="sm" onClick={logout} className="border-black hover:bg-red-600 hover:text-white hover:border-red-600">
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4 ml-4">
                <Link to="/login">
                  <Button variant="outline" size="sm">Konekte</Button>
                </Link>
                <Link to="/login?mode=signup">
                  <Button variant="primary" size="sm">Enskri</Button>
                </Link>
              </div>
            )}
          </div>

          {/* MOBILE MENU TOGGLE */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t-4 border-black animate-in slide-in-from-top-2 duration-200 absolute w-full z-50">
          <div className="p-4 space-y-3 bg-white shadow-[0px_8px_0px_0px_rgba(0,0,0,1)]">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-lg font-black uppercase text-black hover:bg-[#FF4500] hover:text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
              Lakay
            </Link>
            <Link to="/listings" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-lg font-black uppercase text-black hover:bg-[#FF4500] hover:text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
              Anons
            </Link>
            {user ? (
              <>
                <Link to="/chat" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-lg font-black uppercase text-black hover:bg-[#FF4500] hover:text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
                  Mesaj
                </Link>
                <Link to="/create" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-lg font-black uppercase text-black hover:bg-[#FF4500] hover:text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
                  Vann yon atik
                </Link>
                <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-lg font-black uppercase text-black hover:bg-[#FF4500] hover:text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
                  Pwofil Mwen ({user.name})
                </Link>
                <button onClick={() => { logout(); setIsMenuOpen(false); }} className="w-full text-left block px-4 py-3 text-lg font-black uppercase text-white bg-red-600 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
                  Dekonekte
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-4 mt-4">
                 <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                   <Button variant="outline" className="w-full justify-center text-lg py-4">KONEKTE</Button>
                 </Link>
                 <Link to="/login?mode=signup" onClick={() => setIsMenuOpen(false)}>
                   <Button variant="primary" className="w-full justify-center text-lg py-4">ENSKRI</Button>
                 </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};