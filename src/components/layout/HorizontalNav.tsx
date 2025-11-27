import React from 'react';
import { Menu } from 'lucide-react';
import { NAV_ITEMS } from '../../constants/menuItems';

interface HorizontalNavProps {
  onMenuClick: () => void;
}

export const HorizontalNav: React.FC<HorizontalNavProps> = ({ onMenuClick }) => {
  return (
    <nav className="backdrop-blur-xl bg-[#0e1737]/80 border-b border-white/10 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Section */}
          <div className="flex items-center space-x-6">
            <button
              onClick={onMenuClick}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all border border-white/10"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-white" />
            </button>

            <span className="text-white text-xl font-extrabold tracking-wide drop-shadow-sm">
              Employee Portal
            </span>

            <div className="hidden md:flex space-x-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="px-4 py-2 text-white/80 hover:text-white 
                  hover:bg-white/10 rounded-lg transition-all font-medium
                  backdrop-blur-sm border border-transparent hover:border-white/10"
                  onClick={(e) => e.preventDefault()}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};
