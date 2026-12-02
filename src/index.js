import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import './animations.css'; // Import animations
import App from './App';
import reportWebVitals from './reportWebVitals';
import { initializePerformanceTracking } from './utils/performance';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Register service worker for PWA support
serviceWorkerRegistration.register();

// Initialize performance monitoring
initializePerformanceTracking();

// Report web vitals
reportWebVitals(metric => {
  // Send to analytics
  console.log(metric);
  if (window.gtag) {
    window.gtag('event', metric.name, {
      value: metric.value,
      metric_id: metric.id,
      metric_delta: metric.delta,
    });
  }
});
