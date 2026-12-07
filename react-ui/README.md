# React UI Example

A Capacitor + React app using `cdv-purchase-react-ui`, the batteries-included
subscription UI for `capacitor-plugin-cdv-purchase`. Same features as
`react-native-demo`:

- Basic / Premium / Pro feature buttons ("Granted" / "Locked"), checked with `PurchaseUI.checkEntitlement()`
- "Subscribe To Unlock" / "Manage Subscription" opens the paywall (`<SubscriptionView>`)
- Status card for the current subscription (`<ActiveSubscription>`)
- A "Thank you" message after purchase, a terms link, restore purchases, a custom theme color

## Run offline (test platform)

`src/config.ts` has `MODE = 'test'`: mock products, mock purchases and local
receipt validation, so you need no store and no network.

```sh
npm start          # http://localhost:5173. Buy: answer "Y" in the prompt
npm run build      # → dist/
npm run typecheck
```

Purchases are kept in memory: reload to start over.

## Run on the stores

Set `MODE = 'store'` in `src/config.ts`, fill in your iaptic app name and public
key, and make sure the product ids exist on App Store Connect and Google Play. Then:

```sh
npm run build && npx cap sync && npx cap run ios   # or android
```

## Local packages

`capacitor-plugin-cdv-purchase` and `cdv-purchase-react-ui` are linked from
`../../cordova-plugin-purchase/{capacitor,ui}`. Rebuild the UI package with
`npm run build` in `cordova-plugin-purchase/ui` after changing it.
`vite.config.ts` dedupes React, because the linked package has its own `node_modules`.
