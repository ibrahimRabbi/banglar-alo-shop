'use client';
import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** product.sizeGuide (image URL). Na thakle kichui render hoy na. */
  sizeChartImage?: string;
  productTitle?: string;
  categoryLabel?: string;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose, sizeChartImage, productTitle, categoryLabel }) => {
  if (!sizeChartImage) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25 }}
            className="relative bg-white w-full max-w-xl max-h-[90vh] flex flex-col p-6 sm:p-8 z-10 shadow-2xl border border-zinc-200"
          >
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 shrink-0">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light truncate">
                  {categoryLabel ? `${categoryLabel} · ` : ''}Verified Guide
                </p>
                <h3 className="text-base sm:text-lg uppercase tracking-[0.16em] font-light text-zinc-900 mt-1">Size Guide</h3>
                {productTitle && <p className="text-[11px] text-zinc-500 font-light mt-0.5 truncate">{productTitle}</p>}
              </div>
              <button onClick={onClose} className="p-1.5 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer" aria-label="Close modal">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 overflow-auto border border-zinc-100 bg-zinc-50">
              <img src={sizeChartImage} alt={`${productTitle ?? 'Product'} size chart`} className="w-full h-auto block" referrerPolicy="no-referrer" />
            </div>

            <div className="mt-5 pt-4 border-t border-zinc-100 text-[11px] text-zinc-500 font-light leading-relaxed shrink-0">
              <p>
                <strong>Customer Protection:</strong> If you receive an item with incorrect specifications or fit, you can request a free swap within 14 days of delivery.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SizeGuideModal;