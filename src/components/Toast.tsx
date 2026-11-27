import { CheckCircle } from 'energy-icons/icons/check-circle';
import { Close } from 'energy-icons/icons/close';
import { useCart } from '../context/CartContext';

export function Toast() {
  const { toast, openDrawer, dismissToast } = useCart();

  if (!toast) return null;

  return (
    <output
      aria-live="polite"
      className="fixed bottom-5 right-5 z-40 flex max-w-sm items-center gap-3 rounded-2xl border border-honey-light/35 bg-berry-deep px-4 py-3 text-cream shadow-xl"
    >
      <span className="text-honey-light">
        <CheckCircle size={19} weight="bold" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-white">{toast.message}</p>
        <p className="truncate text-xs text-cream/80">{toast.detail}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          dismissToast();
          openDrawer();
        }}
        className="shrink-0 cursor-pointer rounded-full bg-honey-light px-3 py-1.5 text-xs font-bold text-berry-deep transition-colors hover:bg-white"
      >
        View bag
      </button>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="cursor-pointer p-1 text-cream/70 hover:text-white"
      >
        <Close size={14} aria-hidden="true" />
      </button>
    </output>
  );
}
