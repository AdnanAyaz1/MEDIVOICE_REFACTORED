'use client';

import { EASE } from '@/constants/landing';
import type { InteractiveFeatureCardProps } from '@/types/landing';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function InteractiveFeatureCard({ feature, index }: InteractiveFeatureCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const { icon: Icon, title, shortDescription, fullDescription, stats } = feature;

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: EASE }}
    >
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="group cursor-pointer relative rounded-2xl bg-white border border-slate-200/90 hover:border-teal-500/50 p-7 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
      >
        {/* Teal Accent Indicator */}
        <div className="absolute left-0 top-0 w-1.5 h-full bg-gradient-to-b from-[#0d9488] via-[#0f766e] to-teal-400 opacity-80 group-hover:opacity-100 transition-opacity" />

        {/* Header with Icon and Title */}
        <div className="relative flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200/60 flex items-center justify-center flex-shrink-0 text-[#0d9488] group-hover:bg-[#0d9488] group-hover:text-white transition-colors duration-200 shadow-sm">
            <Icon className="w-6 h-6" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0d9488] transition-colors">
                {title}
              </h3>
              <div className="w-6 h-6 rounded-lg bg-slate-100 group-hover:bg-teal-50 flex items-center justify-center text-slate-400 group-hover:text-[#0d9488] transition-colors flex-shrink-0 ml-2">
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{shortDescription}</p>
          </div>
        </div>

        {/* Collapsible Deep Details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="pt-5 mt-5 border-t border-slate-100 space-y-4">
                <p className="text-xs text-slate-700 leading-relaxed">{fullDescription}</p>

                {/* Metrics Badges */}
                <div className="grid grid-cols-3 gap-2.5">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-2.5 rounded-xl bg-teal-50/70 border border-teal-100"
                    >
                      <div className="text-base font-extrabold text-[#0d9488] leading-none mb-1">
                        {stat.value}
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
