import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { EDITORIAL_EASE } from './EditorialReveal';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          className="fixed bottom-5 inset-x-4 sm:inset-x-auto sm:end-6 z-50 max-w-[420px] rounded-xl bg-[#161513] dark:bg-[#FAF8F4] text-[#F5F2EB] dark:text-[#11100F] border border-[rgba(245,242,235,0.14)] dark:border-[rgba(17,16,15,0.14)] px-4 py-3 flex items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-2 text-[13.5px] font-medium leading-snug">
            <Check className="w-4 h-4 text-[#FF4D1C] shrink-0" />
            <span>{message}</span>
          </span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="p-1 opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
