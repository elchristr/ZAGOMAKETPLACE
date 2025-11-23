import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { CreateListing } from './pages/CreateListing';
import { Profile } from './pages/Profile';
import { ItemDetail } from './pages/ItemDetail';
import { Chat } from './pages/Chat';

const App: React.FC = () => {
  return (
    <StoreProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/listings" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/create" element={<CreateListing />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/item/:id" element={<ItemDetail />} />
              <Route path="/chat" element={<Chat />} />
            </Routes>
          </main>
          <footer className="bg-white border-t border-gray-200 py-8 mt-12">
            <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
              <p>&copy; {new Date().getFullYear()} MarketPlace. Démo Technique.</p>
            </div>
          </footer>
        </div>
      </Router>
    </StoreProvider>
  );
};

export default App;