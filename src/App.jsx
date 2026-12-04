import React, { useCallback, useRef, useState } from 'react';
import { APP_CONFIG } from './config';
import {
  INITIAL_BOOKINGS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';

import { AppShell } from './components/layout/AppShell';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { SideDrawer } from './components/layout/SideDrawer';
import { ToastContainer } from './components/ui/ToastContainer';

import { TeamMemberSheet } from './components/sheets/TeamMemberSheet';
import { EstimateSheet } from './components/sheets/EstimateSheet';
import { TipRateSheet } from './components/sheets/TipRateSheet';
import { CallConfirmSheet } from './components/sheets/CallConfirmSheet';
import { ShoppingListSheet } from './components/sheets/ShoppingListSheet';
import { CartSheet } from './components/sheets/CartSheet';

import { SplashScreen } from './screens/SplashScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ServicesScreen } from './screens/ServicesScreen';
import { ServiceDetailScreen } from './screens/ServiceDetailScreen';
import { ScheduleScreen } from './screens/ScheduleScreen';
import { BookingConfirmedScreen } from './screens/BookingConfirmedScreen';
import { BookingsScreen } from './screens/BookingsScreen';
import { ChatScreen } from './screens/ChatScreen';
import { GalleryScreen } from './screens/GalleryScreen';
import { ShopScreen } from './screens/ShopScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { AboutScreen } from './screens/AboutScreen';
import { ContactScreen } from './screens/ContactScreen';
import { FaqScreen } from './screens/FaqScreen';
import { SettingsScreen } from './screens/SettingsScreen';

const PRIMARY_TABS = new Set(['home', 'services', 'schedule', 'bookings', 'profile']);
const FOCUSED_FLOW_SCREENS = new Set(['splash', 'service-detail', 'schedule', 'booking-confirmed']);

const DEFAULT_PROFILE = {
  name: 'Jordan Taylor',
  email: 'jordan.taylor@example.com',
  phone: '407-555-0194',
  city: 'Sanford, FL 32773',
  favoriteDrink: 'Strawberry Henny',
};

export function App() {
  const { theme, setTheme, presets } = useTheme();
  const { toasts, showToast, dismissToast } = useToast();
  const mainRef = useRef(null);

  // Router state
  const [screen, setScreen] = useState('splash');
  const [history, setHistory] = useState([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Domain state
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeServiceId, setActiveServiceId] = useState('luxe-mix');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState(['drink-station']);
  const [favorites, setFavorites] = useState(['luxe-mix', 'vip-vibes']);
  const [bookingDraft, setBookingDraft] = useState({ packageId: 'luxe-mix', guests: 40 });
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [latestConfirmedBooking, setLatestConfirmedBooking] = useState(INITIAL_BOOKINGS[0]);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT_MESSAGES);
  const [userProfile, setUserProfile] = useState(DEFAULT_PROFILE);
  const [cartItems, setCartItems] = useState([]);

  // Drawer & Sheet states
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTeamMember, setActiveTeamMember] = useState(null);
  const [estimateSheetOpen, setEstimateSheetOpen] = useState(false);
  const [tipBooking, setTipBooking] = useState(null);
  const [callSheetOpen, setCallSheetOpen] = useState(false);
  const [shoppingListGuests, setShoppingListGuests] = useState(null);
  const [cartSheetOpen, setCartSheetOpen] = useState(false);

  const anyOverlayOpen =
    drawerOpen ||
    !!activeTeamMember ||
    estimateSheetOpen ||
    !!tipBooking ||
    callSheetOpen ||
    shoppingListGuests !== null ||
    cartSheetOpen;

  const navigate = useCallback(
    (nextScreen, options = {}) => {
      if (nextScreen === screen && !options.force) return;
      setIsTransitioning(true);
      setHistory((prev) => (screen === 'splash' ? prev : [...prev.slice(-14), screen]));
      setScreen(nextScreen);
      if (mainRef.current) {
        mainRef.current.scrollTop = 0;
      }
      setTimeout(() => setIsTransitioning(false), 180);
    },
    [screen]
  );

  const goBack = useCallback(() => {
    setIsTransitioning(true);
    setHistory((prev) => {
      if (prev.length === 0) {
        setScreen('home');
        return [];
      }
      const next = [...prev];
      const target = next.pop();
      setScreen(target || 'home');
      return next;
    });
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
    setTimeout(() => setIsTransitioning(false), 180);
  }, []);

  const handleToggleAddOn = (id) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved packages' : 'Saved to your favorites!', 'info');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard?.writeText(APP_CONFIG.BOOKING.promoCode);
    } catch {
      // Ignore clipboard fallback
    }
    showToast(`Promo code ${APP_CONFIG.BOOKING.promoCode} copied!`, 'success');
  };

  const handleCopyText = async (text, toastMsg) => {
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Ignore clipboard fallback
    }
    showToast(toastMsg, 'success');
  };

  const handleConfirmBooking = (newBookingData) => {
    const id = `MF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const created = {
      id,
      ...newBookingData,
      status: 'Deposit Paid',
      isPast: false,
    };
    setBookings((prev) => [created, ...prev]);
    setLatestConfirmedBooking(created);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Booking Confirmed (${id})`,
        body: `${created.packageName} on ${created.date} is locked with your $${created.depositPaid} deposit.`,
        time: 'Just now',
        unread: true,
        targetScreen: 'bookings',
      },
      ...prev,
    ]);
    navigate('booking-confirmed');
    showToast(`Date locked! Booking ref ${id}`, 'success');
  };

  const handleSendMessage = (userText, replyText) => {
    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: `m-${Date.now()}`,
      sender: 'user',
      author: 'You',
      text: userText,
      time: nowLabel,
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now() + 1}`,
          sender: 'team',
          author: APP_CONFIG.FOUNDER_NAME,
          text: replyText,
          time: nowLabel,
        },
      ]);
    }, 350);
  };

  const handleAddToCart = (product, variant) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((i) => i.id === product.id && i.variant === variant);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { ...product, variant, qty: 1 }];
    });
    showToast(`Added ${product.name} (${variant}) to cart`, 'success');
  };

  const handleResetDemoData = () => {
    setTheme(APP_CONFIG.DEFAULT_THEME);
    setBookings(INITIAL_BOOKINGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setChatMessages(INITIAL_CHAT_MESSAGES);
    setUserProfile(DEFAULT_PROFILE);
    setSelectedAddOnIds(['drink-station']);
    setCartItems([]);
    showToast('Demo data and theme restored!', 'success');
  };

  const unreadNotifsCount = notifications.filter((n) => n.unread).length;
  const upcomingBookingsCount = bookings.filter((b) => !b.isPast && b.status !== 'Cancelled').length;
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const isInnerScreen = !PRIMARY_TABS.has(screen);
  const hideBottomNav = FOCUSED_FLOW_SCREENS.has(screen) || anyOverlayOpen;

  const renderScreen = () => {
    switch (screen) {
      case 'splash':
        return (
          <SplashScreen
            onGetStarted={() => navigate('home')}
            onBrowsePackages={() => navigate('services')}
          />
        );
      case 'home':
        return (
          <HomeScreen
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedAddOnIds={selectedAddOnIds}
            onToggleAddOn={handleToggleAddOn}
            onSelectService={(id) => {
              setActiveServiceId(id);
              navigate('service-detail');
            }}
            onNavigate={navigate}
            onBookWithEstimate={(draft) => {
              setBookingDraft(draft);
              navigate('schedule');
            }}
            onOpenCallSheet={() => setCallSheetOpen(true)}
            onOpenTeamMember={(member) => setActiveTeamMember(member)}
            onOpenShoppingList={(guests) => setShoppingListGuests(guests)}
            onCopyPromo={handleCopyPromo}
            showToast={showToast}
          />
        );
      case 'services':
        return (
          <ServicesScreen
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onSelectService={(id) => {
              setActiveServiceId(id);
              navigate('service-detail');
            }}
            onBookService={(id) => {
              setBookingDraft((prev) => ({ ...prev, packageId: id }));
              navigate('schedule');
            }}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'service-detail':
        return (
          <ServiceDetailScreen
            serviceId={activeServiceId}
            isFavorite={favorites.includes(activeServiceId)}
            onToggleFavorite={handleToggleFavorite}
            onBookNow={(id) => {
              setBookingDraft((prev) => ({ ...prev, packageId: id }));
              navigate('schedule');
            }}
            onOpenShoppingList={(guests) => setShoppingListGuests(guests)}
          />
        );
      case 'schedule':
        return (
          <ScheduleScreen
            initialDraft={bookingDraft}
            selectedAddOnIds={selectedAddOnIds}
            onToggleAddOn={handleToggleAddOn}
            userProfile={userProfile}
            onOpenShoppingList={(guests) => setShoppingListGuests(guests)}
            onConfirmBooking={handleConfirmBooking}
          />
        );
      case 'booking-confirmed':
        return (
          <BookingConfirmedScreen
            booking={latestConfirmedBooking}
            onMessageTeam={() => navigate('chat')}
            onOpenCallSheet={() => setCallSheetOpen(true)}
            onReschedule={() => navigate('schedule')}
            onGoHome={() => navigate('home')}
            onOpenShoppingList={(guests) => setShoppingListGuests(guests)}
            showToast={showToast}
          />
        );
      case 'bookings':
        return (
          <BookingsScreen
            bookings={bookings}
            onRebook={(b) => {
              setBookingDraft({ packageId: b.packageId, guests: b.guestCount });
              navigate('schedule');
            }}
            onRequestReschedule={(id) => {
              setBookings((prev) =>
                prev.map((b) => (b.id === id ? { ...b, status: 'Reschedule Requested' } : b))
              );
              showToast('Reschedule request sent to Mixin & Fixin!', 'info');
            }}
            onCancelBooking={(id) => {
              setBookings((prev) =>
                prev.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b))
              );
              showToast('Booking marked as cancelled.', 'info');
            }}
            onOpenTipRate={(b) => setTipBooking(b)}
            onOpenShoppingList={(guests) => setShoppingListGuests(guests)}
            onBrowsePackages={() => navigate('services')}
          />
        );
      case 'chat':
        return (
          <ChatScreen
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            activeBooking={bookings.find((b) => !b.isPast)}
            onOpenCallSheet={() => setCallSheetOpen(true)}
            onOpenBookings={() => navigate('bookings')}
          />
        );
      case 'gallery':
        return <GalleryScreen />;
      case 'shop':
        return (
          <ShopScreen
            cartCount={cartCount}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setCartSheetOpen(true)}
          />
        );
      case 'notifications':
        return (
          <NotificationsScreen
            notifications={notifications}
            onMarkAllRead={() => {
              setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
              showToast('All notifications marked as read.', 'success');
            }}
            onSelectNotification={(n) => {
              setNotifications((prev) =>
                prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item))
              );
              if (n.targetScreen) navigate(n.targetScreen);
            }}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            userProfile={userProfile}
            onSaveProfile={(next) => {
              setUserProfile(next);
              showToast('Profile saved!', 'success');
            }}
            favorites={favorites}
            onSelectService={(id) => {
              setActiveServiceId(id);
              navigate('service-detail');
            }}
            onNavigate={navigate}
            onOpenShoppingList={(guests) => setShoppingListGuests(guests)}
            onCopyPromo={handleCopyPromo}
            onOpenCall={() => setCallSheetOpen(true)}
          />
        );
      case 'about':
        return (
          <AboutScreen
            onBookNow={() => navigate('schedule')}
            onOpenContact={() => navigate('contact')}
          />
        );
      case 'contact':
        return (
          <ContactScreen
            onOpenCallSheet={() => setCallSheetOpen(true)}
            onOpenFaq={() => navigate('faq')}
            onSubmitInquiry={(form) => {
              showToast(`Thanks ${form.firstName}! Quote request sent to Mixin & Fixin.`, 'success');
            }}
          />
        );
      case 'faq':
        return <FaqScreen onBookNow={() => navigate('schedule')} />;
      case 'settings':
        return (
          <SettingsScreen
            theme={theme}
            presets={presets}
            onSelectTheme={(id) => {
              setTheme(id);
              showToast(`Theme switched to ${id}`, 'success');
            }}
            onResetDemoData={handleResetDemoData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <AppShell
      mainRef={mainRef}
      isTransitioning={isTransitioning}
      header={
        <Header
          currentScreen={screen}
          isInnerScreen={isInnerScreen}
          unreadCount={unreadNotifsCount}
          onBack={goBack}
          onGoHome={() => navigate('home')}
          onOpenEstimate={() => setEstimateSheetOpen(true)}
          onOpenChat={() => navigate('chat')}
          onOpenNotifications={() => navigate('notifications')}
        />
      }
      bottomNav={
        screen !== 'splash' && (
          <BottomNav
            activeScreen={screen}
            hidden={hideBottomNav}
            unreadBookingsCount={upcomingBookingsCount}
            onNavigate={(tab) => navigate(tab)}
          />
        )
      }
      toasts={<ToastContainer toasts={toasts} onDismiss={dismissToast} />}
    >
      <div
        key={screen}
        className={`screen-enter ${
          screen === 'splash'
            ? 'min-h-full flex flex-col'
            : screen === 'chat'
            ? 'h-full min-h-0 flex flex-col'
            : screen === 'booking-confirmed'
            ? 'min-h-full pb-[calc(1.5rem+var(--safe-bottom))]'
            : screen === 'service-detail' || screen === 'schedule'
            ? 'min-h-full pb-[calc(5.25rem+var(--safe-bottom))]'
            : 'min-h-full pb-[calc(4.75rem+var(--safe-bottom))]'
        }`}
      >
        {renderScreen()}
      </div>

      {/* Side Drawer */}
      <SideDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentScreen={screen}
        userProfile={userProfile}
        onNavigate={navigate}
        onCopyPromo={handleCopyPromo}
        onOpenCall={() => setCallSheetOpen(true)}
        onOpenShoppingList={() => setShoppingListGuests(40)}
      />

      {/* Reusable BottomSheets */}
      <TeamMemberSheet
        member={activeTeamMember}
        isOpen={!!activeTeamMember}
        onClose={() => setActiveTeamMember(null)}
        onRequestMember={(member) => {
          setBookingDraft((prev) => ({ ...prev, requestedMember: member.name }));
          showToast(`${member.name} selected for your booking!`, 'success');
          navigate('schedule');
        }}
      />

      <EstimateSheet
        isOpen={estimateSheetOpen}
        onClose={() => setEstimateSheetOpen(false)}
        onSubmitEstimate={(data) => {
          showToast(
            `Estimate $${data.estimatedTotal} for ${data.packageName} (${data.guests} guests) saved!`,
            'success'
          );
        }}
      />

      <TipRateSheet
        booking={tipBooking}
        isOpen={!!tipBooking}
        onClose={() => setTipBooking(null)}
        onSubmitRating={(id, payload) => {
          setBookings((prev) =>
            prev.map((b) => (b.id === id ? { ...b, rated: true } : b))
          );
          showToast(
            `Thank you! ${payload.rating}-star rating${
              payload.tip > 0 ? ` + $${payload.tip} tip` : ''
            } sent!`,
            'success'
          );
        }}
      />

      <CallConfirmSheet
        isOpen={callSheetOpen}
        onClose={() => setCallSheetOpen(false)}
        onCallTriggered={(num) => showToast(`Opening dialer for ${num}`, 'info')}
      />

      <ShoppingListSheet
        isOpen={shoppingListGuests !== null}
        onClose={() => setShoppingListGuests(null)}
        initialGuests={shoppingListGuests || 40}
        onCopyList={(text) => handleCopyText(text, 'Dry-hire shopping list copied!')}
      />

      <CartSheet
        isOpen={cartSheetOpen}
        onClose={() => setCartSheetOpen(false)}
        cartItems={cartItems}
        onRemoveItem={(id, variant) =>
          setCartItems((prev) => prev.filter((i) => !(i.id === id && i.variant === variant)))
        }
        onUpdateQty={(id, variant, qty) => {
          if (qty <= 0) {
            setCartItems((prev) => prev.filter((i) => !(i.id === id && i.variant === variant)));
            return;
          }
          setCartItems((prev) =>
            prev.map((i) => (i.id === id && i.variant === variant ? { ...i, qty } : i))
          );
        }}
        onCheckout={(total) => {
          setCartItems([]);
          setCartSheetOpen(false);
          showToast(`Merch order ($${total.toFixed(2)}) confirmed!`, 'success');
        }}
      />
    </AppShell>
  );
}

export default App;
