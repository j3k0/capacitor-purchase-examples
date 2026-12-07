/**
 * Example configuration.
 *
 * MODE = 'test' runs fully offline (browser or device) with the plugin's test
 * adapter: mock products, mock purchases (confirmed with a prompt), mock
 * receipt validation. Purchases live in memory: reloading the page resets them.
 *
 * MODE = 'store' uses the App Store / Google Play with iaptic validation.
 */
import { CdvPurchase, Iaptic, Platform } from 'capacitor-plugin-cdv-purchase';
import type { PurchaseUIConfig } from 'cdv-purchase-react-ui';

export const MODE: 'test' | 'store' = 'test';

const { PaymentMode, RecurrenceMode } = CdvPurchase;

const products: PurchaseUIConfig['products'] = [
  {
    id: 'basic_monthly',
    entitlements: ['basic'],
    test: {
      title: 'Basic',
      description: 'The essentials, billed monthly.',
      pricing: [{
        price: '$2.99', currency: 'USD', priceMicros: 2990000, billingPeriod: 'P1M',
        paymentMode: PaymentMode.PAY_AS_YOU_GO, recurrenceMode: RecurrenceMode.INFINITE_RECURRING,
      }],
    },
  },
  {
    id: 'premium_monthly',
    entitlements: ['basic', 'premium'],
    test: {
      title: 'Premium',
      description: 'Everything in Basic, plus premium features. Try it free for a week.',
      pricing: [{
        price: '$0.00', currency: 'USD', priceMicros: 0, billingPeriod: 'P1W', billingCycles: 1,
        paymentMode: PaymentMode.FREE_TRIAL, recurrenceMode: RecurrenceMode.FINITE_RECURRING,
      }, {
        price: '$6.99', currency: 'USD', priceMicros: 6990000, billingPeriod: 'P1M',
        paymentMode: PaymentMode.PAY_AS_YOU_GO, recurrenceMode: RecurrenceMode.INFINITE_RECURRING,
      }],
    },
  },
  {
    id: 'pro_yearly',
    entitlements: ['basic', 'premium', 'pro'],
    test: {
      title: 'Pro',
      description: 'All features, best value: billed yearly.',
      pricing: [{
        price: '$59.99', currency: 'USD', priceMicros: 59990000, billingPeriod: 'P1Y',
        paymentMode: PaymentMode.PAY_AS_YOU_GO, recurrenceMode: RecurrenceMode.INFINITE_RECURRING,
      }],
    },
  },
];

export const entitlementLabels = {
  basic: { label: 'Basic Access', detail: 'Access to more basic features' },
  premium: { label: 'Premium Access', detail: 'Access to all premium features' },
  pro: { label: 'Pro Access', detail: 'Access to all pro features' },
};

export const purchaseConfig: Omit<PurchaseUIConfig, 'store'> = MODE === 'test'
  ? {
    platforms: [Platform.TEST],
    products,
    entitlementLabels,
  }
  : {
    platforms: [Platform.APPLE_APPSTORE, Platform.GOOGLE_PLAY],
    products,
    entitlementLabels,
    applicationUsername: 'test-user@example.com',
    validator: new Iaptic({
      appName: 'test.hoelt.fovea',
      apiKey: 'YOUR_IAPTIC_PUBLIC_KEY',
      url: 'https://validator.iaptic.com',
    }).validator,
  };
