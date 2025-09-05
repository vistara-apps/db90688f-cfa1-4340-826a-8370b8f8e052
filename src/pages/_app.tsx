import React, { useEffect } from 'react';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Toaster } from 'react-hot-toast';
import '@/styles/globals.css';

// PWA service worker registration
const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker registered successfully:', registration);
      
      // Handle service worker updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New content is available, prompt user to refresh
              if (confirm('New version available! Refresh to update?')) {
                window.location.reload();
              }
            }
          });
        }
      });
    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  }
};

// PWA install prompt handling
const handlePWAInstall = () => {
  let deferredPrompt: any;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Show custom install button or banner
    console.log('PWA install prompt available');
  });

  window.addEventListener('appinstalled', () => {
    console.log('PWA was installed');
    deferredPrompt = null;
  });
};

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Register service worker
    registerServiceWorker();
    
    // Handle PWA install
    handlePWAInstall();
    
    // Prevent zoom on double tap (iOS Safari)
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (event) => {
      const now = new Date().getTime();
      if (now - lastTouchEnd <= 300) {
        event.preventDefault();
      }
      lastTouchEnd = now;
    }, false);

    // Handle viewport height for mobile browsers
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);

    return () => {
      window.removeEventListener('resize', setVH);
      window.removeEventListener('orientationchange', setVH);
    };
  }, []);

  return (
    <>
      <Head>
        {/* Basic meta tags */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="background-color" content="#1a1f2e" />
        
        {/* PWA meta tags */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Citizen's Shield" />
        
        {/* Icons */}
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16x16.png" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        
        {/* Splash screens for iOS */}
        <link rel="apple-touch-startup-image" href="/icons/splash-640x1136.png" media="(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2)" />
        <link rel="apple-touch-startup-image" href="/icons/splash-750x1334.png" media="(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2)" />
        <link rel="apple-touch-startup-image" href="/icons/splash-1242x2208.png" media="(device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3)" />
        
        {/* SEO and social media */}
        <meta name="description" content="Know Your Rights, Instantly - Mobile-first legal guidance and incident documentation tools for law enforcement encounters." />
        <meta name="keywords" content="legal rights, police encounters, incident recording, civil rights, legal guidance, know your rights" />
        <meta name="author" content="Citizen's Shield" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Citizen's Shield - Know Your Rights, Instantly" />
        <meta property="og:description" content="Mobile-first legal guidance and incident documentation tools for law enforcement encounters." />
        <meta property="og:image" content="/icons/icon-512x512.png" />
        <meta property="og:url" content="https://citizensshield.app" />
        <meta property="og:site_name" content="Citizen's Shield" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Citizen's Shield - Know Your Rights, Instantly" />
        <meta name="twitter:description" content="Mobile-first legal guidance and incident documentation tools for law enforcement encounters." />
        <meta name="twitter:image" content="/icons/icon-512x512.png" />
        
        {/* Security headers */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      </Head>

      {/* Main application */}
      <Component {...pageProps} />
      
      {/* Toast notifications */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toastOptions={{
          // Default options
          className: '',
          duration: 4000,
          style: {
            background: 'hsl(220, 30%, 20%)',
            color: 'hsl(210, 15%, 95%)',
            border: '1px solid hsl(220, 30%, 30%)',
            borderRadius: '0.5rem',
          },
          
          // Success
          success: {
            duration: 3000,
            style: {
              background: 'hsl(142, 76%, 36%)',
              color: 'white',
            },
            iconTheme: {
              primary: 'white',
              secondary: 'hsl(142, 76%, 36%)',
            },
          },
          
          // Error
          error: {
            duration: 5000,
            style: {
              background: 'hsl(0, 84%, 60%)',
              color: 'white',
            },
            iconTheme: {
              primary: 'white',
              secondary: 'hsl(0, 84%, 60%)',
            },
          },
          
          // Loading
          loading: {
            duration: Infinity,
          },
        }}
      />
    </>
  );
}

