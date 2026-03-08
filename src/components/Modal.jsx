import { useEffect } from 'react';
import Button from './Button';

export default function Modal({ isOpen, onClose, title, children }) {
  // Modal açılınca arkadaki sayfa kaymasın
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100 border border-gray-100">
        
        {/* Başlık */}
        <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
        </div>

        {/* İçerik */}
        <div className="p-6 text-gray-600">
          {children}
        </div>

        {/* Alt Buton */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end">
          <Button onClick={onClose} variant="primary" className="py-2 px-6 text-sm">
            Tamam
          </Button>
        </div>
      </div>
    </div>
  );
}