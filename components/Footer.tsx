
'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  RefreshCw,
  Headphones,
  Award,
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';

import { DEPARTMENTS } from '@/data/storeContent';
import { useGoHome, useSetDepartment } from '@/utils/Useshop';
import { openPanel } from '@/utils/Uipanal';
import { showToast } from '@/utils/Toast';
import Link from 'next/link';

const scrollToDeals = () =>
  document.getElementById('mega-offers-section')?.scrollIntoView({
    behavior: 'smooth',
  });

const TRUST_ITEMS = [
  {
    Icon: Truck,
    title: 'Nationwide Delivery',
    text: 'Free shipping on orders over ৳ 3,000',
  },
  {
    Icon: ShieldCheck,
    title: 'Cash on Delivery (COD)',
    text: 'Pay safely upon doorstep delivery',
  },
  {
    Icon: RefreshCw,
    title: '14-Day Easy Return',
    text: 'Full refund or size/spec exchange',
  },
  {
    Icon: Award,
    title: '100% Genuine Brands',
    text: 'Direct manufacturer warranties',
  },
];

export const Footer: React.FC = () => {
  const departments = DEPARTMENTS;

  const onGoHome = useGoHome();
  const onSelectDepartment = useSetDepartment();

  const onOpenMemberPortal = () => openPanel('signin');

  const onSubscribe = (_email: string) =>
    showToast('Subscribed to BAIT Marketplace deals alert.', 'success');

  const onViewDeals = scrollToDeals;

  const helpDesk = 'Customer Help Desk: 09612-BAIT-ONLINE (9am - 10pm)';

  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) return;

    onSubscribe(email);
    setEmail('');
  };

  const half = Math.ceil(departments.length / 2);

  const colOne = departments.slice(0, half);
  const colTwo = departments.slice(half);

  const linkBtn =
    'hover:text-white transition-colors cursor-pointer';

  return (
    <footer className="bg-zinc-950 text-white pt-14 pb-12 border-t border-zinc-900">
      <div className="w-[94%] sm:w-[92%] mx-auto">

        {/* Trust Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-zinc-800 text-center md:text-left">
          {TRUST_ITEMS.map(({ Icon, title, text }) => (
            <div
              key={title}
              className="flex items-center justify-center md:justify-start gap-3"
            >
              <Icon className="w-5 h-5 text-zinc-300 shrink-0" />

              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] font-normal text-zinc-100">
                  {title}
                </p>

                <p className="text-[10px] text-zinc-400 font-light mt-0.5">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 py-12 border-b border-zinc-800">

          {/* Brand & Contact Information */}
          <div className="md:col-span-4 space-y-3">

            <button
              onClick={onGoHome}
              className="text-left cursor-pointer"
            >
              <h2 className="text-lg sm:text-2xl font-medium tracking-[0.28em] uppercase select-none whitespace-nowrap text-green-700">
                BANGLAR ALO <span className='text-red-600'>SHOP</span>
              </h2>
            </button>

            <p className="text-xs font-light text-zinc-400 leading-relaxed max-w-sm">
              Traditional multi-department e-commerce destination
              with a refined monochrome aesthetic. Serving customers
              with clothing, grocery, electronics, household, sports
              and personal care.
            </p>

            {/* Contact Information */}
            <div className="pt-2 space-y-3 text-xs text-zinc-500 font-light">

              {/* Customer Help Desk */}
              {/* <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-zinc-400 shrink-0" />

                <span>{helpDesk}</span>
              </div> */}

              {/* Business Address */}
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />

                <span className="leading-relaxed">
                  31/1 Sharif Complex, 5th Floor, Purana Paltan,
                  Dhaka 1000, Bangladesh.
                </span>
              </div>

              {/* Email Address */}
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-zinc-400 shrink-0" />

                <Link
                  href="mailto:contact@banglaraloit.com"
                  className="hover:text-white transition-colors break-all"
                >
                  contact@banglaraloit.com
                </Link>
              </div>

              {/* Phone Number */}
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" />

                <a
                  href="tel:+8801711006214"
                  className="hover:text-white transition-colors"
                >
                  +880 1711-006214
                </a>
              </div>

            </div>
          </div>

          {/* Departments */}
          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 font-medium">
              Departments
            </h4>

            <ul className="space-y-1.5 text-xs font-light text-zinc-400">
              {colOne.map((d) => (
                <li key={d.key}>
                  <button
                    onClick={() => onSelectDepartment(d.key)}
                    className={linkBtn}
                  >
                    {d.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* More & Deals */}
          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 font-medium">
              More & Deals
            </h4>

            <ul className="space-y-1.5 text-xs font-light text-zinc-400">
              {colTwo.map((d) => (
                <li key={d.key}>
                  <button
                    onClick={() => onSelectDepartment(d.key)}
                    className={linkBtn}
                  >
                    {d.label}
                  </button>
                </li>
              ))}

              <li>
                <button onClick={onViewDeals} className={linkBtn}>
                  Lightning Deals
                </button>
              </li>

              <li>
                <button
                  onClick={onOpenMemberPortal}
                  className={linkBtn}
                >
                  Member Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 font-medium">
              Flash Deal Alerts
            </h4>

            <p className="text-xs font-light text-zinc-400 leading-relaxed">
              Get notified when price drops occur across grocery,
              electronics, home appliances and seasonal drops.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex border border-zinc-800 focus-within:border-zinc-500 mt-2"
            >
              <input
                type="email"
                required
                placeholder="YOUR EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none flex-1 tracking-wider min-w-0"
              />

              <button
                type="submit"
                className="bg-white text-zinc-950 px-4 flex items-center justify-center hover:bg-zinc-200 transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-light text-zinc-500 gap-3">

          <p>
            © 2026 Banglar alo IT. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span>Official Authorised Store</span>
            <span>All Prices in BDT (৳)</span>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
