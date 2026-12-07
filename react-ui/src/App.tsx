import { useEffect, useState } from 'react';
import {
  ActiveSubscription, PurchaseUI, SubscriptionView, usePurchaseUI,
} from 'cdv-purchase-react-ui';
import { MODE } from './config';

const THEME = { primaryColor: '#FF7A00' };

export function App() {
  const { entitlements, activeSubscription, ready } = usePurchaseUI();
  const [toast, setToast] = useState<string>();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(undefined), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Same check the RN demo does with IapticRN.checkEntitlement()
  const checkFeatureAccess = (feature: string) => {
    setToast(PurchaseUI.checkEntitlement(feature)
      ? `"${feature}" feature is unlocked.`
      : `Please subscribe to the app to unlock feature "${feature}".`);
  };

  return (
    <main className="app">
      <header className="app-header">
        <h1>Subscription</h1>
        {MODE === 'test' && <span className="app-tag">test mode</span>}
      </header>

      <ActiveSubscription theme={THEME} />

      {(['basic', 'premium', 'pro'] as const).map(feature => {
        const granted = entitlements.includes(feature);
        return (
          <button key={feature} className={'app-btn' + (granted ? ' is-granted' : '')} onClick={() => checkFeatureAccess(feature)}>
            <span>{feature[0].toUpperCase() + feature.slice(1)} Access</span>
            <span className="app-btn-state">{granted ? '🔓 Granted' : '🔒 Locked'}</span>
          </button>
        );
      })}

      <button className="app-btn app-btn-primary" disabled={!ready} onClick={() => PurchaseUI.presentSubscriptionView()}>
        {activeSubscription ? 'Manage Subscription' : 'Subscribe To Unlock'}
      </button>

      {toast && <div className="app-toast" role="status">{toast}</div>}

      <SubscriptionView
        theme={THEME}
        termsUrl="https://www.iaptic.com/legal/terms-and-conditions"
        onPurchaseComplete={() => setToast('Thank you for your purchase!')}
      />
    </main>
  );
}
