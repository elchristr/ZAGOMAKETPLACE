import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { LogIn, UserPlus } from 'lucide-react';

export const Login: React.FC = () => {
  const [searchParams] = useSearchParams();
  const isSignupMode = searchParams.get('mode') === 'signup';
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const { login, signup } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    setErrorMessage('');

    try {
      let result;
      if (isSignupMode) {
        result = await signup(name, email, password);
      } else {
        result = await login(email, password);
      }

      if (result.error) {
        setErrorMessage(result.error.message || 'Gen yon erè ki pase.');
      } else {
        // Success, wait a bit for state to update then redirect
        // Note: If email confirmation is enabled in Supabase, this might need handling
        if (isSignupMode) {
             alert("Kont kreye! Tanpri konekte oswa verifye imèl ou.");
             if(!result.error) navigate('/listings');
        } else {
             navigate('/listings');
        }
      }
    } catch (err) {
      setErrorMessage('Erè rezo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-[#f0f0f0]">
      <div className="w-full max-w-md bg-white p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <div className="text-center mb-8 border-b-4 border-black pb-4">
          <div className="mx-auto h-16 w-16 bg-[#FF4500] border-2 border-black flex items-center justify-center mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            {isSignupMode ? <UserPlus className="h-8 w-8 text-white" /> : <LogIn className="h-8 w-8 text-white" />}
          </div>
          <h2 className="text-3xl font-black uppercase text-black">
            {isSignupMode ? 'ANTR NAN ZAGO' : 'AKSÈ ZAGO'}
          </h2>
        </div>
        
        {errorMessage && (
          <div className="bg-red-100 border-2 border-red-600 text-red-600 p-3 font-bold text-sm mb-4 uppercase">
            {errorMessage}
          </div>
        )}
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {isSignupMode && (
              <Input
                label="NON COMPLET"
                type="text"
                placeholder="JEAN BAPTISTE"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required={isSignupMode}
              />
            )}
            <Input
              label="IMÈL"
              type="email"
              placeholder="JEAN@EXEMPLE.COM"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="MODPAS"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full text-lg py-4 border-2" 
            size="lg" 
            loading={isLoading}
          >
            {isSignupMode ? "ENSKRI" : "KONEKTE"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm font-mono border-t-2 border-gray-200 pt-4">
          <span className="text-gray-500">
            {isSignupMode ? "Ou deja gen kont ?" : "Ou nouvo isit la ?"}
          </span>
          <button 
            type="button"
            onClick={() => navigate(isSignupMode ? '/login' : '/login?mode=signup')}
            className="ml-2 font-bold text-[#FF4500] uppercase hover:underline"
          >
            {isSignupMode ? "Konekte" : "Kreye yon kont"}
          </button>
        </div>
      </div>
    </div>
  );
};