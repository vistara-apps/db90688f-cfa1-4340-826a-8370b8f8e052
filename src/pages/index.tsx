import React from 'react';
import Head from 'next/head';
import { 
  Shield, 
  BookOpen, 
  Mic, 
  Share2, 
  Globe, 
  Star,
  Users,
  Clock,
  MapPin,
  ArrowRight,
  Play,
  CheckCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import AppShell from '@/components/AppShell';
import Card, { CardContent, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ActionButton from '@/components/ActionButton';
import GuideCard from '@/components/GuideCard';
import { useAuth } from '@/hooks/useAuth';
import { useLocation } from '@/hooks/useLocation';
import { useLegalGuides } from '@/hooks/useLegalGuides';
import { useIncidents } from '@/hooks/useIncidents';

const HomePage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { location, state } = useLocation();
  const { guides, loading: guidesLoading } = useLegalGuides({ 
    state: state?.state,
    limit: 3 
  });
  const { incidents, stats } = useIncidents();

  const features = [
    {
      icon: BookOpen,
      title: 'Know Your Rights',
      description: 'Instant access to essential legal information and your constitutional rights.',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: Mic,
      title: 'One-Tap Recording',
      description: 'Discreet incident recording with automatic location and timestamp capture.',
      color: 'text-red-400',
      bgColor: 'bg-red-500/10',
    },
    {
      icon: Share2,
      title: 'Smart Summaries',
      description: 'AI-powered incident summaries that are easy to share with legal counsel.',
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Available in English and Spanish with culturally appropriate guidance.',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
    },
  ];

  const quickStats = [
    {
      icon: Users,
      label: 'Active Users',
      value: '50K+',
      description: 'People protected daily',
    },
    {
      icon: BookOpen,
      label: 'Legal Guides',
      value: '500+',
      description: 'State-specific resources',
    },
    {
      icon: Star,
      label: 'User Rating',
      value: '4.9',
      description: 'App store average',
    },
    {
      icon: Shield,
      label: 'Incidents Documented',
      value: '25K+',
      description: 'Successfully recorded',
    },
  ];

  const handleQuickAction = (action: string) => {
    // Handle navigation to different sections
    console.log('Quick action:', action);
  };

  return (
    <>
      <Head>
        <title>Citizen's Shield - Know Your Rights, Instantly</title>
        <meta 
          name="description" 
          content="Immediate legal guidance and incident documentation tools for law enforcement encounters. Know your rights, record incidents, and stay protected." 
        />
      </Head>

      <AppShell
        currentPage="home"
        user={user}
        onNavigate={handleQuickAction}
      >
        <div className="space-y-8">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-8"
          >
            <div className="flex items-center justify-center mb-6">
              <Shield className="w-16 h-16 text-accent mr-4" />
              <div>
                <h1 className="text-display text-text-primary mb-2">
                  Welcome to Citizen's Shield
                </h1>
                <p className="text-heading text-text-secondary">
                  Know Your Rights, Instantly
                </p>
              </div>
            </div>
            
            <p className="text-body text-text-secondary max-w-2xl mx-auto mb-8">
              Your mobile-first companion for legal guidance and incident documentation. 
              Empowering you with immediate access to your rights and tools to protect yourself 
              during law enforcement encounters.
            </p>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <ActionButton
                icon={<Mic className="w-6 h-6" />}
                label="Record Incident"
                description="Start recording immediately"
                variant="recorder"
                urgent
                onClick={() => handleQuickAction('record')}
              />
              
              <ActionButton
                icon={<BookOpen className="w-6 h-6" />}
                label="Know Your Rights"
                description="Access legal guidance"
                variant="primary"
                onClick={() => handleQuickAction('rights-guide')}
              />
              
              <ActionButton
                icon={<Share2 className="w-6 h-6" />}
                label="Share Location"
                description="Send to emergency contacts"
                variant="secondary"
                onClick={() => handleQuickAction('share-location')}
              />
            </div>
          </motion.section>

          {/* Location-Based Information */}
          {location && state && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                <CardHeader
                  title={`Legal Information for ${state.state}`}
                  subtitle="Customized guidance based on your location"
                  action={
                    <MapPin className="w-5 h-5 text-primary" />
                  }
                />
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-semibold text-text-primary mb-2">
                        Recording Laws
                      </h4>
                      <p className="text-caption text-text-secondary">
                        {state.state} is a one-party consent state. You can legally record 
                        conversations you're part of without notifying other parties.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-text-primary mb-2">
                        Stop & Identify
                      </h4>
                      <p className="text-caption text-text-secondary">
                        You are not required to provide identification unless you're 
                        lawfully detained or arrested.
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-text-secondary/10">
                    <Button
                      variant="outline"
                      size="sm"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                      onClick={() => handleQuickAction('state-laws')}
                    >
                      View Complete {state.state} Laws
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.section>
          )}

          {/* Recent Guides */}
          {guides && guides.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-heading font-semibold text-text-primary">
                  Recommended Legal Guides
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => handleQuickAction('rights-guide')}
                >
                  View All
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {guides.slice(0, 3).map((guide) => (
                  <GuideCard
                    key={guide.guideId}
                    guide={guide}
                    variant="summary"
                    onView={() => handleQuickAction(`guide-${guide.guideId}`)}
                  />
                ))}
              </div>
            </motion.section>
          )}

          {/* User Dashboard (if authenticated) */}
          {isAuthenticated && user && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-heading font-semibold text-text-primary mb-6">
                Your Dashboard
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="text-center">
                  <CardContent padding="md">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {stats?.totalIncidents || 0}
                    </div>
                    <div className="text-caption text-text-secondary">
                      Total Incidents
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="text-center">
                  <CardContent padding="md">
                    <div className="text-2xl font-bold text-accent mb-1">
                      {stats?.totalRecordings || 0}
                    </div>
                    <div className="text-caption text-text-secondary">
                      Recordings Made
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="text-center">
                  <CardContent padding="md">
                    <div className="text-2xl font-bold text-success mb-1">
                      {Math.round((stats?.storageUsed || 0) / 1024 / 1024)}MB
                    </div>
                    <div className="text-caption text-text-secondary">
                      Storage Used
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="text-center">
                  <CardContent padding="md">
                    <div className="text-2xl font-bold text-warning mb-1">
                      {user.subscriptionStatus === 'premium' ? 'Premium' : 'Free'}
                    </div>
                    <div className="text-caption text-text-secondary">
                      Account Type
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Incidents */}
              {incidents && incidents.length > 0 && (
                <Card>
                  <CardHeader
                    title="Recent Incidents"
                    subtitle="Your latest recorded incidents"
                    action={
                      <Button
                        variant="ghost"
                        size="sm"
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                        onClick={() => handleQuickAction('incidents')}
                      >
                        View All
                      </Button>
                    }
                  />
                  <CardContent>
                    <div className="space-y-3">
                      {incidents.slice(0, 3).map((incident) => (
                        <div
                          key={incident.incidentId}
                          className="flex items-center justify-between p-3 bg-surface/50 rounded-md"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-primary rounded-full" />
                            <div>
                              <p className="text-sm font-medium text-text-primary">
                                {incident.title || 'Untitled Incident'}
                              </p>
                              <p className="text-xs text-text-secondary">
                                {new Date(incident.recordedAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {incident.status === 'completed' && (
                              <CheckCircle className="w-4 h-4 text-success" />
                            )}
                            <Clock className="w-4 h-4 text-text-secondary" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.section>
          )}

          {/* Features Overview */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="text-heading font-semibold text-text-primary mb-6 text-center">
              Powerful Features to Protect Your Rights
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                  >
                    <Card hoverable className="h-full">
                      <CardContent padding="lg">
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 rounded-lg ${feature.bgColor}`}>
                            <Icon className={`w-6 h-6 ${feature.color}`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-text-primary mb-2">
                              {feature.title}
                            </h3>
                            <p className="text-text-secondary">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          {/* Quick Stats */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8"
          >
            <h2 className="text-heading font-semibold text-text-primary mb-8 text-center">
              Trusted by Thousands
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {quickStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    className="text-center"
                  >
                    <div className="flex justify-center mb-3">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <div className="text-2xl font-bold text-text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm font-medium text-text-primary mb-1">
                      {stat.label}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {stat.description}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          {/* Call to Action */}
          {!isAuthenticated && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-center py-8"
            >
              <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                <CardContent padding="lg">
                  <h2 className="text-heading font-semibold text-text-primary mb-4">
                    Ready to Protect Your Rights?
                  </h2>
                  <p className="text-text-secondary mb-6 max-w-md mx-auto">
                    Join thousands of users who trust Citizen's Shield to keep them 
                    informed and protected during law enforcement encounters.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => handleQuickAction('register')}
                    >
                      Get Started Free
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      leftIcon={<Play className="w-4 h-4" />}
                      onClick={() => handleQuickAction('demo')}
                    >
                      Watch Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.section>
          )}
        </div>
      </AppShell>
    </>
  );
};

export default HomePage;

