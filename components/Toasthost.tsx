'use client';
import { TOAST_EVENT, ToastType } from '@/utils/Toast';
import React, { useEffect, useState } from 'react';
 

interface Toast { id: string; text: string; type: ToastType }

// Root layout-e ekbar boshao: <ToastHost />
export const ToastHost: React.FC = () => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    useEffect(() => {
        const handler = (e: Event) => {
            const { text, type } = (e as CustomEvent).detail as { text: string; type: ToastType };
            const id = Math.random().toString(36).substring(2, 9);
            setToasts((p) => [...p, { id, text, type }]);
            setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3200);
        };
        window.addEventListener(TOAST_EVENT, handler);
        return () => window.removeEventListener(TOAST_EVENT, handler);
    }, []);

    return (
        <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4">
            {toasts.map((t) => (
                <div
                    key={t.id}
                    className={`pointer-events-auto px-4 py-3 text-xs uppercase tracking-[0.15em] font-light shadow-xl transition-all duration-300 border flex items-center justify-between gap-3 ${t.type === 'error' ? 'bg-zinc-900 text-red-300 border-red-900/40' : 'bg-zinc-900 text-zinc-100 border-zinc-800'
                        }`}
                >
                    <span>{t.text}</span>
                    <span className="text-[10px] text-zinc-500">BAIT</span>
                </div>
            ))}
        </div>
    );
};

export default ToastHost;