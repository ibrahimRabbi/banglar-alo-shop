'use client';
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, X } from 'lucide-react';
import { DISTRICTS } from '@/data/district';
import type { Address } from '@/types';

type FormValues = Omit<Address, '_id'>;
const EMPTY: FormValues = { fullName: '', phoneNumber: '', district: '', address: '', additionalInstruction: '' };

const labelClass = 'block text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-light mb-2';
const inputClass =
    'w-full bg-white border border-zinc-200 px-3.5 py-3 text-xs tracking-wider text-zinc-700 placeholder:text-zinc-300 focus:outline-none focus:border-zinc-900 transition-colors';

const validate = (v: FormValues) => {
    const e: Partial<Record<keyof FormValues, string>> = {};
    if (!v.fullName.trim()) e.fullName = 'Name is required';
    if (!v.phoneNumber) e.phoneNumber = 'Phone number is required';
    else if (!/^\d{11}$/.test(v.phoneNumber)) e.phoneNumber = 'Please enter a valid 11-digit number';
    if (!v.district) e.district = 'District is required';
    if (!v.address.trim()) e.address = 'Address is required';
    return e;
};

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (address: FormValues) => void;
}

export const CheckoutAddressModal: React.FC<Props> = ({ isOpen, onClose, onAdd }) => {
    const [values, setValues] = useState<FormValues>(EMPTY);
    const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});

    const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
        setValues((v) => ({ ...v, [key]: value }));
        if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    };

    const reset = () => {
        setValues(EMPTY);
        setErrors({});
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length > 0) return;
        onAdd({ ...values, fullName: values.fullName.trim(), address: values.address.trim(), additionalInstruction: values.additionalInstruction?.trim() });
        reset();
        onClose();
    };

    const err = (k: keyof FormValues) => errors[k] && <p className="text-[10px] text-red-500 font-light tracking-wide mt-1.5">{errors[k]}</p>;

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
                        className="relative bg-white w-full max-w-lg max-h-[92vh] overflow-y-auto p-6 sm:p-8 z-10 shadow-2xl border border-zinc-200"
                    >
                        <button onClick={onClose} className="absolute top-5 right-5 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer" aria-label="Close modal">
                            <X className="w-5 h-5" />
                        </button>

                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-3">
                                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light">Delivery Details</p>
                            </div>
                            <h2 className="text-xl uppercase tracking-[0.2em] font-light text-zinc-800">Add New Address</h2>
                            <div className="flex items-center gap-2 mt-3">
                                <div className="w-8 h-px bg-zinc-200" />
                                <div className="w-2 h-px bg-zinc-400" />
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} noValidate className="space-y-5">
                            <div>
                                <label className={labelClass} htmlFor="ck-name">Full Name</label>
                                <input id="ck-name" className={inputClass} placeholder="Ex: Ibrahim Rabbi" value={values.fullName} onChange={(e) => set('fullName', e.target.value)} />
                                {err('fullName')}
                            </div>

                            <div>
                                <label className={labelClass} htmlFor="ck-phone">Phone Number</label>
                                <input
                                    id="ck-phone"
                                    inputMode="numeric"
                                    maxLength={11}
                                    className={inputClass}
                                    placeholder="Ex: 01849478744"
                                    value={values.phoneNumber}
                                    onChange={(e) => set('phoneNumber', e.target.value.replace(/\D/g, ''))}
                                />
                                {err('phoneNumber')}
                            </div>

                            <div>
                                <label className={labelClass} htmlFor="ck-district">City / District</label>
                                <select id="ck-district" className={`${inputClass} ${values.district ? '' : 'text-zinc-300'}`} value={values.district} onChange={(e) => set('district', e.target.value)}>
                                    <option value="">Select district</option>
                                    {DISTRICTS.map((d:any) => (
                                        <option key={d} value={d}>{d}</option>
                                    ))}
                                </select>
                                {err('district')}
                            </div>

                            <div>
                                <label className={labelClass} htmlFor="ck-address">Address</label>
                                <textarea id="ck-address" rows={3} className={`${inputClass} resize-none`} placeholder="House no / street / area" value={values.address} onChange={(e) => set('address', e.target.value)} />
                                {err('address')}
                            </div>

                            <div>
                                <label className={labelClass} htmlFor="ck-note">
                                    Additional Instruction <span className="normal-case tracking-normal text-zinc-300">(optional)</span>
                                </label>
                                <input id="ck-note" className={inputClass} placeholder="Ex: near blue mosque, 3rd floor" value={values.additionalInstruction} onChange={(e) => set('additionalInstruction', e.target.value)} />
                            </div>

                            <div className="flex gap-4 pt-6 border-t border-zinc-100">
                                <button type="button" onClick={reset} className="flex-1 text-[10px] uppercase tracking-[0.25em] font-light cursor-pointer text-zinc-400 border border-zinc-200 py-3 hover:text-zinc-800 hover:border-zinc-700 transition-all duration-200">
                                    Reset
                                </button>
                                <button type="submit" className="flex-1 text-[10px] cursor-pointer uppercase tracking-[0.25em] font-light text-white bg-zinc-800 border border-zinc-800 py-3 hover:bg-zinc-950 transition-all duration-200">
                                    Add Address
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CheckoutAddressModal;