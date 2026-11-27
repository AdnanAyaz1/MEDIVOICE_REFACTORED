import type { AuthDividerProps } from '@/types';

export function AuthDivider({ label = 'or continue with' }: AuthDividerProps) {
  return (
    <div className="relative my-3 flex items-center justify-center">
      <div className="w-full border-t border-slate-200" />
      <span className="absolute bg-white px-2.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
        {label}
      </span>
    </div>
  );
}
