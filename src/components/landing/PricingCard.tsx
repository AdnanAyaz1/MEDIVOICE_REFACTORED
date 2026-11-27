'use client';

import { motion } from 'framer-motion';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { EASE } from '@/constants/landing';
import type { Plan } from '@/types/landing';

interface PricingCardProps {
  plan: Plan;
  index: number;
  isAnnual: boolean;
}

export function PricingCard({ plan, index, isAnnual }: PricingCardProps) {
  const displayPrice = () => {
    if (plan.price === 'Custom') return 'Custom';
    if (!isAnnual) return plan.price;
    if (plan.name === 'Starter') return '$399';
    if (plan.name === 'Professional') return '$1,039';
    return plan.price;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: EASE }}
      className={`relative rounded-3xl p-8 overflow-hidden transition-all duration-300 ${
        plan.popular
          ? 'bg-white border-2 border-[#0d9488] shadow-[0_20px_60px_-15px_rgba(13,148,136,0.25)] md:-translate-y-2'
          : 'bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50'
      }`}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <div className="absolute top-0 right-0">
          <div className="bg-gradient-to-l from-[#0d9488] to-[#0f766e] text-white text-[11px] font-bold px-4 py-1.5 rounded-bl-2xl shadow-sm flex items-center gap-1.5">
            <Sparkles className="w-3 h-3" />
            <span>Most Popular</span>
          </div>
        </div>
      )}

      {/* Plan Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 mb-1.5">{plan.name}</h3>
        <p className="text-xs text-slate-500 min-h-[32px] leading-relaxed">{plan.description}</p>
      </div>

      {/* Price Display */}
      <div className="mb-6 pb-6 border-b border-slate-100">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {displayPrice()}
          </span>
          {plan.period && (
            <span className="text-xs text-slate-500 font-medium">
              {isAnnual ? '/mo (billed annually)' : plan.period}
            </span>
          )}
        </div>
      </div>

      {/* Feature Bullet List */}
      <ul className="space-y-3.5 mb-8">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <div
              className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                plan.popular ? 'bg-teal-100 text-[#0d9488]' : 'bg-slate-100 text-slate-600'
              }`}
            >
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </div>
            <span className="text-xs font-medium text-slate-700 leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Action Button */}
      <a
        href={`/signup?plan=${plan.name.toLowerCase()}`}
        className={`group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-xs tracking-wide transition-all ${
          plan.popular
            ? 'bg-gradient-to-r from-[#0d9488] to-[#0f766e] text-white shadow-lg shadow-teal-700/25 hover:shadow-xl hover:shadow-teal-700/35 hover:-translate-y-0.5'
            : 'bg-slate-100 hover:bg-slate-200/80 text-slate-800'
        }`}
      >
        <span>{plan.cta}</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </a>
    </motion.div>
  );
}
