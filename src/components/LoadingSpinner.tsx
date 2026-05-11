export const LoadingSpinner = () => (
  <div className="flex items-center gap-3 text-sm text-slate-300">
    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent-gold" />
    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-teal-300 [animation-delay:120ms]" />
    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-orange-400 [animation-delay:240ms]" />
    <span>Engine is recalculating the pool...</span>
  </div>
);


