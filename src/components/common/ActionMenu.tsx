import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MoreVertical } from 'lucide-react';
import type { Employee } from '../../types';
import { ACTIONS } from '../../constants/actions';

interface ActionMenuProps {
  employee: Employee;
  onAction: (actionId: string, employee: Employee) => void;
}

export const ActionMenu: React.FC<ActionMenuProps> = ({ employee, onAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

  const handleAction = (actionId: string) => {
    onAction(actionId, employee);
    setIsOpen(false);
  };

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setMenuPosition({ top: rect.bottom + window.scrollY, left: rect.right - 224 }); // 224 = menu width
    }
  }, [isOpen]);

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 rounded-xl transition-all duration-300 relative group"
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
        aria-label="More actions"
      >
        <MoreVertical className="w-5 h-5 text-gray-300 relative z-10 group-hover:text-white transition-colors duration-300" />
      </button>

      {isOpen &&
        createPortal(
          <>
            {/* overlay to close menu */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* actual menu */}
            <div
              className="absolute z-50 w-56 rounded-2xl py-2"
              style={{
                top: menuPosition.top,
                left: menuPosition.left,
                background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.95))',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 1px rgba(255, 255, 255, 0.1) inset',
                animation: 'slideIn 0.2s ease-out',
              }}
            >
              <div className="px-3 py-2 mb-1">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Actions
                </p>
              </div>
              {ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.id}
                    onClick={() => handleAction(action.id)}
                    className="w-full px-4 py-3 text-left flex items-center space-x-3 transition-all duration-200 relative group mx-1 rounded-xl"
                  >
                    <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200"
                         style={{ background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.15), rgba(168, 85, 247, 0.15))' }} />
                    <div
                      className="relative z-10 p-2 rounded-lg transition-all duration-200"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      <Icon className={`w-4 h-4 ${action.color} group-hover:scale-110 transition-transform duration-200`} />
                    </div>
                    <span className="text-gray-300 font-medium relative z-10 group-hover:text-white transition-colors duration-200">
                      {action.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </>,
          document.body
        )}

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </>
  );
};
