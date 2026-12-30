import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import '@fontsource-variable/inter';
import '@fontsource-variable/fraunces';
import 'app-skins/skins.css';
import './styles/index.css';
import './vendor/app-header.js';
import { router } from './app/router';
import { ToastProvider } from './components/ui/Toast';
import { getSettings, loadAll } from './lib/store';
import { applyLook } from './components/shell';

// apply a saved Look before the first render so a skinned page does not flash the default colours
const initial = getSettings();
if (initial.skin) applyLook(initial.theme, initial.skin);

// The shared header keeps the text size under its own key. Carry over the earlier choice (Large was the default).
try {
  localStorage['rc.text-size'] ??= { md: '100', lg: '115', xl: '130', xxl: '130' }[initial.textSize];
} catch {
  /* storage unavailable: standard size */
}

void loadAll();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  </React.StrictMode>
);
