import type { FC } from 'react';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/data/catalog';
import { format, strings } from '@/i18n';

interface CheckoutButtonProps {
  total: number;
  disabled?: boolean;
}

/** Primary CTA — triggers a simple confirmation toast. */
export const CheckoutButton: FC<CheckoutButtonProps> = ({ total, disabled }) => {
  const { showToast } = useToast();
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() =>
        showToast(format(strings.toasts.checkout, { total: formatPrice(total) }))
      }
      className="flex h-12 w-full items-center justify-center rounded-button bg-brand px-4 text-[17px] font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
    >
      {strings.actions.checkout}
    </button>
  );
};
