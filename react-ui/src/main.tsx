import { createRoot } from 'react-dom/client';
import { store, LogLevel } from 'capacitor-plugin-cdv-purchase';
import { PurchaseUI } from 'cdv-purchase-react-ui';
import { App } from './App';
import { purchaseConfig } from './config';
import './app.css';

store.verbosity = LogLevel.DEBUG;

// Initialize once at startup, outside React.
PurchaseUI.initialize({ store, ...purchaseConfig });
PurchaseUI.on('error', error => console.warn(`store error ${error.code}: ${error.message}`));

createRoot(document.getElementById('root')!).render(<App />);
