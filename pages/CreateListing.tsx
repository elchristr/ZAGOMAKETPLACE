import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, Category } from '../types';
import { Input, TextArea } from '../components/Input';
import { Button } from '../components/Button';
import { Upload, Sparkles, X, Plus } from 'lucide-react';
import { generateListingDescription } from '../services/geminiService';

export const CreateListing: React.FC = () => {
  const navigate = useNavigate();
  const { addListing, user } = useStore();
  
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: 'Lòt' as Category,
    description: '',
  });
  
  const [images, setImages] = useState<string[]>([]);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const MAX_IMAGES = 10;

  React.useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const filesArray = Array.from(files);
      const remainingSlots = MAX_IMAGES - images.length;
      if (remainingSlots <= 0) {
        alert(`LIMIT LA SE (${MAX_IMAGES}).`);
        return;
      }
      const filesToProcess = filesArray.slice(0, remainingSlots);
      filesToProcess.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
    e.target.value = ''; 
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleAIGenerate = async () => {
    if (!formData.title || !formData.category) {
      alert("TIT AK KATEGORI OBLIGATWA.");
      return;
    }
    setIsGeneratingAI(true);
    const features = formData.description || "Bon eta.";
    const description = await generateListingDescription(formData.title, formData.category, features);
    setFormData(prev => ({ ...prev, description }));
    setIsGeneratingAI(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      alert("FOTO OBLIGATWA.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      addListing({
        title: formData.title,
        price: parseFloat(formData.price),
        category: formData.category,
        description: formData.description,
        images: images
      });
      setIsSubmitting(false);
      navigate('/listings');
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 border-l-8 border-[#FF4500] pl-6">
        <h1 className="text-4xl sm:text-5xl font-black text-black uppercase">VANN YON OBJE</h1>
        <p className="font-mono text-gray-600 mt-2">// CREATE NEW ASSET</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-4 sm:p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        
        {/* Basic Info */}
        <div className="space-y-6">
          <h2 className="text-2xl font-black text-black border-b-4 border-black pb-2 uppercase">01. Enfòmasyon Prensipal</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="TIT"
              name="title"
              placeholder="EGZ: IPHONE 12 PRO"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
            
            <div className="w-full">
              <label className="block text-sm font-bold text-black uppercase tracking-wider mb-2">KATEGORI</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full border-2 border-black bg-white px-4 py-3 font-mono text-sm focus:outline-none focus:bg-gray-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-none"
              >
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>

          <div className="w-full sm:w-1/2">
             <Input
              label="PRI (€)"
              name="price"
              type="number"
              min="0"
              placeholder="0.00"
              value={formData.price}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        {/* Description Section */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b-4 border-black pb-2 gap-2">
            <h2 className="text-2xl font-black text-black uppercase">02. Deskripsyon</h2>
            <Button 
              type="button" 
              variant="outline" 
              size="sm" 
              onClick={handleAIGenerate}
              disabled={isGeneratingAI}
              className="mb-1 w-full sm:w-auto"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              {isGeneratingAI ? 'AP TRAVAY...' : 'JENERE AK IA'}
            </Button>
          </div>
          
          <TextArea
            name="description"
            rows={6}
            placeholder="DETAY TEKNIK..."
            value={formData.description}
            onChange={handleInputChange}
            required
          />
        </div>

        {/* Image Upload */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b-4 border-black pb-2">
             <h2 className="text-2xl font-black text-black uppercase">03. Vizyèl</h2>
             <span className="font-mono font-bold bg-black text-white px-2">{images.length} / {MAX_IMAGES}</span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {images.map((img, index) => (
              <div key={index} className="relative aspect-square border-2 border-black bg-gray-100">
                <img src={img} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-0 right-0 bg-[#FF4500] text-white p-1 border-b-2 border-l-2 border-black hover:bg-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            
            {images.length < MAX_IMAGES && (
              <label className="flex flex-col items-center justify-center aspect-square border-4 border-black border-dashed cursor-pointer bg-gray-50 hover:bg-[#FF4500] hover:text-white hover:border-solid transition-colors group">
                <div className="flex flex-col items-center justify-center text-center">
                  <Plus className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold uppercase">METE FOTO</span>
                </div>
                <input 
                  type="file" 
                  accept="image/*" 
                  multiple 
                  className="hidden" 
                  onChange={handleImageChange} 
                />
              </label>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col-reverse sm:flex-row items-center justify-end gap-4 border-t-4 border-black">
          <Button type="button" variant="outline" onClick={() => navigate('/listings')} className="w-full sm:w-auto">
            ANILE
          </Button>
          <Button type="submit" size="lg" loading={isSubmitting} disabled={images.length === 0} className="w-full sm:w-auto">
            PIBLIYE ANONS LAN
          </Button>
        </div>

      </form>
    </div>
  );
};