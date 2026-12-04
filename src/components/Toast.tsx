import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="w-4 h-4 text-[#C59B56] shrink-0" />,
          error: <AlertCircle className="w-4 h-4 text-[#3B1020] shrink-0" />,
          info: <Info className="w-4 h-4 text-[#2A0D18] shrink-0" />
        };

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 p-4 bg-[#FAF3EB] text-[#2A0D18] border border-[#E5D7C8] border-l-4 border-l-[#3B1020] shadow-2xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-3"
          >
            <div className="pt-0.5">{icons[toast.type]}</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold tracking-wider uppercase text-[#3B1020]">
                {toast.title}
              </h4>
              {toast.description && (
                <p className="mt-1 text-xs text-[#6B4C58] leading-relaxed font-medium">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-[#6B4C58] hover:text-[#2A0D18] transition-colors p-0.5 cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
