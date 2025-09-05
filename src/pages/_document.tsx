import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        {/* Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        
        {/* Preload critical resources */}
        <link rel="preload" href="/icons/icon-192x192.png" as="image" />
        <link rel="preload" href="/manifest.json" as="fetch" crossOrigin="anonymous" />
        
        {/* Critical CSS for above-the-fold content */}
        <style dangerouslySetInnerHTML={{
          __html: `
            /* Critical CSS for initial render */
            body {
              font-family: 'Inter', system-ui, -apple-system, sans-serif;
              background-color: hsl(220, 30%, 15%);
              color: hsl(210, 15%, 95%);
              margin: 0;
              padding: 0;
              min-height: 100vh;
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
            }
            
            /* Loading spinner for initial load */
            .loading-spinner {
              position: fixed;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 40px;
              height: 40px;
              border: 3px solid hsl(220, 30%, 30%);
              border-top: 3px solid hsl(210, 80%, 50%);
              border-radius: 50%;
              animation: spin 1s linear infinite;
              z-index: 9999;
            }
            
            @keyframes spin {
              0% { transform: translate(-50%, -50%) rotate(0deg); }
              100% { transform: translate(-50%, -50%) rotate(360deg); }
            }
            
            /* Hide loading spinner when app loads */
            .app-loaded .loading-spinner {
              display: none;
            }
            
            /* Prevent flash of unstyled content */
            .no-js {
              display: none;
            }
            
            /* Safe area insets for mobile devices */
            :root {
              --safe-area-inset-top: env(safe-area-inset-top);
              --safe-area-inset-right: env(safe-area-inset-right);
              --safe-area-inset-bottom: env(safe-area-inset-bottom);
              --safe-area-inset-left: env(safe-area-inset-left);
            }
            
            /* Prevent zoom on input focus (iOS) */
            input[type="text"],
            input[type="email"],
            input[type="password"],
            input[type="tel"],
            textarea,
            select {
              font-size: 16px;
            }
            
            /* Smooth scrolling */
            html {
              scroll-behavior: smooth;
            }
            
            /* Focus styles for accessibility */
            *:focus-visible {
              outline: 2px solid hsl(210, 80%, 50%);
              outline-offset: 2px;
            }
          `
        }} />
      </Head>
      <body>
        {/* Loading spinner for initial page load */}
        <div className="loading-spinner" id="initial-loader"></div>
        
        {/* No JavaScript fallback */}
        <noscript>
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'hsl(220, 30%, 15%)',
            color: 'hsl(210, 15%, 95%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            textAlign: 'center',
            padding: '2rem',
            zIndex: 10000,
          }}>
            <h1 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>
              JavaScript Required
            </h1>
            <p style={{ marginBottom: '1rem', opacity: 0.8 }}>
              Citizen's Shield requires JavaScript to function properly. 
              Please enable JavaScript in your browser settings.
            </p>
            <p style={{ fontSize: '0.875rem', opacity: 0.6 }}>
              This app provides critical legal guidance and incident recording capabilities 
              that require interactive features.
            </p>
          </div>
        </noscript>
        
        <Main />
        <NextScript />
        
        {/* Remove loading spinner when app loads */}
        <script dangerouslySetInnerHTML={{
          __html: `
            window.addEventListener('load', function() {
              document.body.classList.add('app-loaded');
              const loader = document.getElementById('initial-loader');
              if (loader) {
                loader.style.display = 'none';
              }
            });
            
            // Handle service worker updates
            if ('serviceWorker' in navigator) {
              navigator.serviceWorker.addEventListener('controllerchange', function() {
                window.location.reload();
              });
            }
            
            // Prevent context menu on long press (mobile)
            window.addEventListener('contextmenu', function(e) {
              if (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO') {
                e.preventDefault();
              }
            });
            
            // Handle viewport height changes (mobile browsers)
            function setViewportHeight() {
              const vh = window.innerHeight * 0.01;
              document.documentElement.style.setProperty('--vh', vh + 'px');
            }
            
            setViewportHeight();
            window.addEventListener('resize', setViewportHeight);
            window.addEventListener('orientationchange', function() {
              setTimeout(setViewportHeight, 100);
            });
          `
        }} />
      </body>
    </Html>
  );
}

