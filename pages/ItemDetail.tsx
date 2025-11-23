import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/Button';
import { ArrowLeft, User, MessageCircle, Heart, Share2, ShieldCheck, Check, Maximize2, X, Download, ZoomIn, ZoomOut } from 'lucide-react';

export const ItemDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { listings, user, startConversation, savedListingIds, toggleWishlist } = useStore();
  
  const [isShareCopied, setIsShareCopied] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const item = listings.find(l => l.id === id);
  const isSaved = item ? savedListingIds.includes(item.id) : false;

  useEffect(() => {
    setZoomLevel(1);
  }, [isLightboxOpen, selectedImageIndex]);

  if (!item) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-4xl font-black uppercase mb-4">404 ERÈ</h2>
        <p className="font-mono text-black mb-6">ATIK SA A PA LA.</p>
        <Button onClick={() => navigate('/listings')} variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" />
          TOUNEN NAN BAZ
        </Button>
      </div>
    );
  }

  const displayImages = item.images && item.images.length > 0 
    ? item.images 
    : [`https://picsum.photos/seed/${item.id}/800/600`];

  const currentImage = displayImages[selectedImageIndex];

  const handleContactSeller = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.id === item.authorId) {
      alert("Se pwòp atik ou wi!");
      return;
    }
    try {
      const conversationId = await startConversation(item.authorId, item.id, item.title);
      navigate(`/chat?cid=${conversationId}`);
    } catch (error) {
      console.error("Failed to start chat", error);
    }
  };

  const handleToggleSave = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    toggleWishlist(item.id);
  };

  const handleShare = async () => {
    const shareData = {
      title: item.title,
      text: `ZAGO MAKETPLES : ${item.title} - ${item.price}€`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setIsShareCopied(true);
        setTimeout(() => setIsShareCopied(false), 2000);
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(currentImage);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `zago-${item.title.replace(/\s+/g, '-').toLowerCase()}-${selectedImageIndex + 1}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      window.open(currentImage, '_blank');
    }
  };

  const toggleZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel(prev => prev > 1 ? 1 : 2.5);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <button 
          onClick={() => navigate(-1)} 
          className="mb-6 flex items-center text-sm font-bold uppercase hover:bg-[#FF4500] hover:text-white inline-block px-2 py-1 border-2 border-transparent hover:border-black transition-all"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retounen
        </button>

        {/* Responsive Grid: Single column on mobile, Two columns on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div 
              className="relative w-full border-4 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group cursor-pointer"
              onClick={() => setIsLightboxOpen(true)}
            >
               <div className="w-full aspect-square md:aspect-[4/3] flex items-center justify-center bg-gray-100 p-2 overflow-hidden relative">
                 {/* Blurred background for "contain" feel */}
                 <div 
                   className="absolute inset-0 bg-cover bg-center blur-xl opacity-50"
                   style={{ backgroundImage: `url(${currentImage})` }}
                 />
                 <img 
                   src={currentImage} 
                   alt={item.title} 
                   className="relative w-full h-full object-contain z-10"
                 />
               </div>
               <div className="absolute top-2 right-2 md:top-4 md:right-4 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  <div className="bg-black text-white px-3 py-1 font-bold uppercase text-xs flex items-center gap-2 border-2 border-white shadow-sm">
                    <Maximize2 className="w-3 h-3" /> ZOOM
                  </div>
               </div>
            </div>
            
            {/* Thumbnails */}
            {displayImages.length > 1 && (
              <div className="grid grid-cols-5 gap-2 md:gap-4 overflow-x-auto pb-2">
                {displayImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`aspect-square border-2 transition-all relative flex-shrink-0 ${
                      selectedImageIndex === idx 
                        ? 'border-[#FF4500] shadow-[2px_2px_0px_0px_#FF4500]' 
                        : 'border-black hover:bg-gray-100'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Details */}
          <div className="flex flex-col border-l-0 lg:border-l-4 border-black lg:pl-12 pt-0">
            <div className="mb-4">
               <span className="inline-block px-4 py-1 bg-black text-white font-bold text-sm uppercase">
                 {item.category}
               </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-black mb-4 uppercase leading-none break-words">{item.title}</h1>
            <div className="text-4xl sm:text-5xl font-black text-[#FF4500] mb-8 bg-black inline-block p-2 transform -rotate-1 self-start shadow-[4px_4px_0px_0px_rgba(200,200,200,1)]">
              {item.price} €
            </div>
            
            <div className="font-mono text-sm leading-relaxed mb-8 border-y-4 border-black py-6 bg-gray-50 p-4">
              <h3 className="font-bold text-black uppercase mb-2">Detay</h3>
              <p className="whitespace-pre-line break-words">{item.description}</p>
            </div>

            {/* Seller Info */}
            <div className="border-2 border-black p-4 flex items-center justify-between mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white">
              <div className="flex items-center gap-4 w-full">
                <div className="h-12 w-12 bg-[#FF4500] flex-shrink-0 flex items-center justify-center border-2 border-black">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase text-gray-500">Vandè</p>
                  <p className="font-bold text-lg sm:text-xl uppercase truncate">{item.authorName}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-auto space-y-4">
              <Button size="lg" className="w-full text-lg py-4 border-4" onClick={handleContactSeller}>
                <MessageCircle className="w-5 h-5 mr-2" />
                KONTAKTE
              </Button>
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variant={isSaved ? "secondary" : "outline"} 
                  className={`w-full ${isSaved ? 'bg-red-500 text-white border-black' : ''}`}
                  onClick={handleToggleSave}
                >
                  <Heart className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'SERE' : 'SERE'}
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={handleShare}
                >
                  {isShareCopied ? <Check className="w-4 h-4 mr-2" /> : <Share2 className="w-4 h-4 mr-2" />}
                  {isShareCopied ? 'KOPIYE' : 'PATAJE'}
                </Button>
              </div>
            </div>
            
            <div className="mt-8 pt-4 border-t-2 border-dashed border-gray-400 flex items-center gap-2 text-xs font-mono text-gray-500 uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Pwotokòl Sekirite v2.0 Aktif</span>
            </div>

          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center animate-in fade-in duration-200">
          {/* Toolbar */}
          <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-50 bg-black/80 backdrop-blur-sm border-b-2 border-white/20">
             <div className="text-white font-mono font-bold text-xs sm:text-sm">
               IMG_{selectedImageIndex + 1}/{displayImages.length}
             </div>
             <div className="flex items-center gap-4">
               <button 
                 onClick={handleDownload}
                 className="p-2 border-2 border-white text-white hover:bg-white hover:text-black transition-colors"
                 title="DOWNLOAD"
               >
                 <Download className="w-5 h-5" />
               </button>
               <button 
                 onClick={() => setIsLightboxOpen(false)}
                 className="p-2 border-2 border-[#FF4500] bg-[#FF4500] text-white hover:bg-white hover:text-[#FF4500] transition-colors"
                 title="CLOSE"
               >
                 <X className="w-6 h-6" />
               </button>
             </div>
          </div>

          <div 
            className="w-full h-full flex items-center justify-center overflow-hidden cursor-crosshair p-2 sm:p-8"
            onClick={() => setZoomLevel(1)} 
          >
             <img 
               src={currentImage} 
               alt="Full screen view" 
               className="max-w-full max-h-full object-contain"
               style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.2s cubic-bezier(0,0,0,1)' }}
               onClick={toggleZoom}
             />
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black border-2 border-white px-4 py-2 sm:px-6">
             <button onClick={(e) => { e.stopPropagation(); setZoomLevel(prev => Math.max(1, prev - 0.5)); }} className="text-white hover:text-[#FF4500]">
               <ZoomOut className="w-5 h-5" />
             </button>
             <span className="text-white font-mono text-xs w-12 text-center">{Math.round(zoomLevel * 100)}%</span>
             <button onClick={(e) => { e.stopPropagation(); setZoomLevel(prev => Math.min(3, prev + 0.5)); }} className="text-white hover:text-[#FF4500]">
               <ZoomIn className="w-5 h-5" />
             </button>
          </div>
        </div>
      )}
    </>
  );
};