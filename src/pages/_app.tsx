import React from 'react';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/contexts/AuthContext';
import { LocationProvider } from '@/contexts/LocationContext';
import { SubscriptionProvider } from '@/contexts/SubscriptionContext';
import ErrorBoundary from '@/components/ErrorBoundary';
import '@/styles/globals.css';

// PWA and performance optimizations
const MyApp = ({ Component, pageProps }: AppProps) => {
  React.useEffect(() => {
    // Register service worker for PWA functionality
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }

    // Prevent zoom on iOS when focusing inputs
    const addMaximumScaleToMetaViewport = () => {
      const el = document.querySelector('meta[name=viewport]');
      if (el !== null) {
        let content = el.getAttribute('content');
        let re = /maximum-scale=[0-9.]+/g;
        if (re.test(content!)) {
          content = content!.replace(re, 'maximum-scale=1.0');
        } else {
          content = [content, 'maximum-scale=1.0'].join(', ');
        }
        el.setAttribute('content', content!);
      }
    };

    addMaximumScaleToMetaViewport();

    // Handle online/offline status
    const handleOnline = () => {
      console.log('App is online');
      // You could dispatch an action here to update global state
    };

    const handleOffline = () => {
      console.log('App is offline');
      // You could dispatch an action here to update global state
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <>
      <Head>
        <title>Citizen's Shield - Know Your Rights, Instantly</title>
        <meta
          name="description"
          content="A mobile-first application providing immediate, actionable legal guidance and incident documentation tools for individuals encountering law enforcement."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Citizen's Shield" />
        
        {/* PWA Icons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Security headers */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        
        {/* Open Graph / Social Media */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Citizen's Shield - Know Your Rights, Instantly" />
        <meta property="og:description" content="Immediate legal guidance and incident documentation tools for law enforcement encounters." />
        <meta property="og:image" content="/images/og-image.png" />
        <meta property="og:url" content="https://citizensshield.app" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Citizen's Shield" />
        <meta name="twitter:description" content="Know Your Rights, Instantly" />
        <meta name="twitter:image" content="/images/twitter-image.png" />
      </Head>

      <ErrorBoundary>
        <AuthProvider>
          <LocationProvider>
            <SubscriptionProvider>
              <Component {...pageProps} />
              
              {/* Global Toast Notifications */}
              <Toaster
                position="top-center"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: 'hsl(220 30% 20%)',
                    color: 'hsl(210 15% 95%)',
                    border: '1px solid hsl(210 15% 70% / 0.2)',
                    borderRadius: '8px',
                  },
                  success: {
                    iconTheme: {
                      primary: 'hsl(142 76% 36%)',
                      secondary: 'white',
                    },
                  },
                  error: {
                    iconTheme: {
                      primary: 'hsl(0 84% 60%)',
                      secondary: 'white',
                    },
                  },
                }}
              />
            </SubscriptionProvider>
          </LocationProvider>
        </AuthProvider>
      </ErrorBoundary>
    </>
  );
};

export default MyApp;

