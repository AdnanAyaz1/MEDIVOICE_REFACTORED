'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
  if (!content) return null;

  return (
    <div
      className={cn(
        'markdown-body text-sm text-slate-700 leading-relaxed space-y-3',
        className
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ ...props }) => (
            <h1 className="text-lg font-bold text-slate-900 border-b border-[rgba(13,148,136,0.12)] pb-1.5 mt-4 mb-2 first:mt-0 tracking-tight" {...props} />
          ),
          h2: ({ ...props }) => (
            <h2 className="text-base font-semibold text-slate-900 mt-3.5 mb-1.5 first:mt-0" {...props} />
          ),
          h3: ({ ...props }) => (
            <h3 className="text-sm font-semibold text-[#0d9488] mt-3 mb-1 first:mt-0" {...props} />
          ),
          h4: ({ ...props }) => (
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mt-2.5 mb-1" {...props} />
          ),
          p: ({ ...props }) => (
            <p className="text-sm text-slate-700 leading-relaxed mb-2.5 last:mb-0" {...props} />
          ),
          ul: ({ ...props }) => (
            <ul className="list-disc list-inside space-y-1 my-2 pl-1.5 text-sm text-slate-700" {...props} />
          ),
          ol: ({ ...props }) => (
            <ol className="list-decimal list-inside space-y-1 my-2 pl-1.5 text-sm text-slate-700" {...props} />
          ),
          li: ({ ...props }) => (
            <li className="leading-relaxed" {...props} />
          ),
          blockquote: ({ ...props }) => (
            <blockquote
              className="border-l-4 border-[#0d9488] bg-[rgba(13,148,136,0.04)] pl-3.5 py-1.5 my-2.5 rounded-r-lg italic text-slate-600 text-sm"
              {...props}
            />
          ),
          code: ({ className: codeClassName, children, ...props }) => {
            const isInline = !codeClassName && typeof children === 'string' && !children.includes('\n');
            if (isInline) {
              return (
                <code
                  className="px-1.5 py-0.5 rounded-md text-xs font-mono font-medium bg-[rgba(13,148,136,0.08)] text-[#0d9488] border border-[rgba(13,148,136,0.15)]"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <code className={cn('font-mono text-xs text-slate-800', codeClassName)} {...props}>
                {children}
              </code>
            );
          },
          pre: ({ ...props }) => (
            <pre
              className="p-3.5 my-3 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto border border-slate-800 shadow-inner"
              {...props}
            />
          ),
          table: ({ ...props }) => (
            <div className="my-3 overflow-x-auto rounded-xl border border-[rgba(13,148,136,0.12)]">
              <table className="w-full text-xs text-left" {...props} />
            </div>
          ),
          thead: ({ ...props }) => (
            <thead className="bg-slate-50/90 text-slate-700 font-semibold border-b border-[rgba(13,148,136,0.12)]" {...props} />
          ),
          tbody: ({ ...props }) => (
            <tbody className="divide-y divide-slate-100 bg-white" {...props} />
          ),
          tr: ({ ...props }) => (
            <tr className="hover:bg-slate-50/50 transition-colors" {...props} />
          ),
          th: ({ ...props }) => (
            <th className="px-3 py-2 text-slate-800 font-semibold whitespace-nowrap" {...props} />
          ),
          td: ({ ...props }) => (
            <td className="px-3 py-2 text-slate-600 whitespace-nowrap" {...props} />
          ),
          hr: ({ ...props }) => (
            <hr className="my-4 border-[rgba(13,148,136,0.12)]" {...props} />
          ),
          a: ({ ...props }) => (
            <a
              className="text-[#0d9488] font-medium hover:underline inline-flex items-center gap-0.5"
              target="_blank"
              rel="noopener noreferrer"
              {...props}
            />
          ),
          strong: ({ ...props }) => (
            <strong className="font-semibold text-slate-900" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
