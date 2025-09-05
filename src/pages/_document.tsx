import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        {/* Preload critical fonts */}
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          as="style"
          onLoad="this.onload=null;this.rel='stylesheet'"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          />
        </noscript>

        {/* Critical CSS for above-the-fold content */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              /* Critical CSS for initial render */
              body {
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                background-color: hsl(220 30% 15%);
                color: hsl(210 15% 95%);
                margin: 0;
                padding: 0;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
              }
              
              /* Loading spinner for initial app load */
              .loading-spinner {
                display: inline-block;
                width: 20px;
                height: 20px;
                border: 3px solid hsl(210 15% 70% / 0.3);
                border-radius: 50%;
                border-top-color: hsl(160 70% 45%);
                animation: spin 1s ease-in-out infinite;
              }
              
              @keyframes spin {
                to { transform: rotate(360deg); }
              }
              
              /* Prevent flash of unstyled content */
              .no-js {
                display: none;
              }
              
              /* Safe area insets for mobile devices */
              @supports (padding: max(0px)) {
                body {
                  padding-left: env(safe-area-inset-left);
                  padding-right: env(safe-area-inset-right);
                }
              }
            `,
          }}
        />

        {/* Favicon and app icons */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/android-chrome-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icons/android-chrome-512x512.png" />

        {/* PWA manifest */}
        <link rel="manifest" href="/manifest.json" />

        {/* Theme colors for different browsers */}
        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        {/* Apple-specific meta tags */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Citizen's Shield" />

        {/* Microsoft-specific meta tags */}
        <meta name="msapplication-TileImage" content="/icons/mstile-144x144.png" />
        <meta name="msapplication-square70x70logo" content="/icons/mstile-70x70.png" />
        <meta name="msapplication-square150x150logo" content="/icons/mstile-150x150.png" />
        <meta name="msapplication-wide310x150logo" content="/icons/mstile-310x150.png" />
        <meta name="msapplication-square310x310logo" content="/icons/mstile-310x310.png" />

        {/* Splash screens for iOS */}
        <link
          rel="apple-touch-startup-image"
          href="/splash/apple-splash-2048-2732.jpg"
          media="(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
        />
        <link
          rel="apple-touch-startup-image"
          href="/splash/apple-splash-1668-2224.jpg"
          media="(device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
        />
        <link
          rel="apple-touch-startup-image"
          href="/splash/apple-splash-1536-2048.jpg"
          media="(device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
        />
        <link
          rel="apple-touch-startup-image"
          href="/splash/apple-splash-1125-2436.jpg"
          media="(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
        />
        <link
          rel="apple-touch-startup-image"
          href="/splash/apple-splash-1242-2208.jpg"
          media="(device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
        />
        <link
          rel="apple-touch-startup-image"
          href="/splash/apple-splash-750-1334.jpg"
          media="(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
        />
        <link
          rel="apple-touch-startup-image"
          href="/splash/apple-splash-640-1136.jpg"
          media="(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
        />

        {/* Preconnect to external services */}
        <link rel="preconnect" href="https://api.openai.com" />
        <link rel="preconnect" href="https://supabase.co" />
        <link rel="dns-prefetch" href="https://api.neynar.com" />
        <link rel="dns-prefetch" href="https://mainnet.base.org" />

        {/* Security and privacy */}
        <meta httpEquiv="Content-Security-Policy" content="
          default-src 'self';
          script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com;
          style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
          font-src 'self' https://fonts.gstatic.com;
          img-src 'self' data: https: blob:;
          media-src 'self' blob:;
          connect-src 'self' https://api.openai.com https://supabase.co https://api.neynar.com https://mainnet.base.org wss:;
          worker-src 'self' blob:;
          frame-src 'none';
          object-src 'none';
          base-uri 'self';
          form-action 'self';
          upgrade-insecure-requests;
        " />

        {/* Analytics (if enabled) */}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                    page_title: document.title,
                    page_location: window.location.href,
                  });
                `,
              }}
            />
          </>
        )}
      </Head>
      <body>
        {/* Fallback for users with JavaScript disabled */}
        <noscript>
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'hsl(220 30% 15%)',
            color: 'hsl(210 15% 95%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            textAlign: 'center',
            padding: '2rem',
            zIndex: 9999,
          }}>
            <h1 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>
              JavaScript Required
            </h1>
            <p style={{ marginBottom: '1rem', maxWidth: '400px' }}>
              Citizen's Shield requires JavaScript to function properly. 
              Please enable JavaScript in your browser settings and reload the page.
            </p>
            <p style={{ fontSize: '0.875rem', opacity: 0.7 }}>
              This app provides critical legal guidance and incident recording capabilities 
              that require modern web technologies to ensure your safety and privacy.
            </p>
          </div>
        </noscript>

        {/* Loading indicator for initial app load */}
        <div id="initial-loader" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'hsl(220 30% 15%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          zIndex: 9998,
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            border: '4px solid hsl(210 15% 70% / 0.3)',
            borderRadius: '50%',
            borderTopColor: 'hsl(160 70% 45%)',
            animation: 'spin 1s ease-in-out infinite',
            marginBottom: '1rem',
          }}></div>
          <p style={{
            color: 'hsl(210 15% 70%)',
            fontSize: '0.875rem',
            margin: 0,
          }}>
            Loading Citizen's Shield...
          </p>
        </div>

        <Main />
        <NextScript />

        {/* Hide initial loader once React has mounted */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Hide initial loader once React hydrates
              window.addEventListener('DOMContentLoaded', function() {
                setTimeout(function() {
                  const loader = document.getElementById('initial-loader');
                  if (loader) {
                    loader.style.opacity = '0';
                    loader.style.transition = 'opacity 0.3s ease-out';
                    setTimeout(function() {
                      loader.style.display = 'none';
                    }, 300);
                  }
                }, 100);
              });
            `,
          }}
        />
      </body>
    </Html>
  );
}

