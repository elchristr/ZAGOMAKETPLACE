import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, Users } from 'lucide-react';
import { Button } from '../components/Button';

export const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-5rem)] bg-[#f0f0f0]">
      {/* Hero Section */}
      <div className="border-b-4 border-black bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-32">
          <div className="relative">
            {/* Responsive Typography: smaller on mobile (text-5xl), massive on desktop (text-9xl) */}
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-black text-black tracking-tighter leading-[0.9] mb-8 break-words hyphens-auto">
              VANN.<br/>
              <span className="text-[#FF4500]">ACHTE.</span><br/>
              KOUNYE A.
            </h1>
            
            <div className="max-w-xl">
              <p className="text-lg sm:text-xl font-mono text-black mb-10 border-l-4 border-black pl-4 bg-gray-100 py-2">
                // MAKETPLES SAN FILT.
                <br/>
                Bay objè ou yo yon dezyèm lavi. Solid. Efikas.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link to="/listings" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full text-xl py-6 border-4">
                    GADE ANONS YO
                  </Button>
                </Link>
                <Link to="/login" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full text-xl py-6 border-4">
                    KONEKTE
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Abstract Graphic Element - Hidden on mobile to save space */}
            <div className="hidden lg:block absolute top-0 right-0 w-1/3 h-full">
              <div className="w-full h-full border-4 border-black bg-[#FF4500] shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center p-8">
                 <div className="bg-white border-4 border-black p-4 w-full text-center transform -rotate-3">
                    <span className="text-6xl font-black">ZAGO</span>
                    <p className="font-mono font-bold mt-2">EST. 2024</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker Tape */}
      <div className="bg-[#FF4500] border-b-4 border-black overflow-hidden py-3">
        <div className="whitespace-nowrap font-mono font-bold text-white text-lg tracking-widest uppercase animate-marquee">
          Pa gen frè kache +++ Sekirite maksimòm +++ Kominote aktif +++ ZAGO +++ ZAGO +++ ZAGO +++ Vann vit +++ 
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all">
            <div className="w-16 h-16 bg-black text-white flex items-center justify-center border-2 border-black mb-6">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-4">Vit & Fò</h3>
            <p className="font-mono text-sm leading-relaxed">
              Entèlijans Atifisyèl (IA) ekri anons ou yo. Ou pran foto a, nou fè rès la. Pa gen blabla.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-[#FF4500] border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all">
            <div className="w-16 h-16 bg-white text-black flex items-center justify-center border-2 border-black mb-6">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black uppercase text-white mb-4">Sekirite Beton</h3>
            <p className="font-mono text-sm leading-relaxed text-white">
              Tranzaksyon yo pwoteje. Pwofil yo verifye. Nou pa vle vòlè nan zòn nan.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all">
            <div className="w-16 h-16 bg-black text-white flex items-center justify-center border-2 border-black mb-6">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-4">Klan ZAGO</h3>
            <p className="font-mono text-sm leading-relaxed">
              Antre nan elit vandè yo. Chat dirèk. Negosyasyon dirèk.
            </p>
          </div>
        </div>

        <div className="mt-12 lg:mt-20 text-center">
          <Link to="/login?mode=signup" className="block w-full sm:inline-block sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto text-xl px-12 py-6 bg-black text-white border-4 border-black hover:bg-white hover:text-black">
              ANTR NAN MOUVMAN AN <ArrowRight className="ml-4 w-8 h-8 inline" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};