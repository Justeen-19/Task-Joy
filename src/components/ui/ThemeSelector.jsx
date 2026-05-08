import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import { FiChevronDown } from 'react-icons/fi';

const ThemeSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { mode, setMode } = useThemeStore();

  const modes = [
    { id: 'child', label: '👶 Child Mode', emoji: '🎨' },
    { id: 'teen', label: '👦 Teen Mode', emoji: '💜' },
    { id: 'adult', label: '👔 Adult Mode', emoji: '💼' },
    { id: 'senior', label: '👴 Senior Mode', emoji: '🔍' },
  ];

  const currentMode = modes.find((m) => m.id === mode);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all hover:opacity-80"
        style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
      >
        <span className="text-lg">{currentMode?.emoji}</span>
        <FiChevronDown
          size={18}
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s',
          }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full right-0 mt-2 w-48 rounded-lg shadow-xl z-50 overflow-hidden"
            style={{ backgroundColor: '#FFFFFF' }}
          >
            {modes.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setMode(m.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 transition-colors ${
                  mode === m.id ? 'opacity-100 font-bold' : 'opacity-70 hover:opacity-100'
                }`}
                style={{
                  backgroundColor: mode === m.id ? 'rgba(0,0,0,0.05)' : 'transparent',
                }}
              >
                <span className="text-lg mr-2">{m.emoji}</span>
                {m.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSelector;
