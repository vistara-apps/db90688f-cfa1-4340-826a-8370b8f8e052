import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AppShell from '@/components/AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  variant: 'primary' | 'secondary' | 'recorder';
  urgent?: boolean;
}

interface RightsHighlight {
  id: string;
  title: string;
  content: string;
  category: string;
}

const HomePage: React.FC = () => {
  const router = useRouter();
  const [currentLocation, setCurrentLocation] = useState<string>('');
  const [isLocationLoading, setIsLocationLoading] = useState(false);

  // Quick actions for the home screen
  const quickActions: QuickAction[] = [
    {
      id: 'record',
      title: 'Record Incident',
      description: 'Start recording immediately',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" />
        </svg>
      ),
      href: '/record',
      variant: 'recorder',
      urgent: true,
    },
    {
      id: 'rights',
      title: 'Know Your Rights',
      description: 'Quick reference guide',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      href: '/rights',
      variant: 'primary',
    },
    {
      id: 'guides',
      title: 'Legal Guides',
      description: 'State-specific information',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      href: '/guides',
      variant: 'secondary',
    },
    {
      id: 'incidents',
      title: 'My Incidents',
      description: 'View recorded incidents',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      href: '/incidents',
      variant: 'secondary',
    },
  ];

  // Key rights highlights
  const rightsHighlights: RightsHighlight[] = [
    {
      id: 'remain-silent',
      title: 'Right to Remain Silent',
      content: 'You have the right to remain silent. Anything you say can be used against you.',
      category: 'Miranda Rights',
    },
    {
      id: 'refuse-search',
      title: 'Refuse Searches',
      content: 'You can refuse consent to search your person, car, or home without a warrant.',
      category: 'Search Rights',
    },
    {
      id: 'record-police',
      title: 'Record Police',
      content: 'You have the right to record police officers in public spaces.',
      category: 'Recording Rights',
    },
  ];

  // Get user's location for state-specific information
  useEffect(() => {
    const getCurrentLocation = async () => {
      if (!navigator.geolocation) return;

      setIsLocationLoading(true);
      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000,
          });
        });

        // Reverse geocoding would happen here
        // For now, we'll use a placeholder
        setCurrentLocation('California, USA');
      } catch (error) {
        console.error('Error getting location:', error);
      } finally {
        setIsLocationLoading(false);
      }
    };

    getCurrentLocation();
  }, []);

  return (
    <>
      <Head>
        <title>Citizen's Shield - Know Your Rights, Instantly</title>
        <meta name="description" content="Mobile-first legal guidance and incident documentation tools for law enforcement encounters." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <AppShell>
        <div className="space-y-6">
          {/* Welcome Section */}
          <section className="text-center py-8">
            <div className="max-w-2xl mx-auto">
              <h1 className="text-display text-text-primary mb-4">
                Know Your Rights, <span className="text-primary">Instantly</span>
              </h1>
              <p className="text-body text-text-secondary mb-6">
                Immediate, actionable legal guidance and incident documentation tools 
                for encounters with law enforcement.
              </p>
              
              {/* Location indicator */}
              {currentLocation && (
                <div className="inline-flex items-center space-x-2 text-caption text-text-secondary bg-surface px-3 py-1 rounded-full border border-border">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{currentLocation}</span>
                </div>
              )}
            </div>
          </section>

          {/* Quick Actions */}
          <section>
            <h2 className="text-heading text-text-primary mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickActions.map((action) => (
                <Card
                  key={action.id}
                  className={cn(
                    'cursor-pointer transition-all duration-200 hover:shadow-elevated',
                    action.urgent && 'ring-2 ring-error-500/20 bg-error-500/5'
                  )}
                  onClick={() => router.push(action.href)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={cn(
                        'flex-shrink-0 p-3 rounded-lg',
                        action.variant === 'recorder' && 'bg-error-500 text-white',
                        action.variant === 'primary' && 'bg-primary text-white',
                        action.variant === 'secondary' && 'bg-surface border border-border text-text-primary'
                      )}>
                        {action.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-heading font-semibold text-text-primary mb-1">
                          {action.title}
                        </h3>
                        <p className="text-caption text-text-secondary">
                          {action.description}
                        </p>
                        {action.urgent && (
                          <div className="mt-2">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-error-500 text-white">
                              Emergency Ready
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Rights Highlights */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-heading text-text-primary">Key Rights</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/rights')}
              >
                View All
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {rightsHighlights.map((right) => (
                <Card key={right.id} className="hover:shadow-elevated transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{right.title}</CardTitle>
                      <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-full">
                        {right.category}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-caption text-text-secondary">
                      {right.content}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Emergency Contact */}
          <section>
            <Card className="bg-warning-500/10 border-warning-500/20">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-2 bg-warning-500 text-white rounded-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-heading font-semibold text-text-primary mb-2">
                      Emergency Situations
                    </h3>
                    <p className="text-caption text-text-secondary mb-3">
                      If you're in immediate danger, call 911 first. Use this app to document 
                      the encounter after ensuring your safety.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open('tel:911')}
                    >
                      Call 911
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* App Features */}
          <section className="py-8">
            <h2 className="text-heading text-text-primary mb-6 text-center">
              How Citizen's Shield Protects You
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  ),
                  title: 'One-Tap Recording',
                  description: 'Instantly start recording with location data',
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                  title: 'Know Your Rights',
                  description: 'Instant access to legal guidance',
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  title: 'Location-Aware',
                  description: 'State-specific legal information',
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                  ),
                  title: 'Easy Sharing',
                  description: 'Share summaries with legal counsel',
                },
              ].map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 text-primary rounded-lg">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-heading font-semibold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-caption text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </AppShell>
    </>
  );
};

export default HomePage;

