import React, { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { MENU_ITEMS } from '../../constants/menuItems';

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HamburgerMenu: React.FC<HamburgerMenuProps> = ({ isOpen, onClose }) => {
  const [openSubmenu, setOpenSubmenu] = useState<number | null>(null);

  const toggleSubmenu = (id: number): void => {
    setOpenSubmenu(openSubmenu === id ? null : id);
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div 
        className={`fixed left-0 top-0 h-full w-72 backdrop-blur-xl bg-white/10 border-r border-white/10 shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Menu</h2>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-white/10 rounded-xl transition-all duration-200"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>
        
        <nav className="p-4 overflow-y-auto h-[calc(100%-88px)]">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="mb-2">
              <div 
                className="flex items-center justify-between p-3 hover:bg-white/10 rounded-xl cursor-pointer transition-all duration-200 group backdrop-blur-xl bg-white/5 border border-white/10"
                onClick={() => item.submenu ? toggleSubmenu(item.id) : null}
              >
                <span className="text-white/70 font-medium group-hover:text-white">
                  {item.label}
                </span>
                {item.submenu && (
                  <ChevronDown 
                    className={`w-4 h-4 text-white/70 transition-transform duration-200 ${
                      openSubmenu === item.id ? 'rotate-180' : ''
                    }`} 
                  />
                )}
              </div>
              
              {item.submenu && (
                <div 
                  className={`ml-4 mt-1 space-y-1 overflow-hidden transition-all duration-200 ${
                    openSubmenu === item.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  {item.submenu.map((subitem) => (
                    <div 
                      key={subitem.id}
                      className="p-2 pl-4 hover:bg-white/10 rounded-xl cursor-pointer text-white/70 text-sm transition-all duration-200 hover:text-white backdrop-blur-xl bg-white/5 border border-white/10"
                    >
                      {subitem.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
};