'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    Store,
    User,
    Mail,
    Phone,
    MapPin,
    Globe,
    LockKeyhole,
    ArrowRight,
    ArrowLeft,
    CheckCircle2,
    Building2,
} from 'lucide-react';

interface SellerForm {
    storeName: string;
    ownerName: string;
    email: string;
    phone: string;
    category: string;
    address: string;
    website: string;
    password: string;
    confirmPassword: string;
}

const initialValues: SellerForm = {
    storeName: '',
    ownerName: '',
    email: '',
    phone: '',
    category: '',
    address: '',
    website: '',
    password: '',
    confirmPassword: '',
};

const inputClass =
    'w-full border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900';

const labelClass =
    'mb-2 block text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-600';

export default function CreateSellerPage() {
    const [form, setForm] = useState<SellerForm>(initialValues);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError('');
        setSuccess(false);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (form.password.length < 8) {
            setError('Password must be at least 8 characters.');
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError('Password and confirm password do not match.');
            return;
        }

        // TODO: Connect your seller registration API here.
        console.log('Seller registration data:', {
            ...form,
            confirmPassword: undefined,
        });

        setSuccess(true);
    };

    return (
        <main className="min-h-screen bg-zinc-50 pb-16 sm:pt-16 lg:pt-16">
            <div className="mx-auto w-[94%] max-w-6xl sm:w-[90%]">

                <Link
                    href="/"
                    className="mb-7 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-zinc-500 transition hover:text-zinc-950"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Store
                </Link>

                <div className="grid overflow-hidden border border-zinc-200 bg-white shadow-sm lg:grid-cols-[0.85fr_1.15fr]">

                    {/* Left branding section */}
                    <aside className="relative flex flex-col justify-between overflow-hidden bg-zinc-950 p-7 text-white sm:p-10 lg:p-12">

                        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
                        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

                        <div className="relative z-10">
                            <div className="mb-8 flex h-12 w-12 items-center justify-center border border-zinc-700">
                                <Store className="h-5 w-5" />
                            </div>

                            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                                BAIT Marketplace
                            </p>

                            <h1 className="text-3xl font-light uppercase leading-tight tracking-[0.12em] sm:text-4xl">
                                Start Selling.
                                <br />
                                Start Growing.
                                <br />
                                <span className="text-zinc-500">With BAIT.</span>
                            </h1>

                            <p className="mt-6 max-w-sm text-sm font-light leading-7 text-zinc-400">
                                Bring your products to BAIT Marketplace.
                                Create your seller profile and build your
                                business presence online.
                            </p>
                        </div>

                        <div className="relative z-10 mt-14 space-y-6 lg:mt-24">
                            {[
                                'Reach more potential customers',
                                'Showcase your products online',
                                'Grow your business with BAIT',
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-zinc-400" />
                                    <span className="text-xs font-light tracking-wide text-zinc-300">
                                        {item}
                                    </span>
                                </div>
                            ))}

                            <div className="border-t border-zinc-800 pt-6">
                                <p className="text-[9px] uppercase tracking-[0.25em] text-zinc-500">
                                    Your Business. Your Growth.
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* Right form section */}
                    <section className="p-6 sm:p-10 lg:p-12">

                        <div className="mb-8">
                            <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                                Seller Registration
                            </p>

                            <h2 className="text-2xl font-light uppercase tracking-[0.12em] text-zinc-900 sm:text-3xl">
                                Create Seller Account
                            </h2>

                            <p className="mt-3 text-xs font-light leading-6 text-zinc-500">
                                Tell us about your business and complete
                                your seller registration.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">

                            {/* Business details */}
                            <div>
                                <div className="mb-5 flex items-center gap-2 border-b border-zinc-100 pb-3">
                                    <Building2 className="h-4 w-4 text-zinc-500" />
                                    <h3 className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-800">
                                        Business Details
                                    </h3>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className={labelClass} htmlFor="storeName">
                                            Store / Business Name *
                                        </label>
                                        <input
                                            id="storeName"
                                            name="storeName"
                                            value={form.storeName}
                                            onChange={handleChange}
                                            placeholder="e.g. Your Store Name"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass} htmlFor="category">
                                            Business Category *
                                        </label>
                                        <select
                                            id="category"
                                            name="category"
                                            value={form.category}
                                            onChange={handleChange}
                                            className={`${inputClass} ${!form.category ? 'text-zinc-400' : ''}`}
                                            required
                                        >
                                            <option value="" disabled>
                                                Select a category
                                            </option>
                                            <option value="clothing">Clothing & Fashion</option>
                                            <option value="grocery">Grocery & Food</option>
                                            <option value="electronics">Electronics</option>
                                            <option value="household">Home & Household</option>
                                            <option value="beauty">Beauty & Personal Care</option>
                                            <option value="sports-fitness">Sports & Lifestyle</option>
                                            <option value="stationary">Stationary</option>
                                            <option value="printing-packaging">printing & packaging</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className={labelClass} htmlFor="address">
                                            Business Address *
                                        </label>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-3.5 h-4 w-4 text-zinc-400" />
                                            <input
                                                id="address"
                                                name="address"
                                                value={form.address}
                                                onChange={handleChange}
                                                placeholder="Enter your business address"
                                                className={`${inputClass} pl-11`}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelClass} htmlFor="website">
                                            Website / Social Link
                                            <span className="ml-1 normal-case tracking-normal text-zinc-400">
                                                (Optional)
                                            </span>
                                        </label>
                                        <div className="relative">
                                            <Globe className="absolute left-4 top-3.5 h-4 w-4 text-zinc-400" />
                                            <input
                                                id="website"
                                                name="website"
                                                type="url"
                                                value={form.website}
                                                onChange={handleChange}
                                                placeholder="https://yourstore.com"
                                                className={`${inputClass} pl-11`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Owner details */}
                            <div>
                                <div className="mb-5 flex items-center gap-2 border-b border-zinc-100 pb-3">
                                    <User className="h-4 w-4 text-zinc-500" />
                                    <h3 className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-800">
                                        Owner Information
                                    </h3>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className={labelClass} htmlFor="ownerName">
                                            Full Name *
                                        </label>
                                        <input
                                            id="ownerName"
                                            name="ownerName"
                                            value={form.ownerName}
                                            onChange={handleChange}
                                            placeholder="Enter your full name"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className={labelClass} htmlFor="email">
                                                Email Address *
                                            </label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-3.5 h-4 w-4 text-zinc-400" />
                                                <input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    value={form.email}
                                                    onChange={handleChange}
                                                    placeholder="you@email.com"
                                                    className={`${inputClass} pl-11`}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className={labelClass} htmlFor="phone">
                                                Phone Number *
                                            </label>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-3.5 h-4 w-4 text-zinc-400" />
                                                <input
                                                    id="phone"
                                                    name="phone"
                                                    type="tel"
                                                    value={form.phone}
                                                    onChange={handleChange}
                                                    placeholder="01XXXXXXXXX"
                                                    pattern="01[3-9][0-9]{8}"
                                                    title="Enter a valid Bangladesh phone number."
                                                    className={`${inputClass} pl-11`}
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <div className="mb-5 flex items-center gap-2 border-b border-zinc-100 pb-3">
                                    <LockKeyhole className="h-4 w-4 text-zinc-500" />
                                    <h3 className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-800">
                                        Account Security
                                    </h3>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className={labelClass} htmlFor="password">
                                            Password *
                                        </label>
                                        <input
                                            id="password"
                                            name="password"
                                            type="password"
                                            value={form.password}
                                            onChange={handleChange}
                                            placeholder="Create a password"
                                            minLength={8}
                                            autoComplete="new-password"
                                            className={inputClass}
                                            required
                                        />
                                        <p className="mt-2 text-[10px] text-zinc-400">
                                            Use at least 8 characters.
                                        </p>
                                    </div>

                                    <div>
                                        <label className={labelClass} htmlFor="confirmPassword">
                                            Confirm Password *
                                        </label>
                                        <input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type="password"
                                            value={form.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="Confirm your password"
                                            minLength={8}
                                            autoComplete="new-password"
                                            className={inputClass}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Feedback */}
                            {error && (
                                <p role="alert" className="border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                                    {error}
                                </p>
                            )}

                            {success && (
                                <p role="status" className="border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-800">
                                    Form validation successful. Connect your seller registration API to complete account creation.
                                </p>
                            )}

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-3 bg-zinc-900 px-6 py-4 text-[10px] font-light uppercase tracking-[0.22em] text-white transition hover:bg-zinc-700"
                            >
                                Create Seller Account
                                <ArrowRight className="h-4 w-4" />
                            </button>

                            <p className="text-center text-[10px] font-light leading-5 text-zinc-400">
                                By creating an account, you agree to BAIT Marketplace&apos;s
                                seller terms and policies.
                            </p>
                        </form>
                    </section>
                </div>

                <p className="mt-8 text-center text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    BAIT Marketplace · Seller Registration
                </p>
            </div>
        </main>
    );
}
