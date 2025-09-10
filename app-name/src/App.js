import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Lightning from './Lightning';
import PillNav from './components/PillNav';

function App() {
  return (
    <BrowserRouter>
      <div className="w-full min-h-screen bg-gray-100">
        {/* Sekcja Lightning */}
        <div className="w-full h-screen bg-black relative overflow-hidden">
          <Lightning
            hue={260}
            xOffset={0}
            speed={1}
            intensity={1}
            size={1}
          />
          
          {/* Nawigacja na górze błyskawic */}
          <div className="absolute top-4 left-0 right-0 z-50">
            <div className="container mx-auto px-4">
              <PillNav
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'About', href: '/about' },
                  { label: 'Services', href: '/services' },
                  { label: 'Contact', href: '/contact' }
                ]}
                activeHref="/"
                baseColor="rgba(255,255,255,0.1)"
                pillColor="#ffffff"
                hoveredPillTextColor="#000000"
                pillTextColor="#ffffff"
              />
            </div>
          </div>
        </div>

        {/* Test sekcja */}
        <div className="w-full h-screen bg-red-500 flex items-center justify-center">
          <div className="text-white text-6xl font-bold">
            DRUGA SEKCJA - CZY TO WIDAĆ?
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;