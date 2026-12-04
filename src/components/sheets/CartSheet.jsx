import React from 'react';
import { Trash2, ShoppingBag } from 'lucide-react';
import { BottomSheet } from './BottomSheet';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

export function CartSheet({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQty,
  onCheckout,
}) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Your Glam Cart"
      subtitle={`${cartItems.reduce((s, i) => s + i.qty, 0)} item(s) ready`}
      footer={
        cartItems.length > 0 ? (
          <Button variant="primary" className="w-full" onClick={() => onCheckout(subtotal)}>
            Place Order • ${subtotal.toFixed(2)}
          </Button>
        ) : (
          <Button variant="secondary" className="w-full" onClick={onClose}>
            Keep Browsing
          </Button>
        )
      }
    >
      {cartItems.length === 0 ? (
        <div className="py-10 text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-surface-low mx-auto flex items-center justify-center text-muted">
            <ShoppingBag className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="text-sm font-bold text-ink">Your cart is empty</p>
          <p className="text-xs text-muted">Add Junkyard sets, shirts, or socks from the Shop.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {cartItems.map((item) => (
            <div
              key={`${item.id}-${item.variant}`}
              className="p-3 rounded-card bg-surface-low border border-border flex items-center gap-3"
            >
              <div className="w-14 h-14 rounded-2xl overflow-hidden bg-surface shrink-0">
                <SafeImage src={item.image} alt={item.name} width={56} height={56} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-ink truncate">{item.name}</p>
                <p className="text-[11px] text-muted">Size: {item.variant}</p>
                <p className="text-xs font-extrabold text-primary tabular-nums mt-0.5">
                  ${(item.price * item.qty).toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={`Decrease quantity for ${item.name}`}
                  onClick={() => onUpdateQty(item.id, item.variant, item.qty - 1)}
                  className="w-8 h-8 rounded-full bg-surface border border-border text-xs font-bold"
                >
                  -
                </button>
                <span className="w-5 text-center text-xs font-bold tabular-nums">{item.qty}</span>
                <button
                  type="button"
                  aria-label={`Increase quantity for ${item.name}`}
                  onClick={() => onUpdateQty(item.id, item.variant, item.qty + 1)}
                  className="w-8 h-8 rounded-full bg-surface border border-border text-xs font-bold"
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => onRemoveItem(item.id, item.variant)}
                  className="w-8 h-8 rounded-full text-danger hover:bg-surface flex items-center justify-center ml-1"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </BottomSheet>
  );
}
