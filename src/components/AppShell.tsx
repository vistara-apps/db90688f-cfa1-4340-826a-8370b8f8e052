import React from 'react';
import { clsx } from 'clsx';
import { 
  Shield, 
  Mic, 
  BookOpen, 
  Settings, 
  User,
  Menu,
  X,
  Home,
  FileText,
  Crown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BaseProps } from '@/types/common';
import Button from './ui/Button';

export interface AppShellProps extends BaseProps {
  variant?: 'default' | 'compact';
  currentPage?: string;
  user?: {
    name?: string;
    avatar?: string;
    subscriptionStatus: 'free' | 'premium';
  };
  onNavigate?: (page: string) => void;
}

const AppShell: React.FC<AppShellProps> = ({
  children,
  className,
  variant = 'default',
  currentPage = 'home',
  user,
  onNavigate,
  ...props
}) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const navigationItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      href: '/',
    },
    {
      id: 'rights-guide',
      label: 'Know Your Rights',
      icon: BookOpen,
      href: '/rights-guide',
    },
    {
      id: 'record',
      label: 'Record Incident',
      icon: Mic,
      href: '/record-incident',
      primary: true,
    },
    {
      id: 'incidents',
      label: 'My Incidents',
      icon: FileText,
      href: '/incidents',
    },
    {
      id: 'subscription',
      label: 'Subscription',
      icon: Crown,
      href: '/subscription',
      badge: user?.subscriptionStatus === 'free' ? 'Upgrade' : undefined,
    },
  ];

  const handleNavigation = (item: typeof navigationItems[0]) => {
    onNavigate?.(item.id);
    setSidebarOpen(false);
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className={clsx('min-h-screen bg-bg', className)} {...props}>
      {/* Mobile Header */}
      <header className="lg:hidden bg-surface border-b border-text-secondary/10 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <div className="flex items-center space-x-2">
              <Shield className="w-6 h-6 text-accent" />
              <span className="text-heading font-bold text-text-primary">
                Citizen's Shield
              </span>
            </div>
          </div>
          
          {user && (
            <div className="flex items-center space-x-2">
              {user.subscriptionStatus === 'premium' && (
                <Crown className="w-4 h-4 text-accent" />
              )}
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name || 'User'}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <User className="w-4 h-4 text-white" />
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
              onClick={closeSidebar}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="lg:hidden fixed inset-y-0 left-0 w-64 bg-surface border-r border-text-secondary/10 z-50"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-6 h-6 text-accent" />
                    <span className="text-heading font-bold text-text-primary">
                      Citizen's Shield
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={closeSidebar}
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                
                <nav className="space-y-2">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavigation(item)}
                        className={clsx(
                          'w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left',
                          'transition-colors duration-200',
                          isActive
                            ? 'bg-primary text-white'
                            : 'text-text-secondary hover:text-text-primary hover:bg-surface/80',
                          item.primary && !isActive && 'text-accent hover:text-accent'
                        )}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        <span className="font-medium">{item.label}</span>
                        {item.badge && (
                          <span className="ml-auto px-2 py-0.5 text-xs bg-accent text-bg rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Layout */}
      <div className="lg:flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-surface border-r border-text-secondary/10">
          <div className="flex-1 flex flex-col min-h-0">
            {/* Logo */}
            <div className="flex items-center space-x-2 px-6 py-4 border-b border-text-secondary/10">
              <Shield className="w-8 h-8 text-accent" />
              <div>
                <h1 className="text-heading font-bold text-text-primary">
                  Citizen's Shield
                </h1>
                <p className="text-caption text-text-secondary">
                  Know Your Rights, Instantly
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item)}
                    className={clsx(
                      'w-full flex items-center space-x-3 px-3 py-3 rounded-md text-left',
                      'transition-all duration-200 group',
                      isActive
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface/80',
                      item.primary && !isActive && 'text-accent hover:text-accent hover:bg-accent/10'
                    )}
                  >
                    <Icon className={clsx(
                      'w-5 h-5 flex-shrink-0',
                      item.primary && !isActive && 'group-hover:scale-110 transition-transform'
                    )} />
                    <span className="font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto px-2 py-0.5 text-xs bg-accent text-bg rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* User Profile */}
            {user && (
              <div className="px-4 py-4 border-t border-text-secondary/10">
                <div className="flex items-center space-x-3 px-3 py-2">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name || 'User'}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <User className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {user.name || 'User'}
                    </p>
                    <div className="flex items-center space-x-1">
                      {user.subscriptionStatus === 'premium' && (
                        <Crown className="w-3 h-3 text-accent" />
                      )}
                      <p className="text-xs text-text-secondary capitalize">
                        {user.subscriptionStatus}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleNavigation({ id: 'settings', label: 'Settings', icon: Settings, href: '/settings' })}
                    aria-label="Settings"
                  >
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className={clsx(
          'flex-1 min-h-screen',
          'lg:ml-64', // Offset for sidebar
          variant === 'compact' ? 'p-4' : 'p-6'
        )}>
          <div className="max-w-4xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Emergency Quick Action (Floating) */}
      <div className="fixed bottom-6 right-6 z-30">
        <Button
          variant="primary"
          size="lg"
          onClick={() => handleNavigation({ id: 'record', label: 'Record', icon: Mic, href: '/record' })}
          className="rounded-full w-14 h-14 shadow-lg hover:shadow-xl bg-error hover:bg-error/90"
          aria-label="Emergency record"
        >
          <Mic className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};

export default AppShell;

