import React from 'react';
import { Link } from 'react-router-dom';
import { Listing } from '../types';
import { Clock, User, Image as ImageIcon } from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  const formattedDate = new Date(listing.createdAt).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'short'
  });

  const displayImage = listing.images && listing.images.length > 0 
    ? listing.images[0] 
    : `https://picsum.photos/seed/${listing.id}/400/300`;

  return (
    <Link to={`/item/${listing.id}`} className="group block h-full">
      <div className="h-full bg-white border-2 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-200">
        {/* Image Container */}
        <div className="relative aspect-square border-2 border-black overflow-hidden bg-gray-100 mb-3">
          <img 
            src={displayImage} 
            alt={listing.title} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
            loading="lazy"
          />
          <div className="absolute top-0 right-0 bg-[#FF4500] text-white px-2 py-1 text-xs font-bold uppercase border-l-2 border-b-2 border-black">
            {listing.category}
          </div>
          {listing.images.length > 1 && (
            <div className="absolute bottom-0 right-0 bg-white text-black px-2 py-1 text-xs font-bold border-t-2 border-l-2 border-black flex items-center gap-1">
              <ImageIcon className="w-3 h-3" />
              {listing.images.length}
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="flex flex-col h-[calc(100%-aspect-ratio-16px)]">
          <div className="flex justify-between items-start mb-2 gap-2">
            <h3 className="text-lg font-black text-black leading-tight uppercase line-clamp-2 group-hover:text-[#FF4500]">
              {listing.title}
            </h3>
            <span className="text-lg font-black text-black bg-[#FF4500] text-white px-1 transform -rotate-2">
              {listing.price}€
            </span>
          </div>
          
          <p className="text-xs font-mono text-gray-600 line-clamp-2 mb-4 flex-grow border-l-2 border-gray-300 pl-2">
            {listing.description}
          </p>
          
          <div className="flex items-center justify-between text-xs font-bold uppercase border-t-2 border-black pt-2 mt-auto">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span className="truncate max-w-[100px]">{listing.authorName}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <Clock className="w-3 h-3" />
              <span>{formattedDate}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};