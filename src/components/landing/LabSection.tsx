'use client';

import { motion } from 'framer-motion';
import { ARTICLES, EASE } from '@/constants';

export function LabSection() {
  return (
    <section className="py-16 md:py-24 relative">
      <div className="max-w-container-max mx-auto px-4 md:px-10 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-secondary/40" />
              <span className="text-xs font-semibold text-secondary uppercase tracking-[0.2em]">
                Latest from the Lab
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface">
              Latest from the Lab
            </h2>
          </div>
          <motion.a
            href="#"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-secondary/80 transition-colors group"
            whileHover={{ x: 4 }}
          >
            View All
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Articles grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {ARTICLES.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: EASE }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden mb-4 aspect-[16/10]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Hover arrow */}
                <motion.div
                  className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  initial={{ y: 10 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <svg className="w-4 h-4 text-on-surface" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.div>
              </div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-semibold text-secondary">{article.category}</span>
                <span className="text-xs text-on-surface-variant/40">&bull;</span>
                <span className="flex items-center gap-1 text-xs text-on-surface-variant/60">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {article.readTime}
                </span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1 group-hover:text-secondary transition-colors duration-300">
                {article.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {article.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Mobile view all */}
        <div className="md:hidden mt-8 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-secondary"
          >
            View All Articles
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

