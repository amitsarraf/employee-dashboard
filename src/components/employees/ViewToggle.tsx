import React from 'react';
import { Grid3x3, LayoutGrid } from 'lucide-react';
import type { ViewType } from '../../types';

interface ViewToggleProps {
  view: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const ViewToggle: React.FC<ViewToggleProps> = ({ view, onViewChange }) => {
  return (
    <div className="flex items-center space-x-2 backdrop-blur-xl bg-white/10 border border-white/10 rounded-2xl shadow-2xl p-1">
      <button
        onClick={() => onViewChange('grid')}
        className={`p-2 rounded-xl transition-all duration-200 ${
          view === 'grid' 
            ? 'bg-white/20 text-white shadow-md' 
            : 'text-white/70 hover:bg-white/10'
        }`}
        aria-label="Grid view"
      >
        <Grid3x3 className="w-5 h-5" />
      </button>
      <button
        onClick={() => onViewChange('tile')}
        className={`p-2 rounded-xl transition-all duration-200 ${
          view === 'tile' 
            ? 'bg-white/20 text-white shadow-md' 
            : 'text-white/70 hover:bg-white/10'
        }`}
        aria-label="Tile view"
      >
        <LayoutGrid className="w-5 h-5" />
      </button>
    </div>
  );
};