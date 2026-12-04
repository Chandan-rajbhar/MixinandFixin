import React from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function NotificationsScreen({
  notifications,
  onMarkAllRead,
  onSelectNotification,
}) {
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Notifications</h1>
          <p className="text-xs text-muted mt-0.5 tabular-nums">
            {unreadCount} unread update{unreadCount === 1 ? '' : 's'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="secondary" size="sm" onClick={onMarkAllRead}>
            <CheckCheck className="w-4 h-4" aria-hidden="true" />
            Mark all read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <Card className="py-10 text-center space-y-2">
          <Bell className="w-8 h-8 text-muted mx-auto" aria-hidden="true" />
          <p className="text-sm font-bold text-ink">All caught up</p>
          <p className="text-xs text-muted">Booking alerts and promo drops will appear here.</p>
        </Card>
      ) : (
        <div className="space-y-2.5">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => onSelectNotification(n)}
              className={`w-full text-left rounded-card p-3.5 border shadow-sm transition flex items-start gap-3 ${
                n.unread
                  ? 'bg-primary-tint/50 border-primary/40'
                  : 'bg-surface border-border/80 hover:bg-surface-low'
              }`}
            >
              <div className="w-9 h-9 rounded-badge bg-surface-low text-accent flex items-center justify-center shrink-0 mt-0.5">
                <Bell className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-ink truncate">{n.title}</p>
                  <span className="text-[10px] text-muted shrink-0">{n.time}</span>
                </div>
                <p className="text-xs text-muted mt-1 leading-relaxed">{n.body}</p>
              </div>
              {n.unread && (
                <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0 mt-1.5" aria-label="Unread" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
