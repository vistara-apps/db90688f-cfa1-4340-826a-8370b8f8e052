import React from 'react';
import { clsx } from 'clsx';
import { 
  BookOpen, 
  Clock, 
  MapPin, 
  Star, 
  Bookmark, 
  Share2,
  Eye,
  CheckCircle,
  AlertTriangle,
  Crown
} from 'lucide-react';
import { motion } from 'framer-motion';
import { LegalGuide, Language } from '@/types';
import { BaseProps } from '@/types/common';
import Card from './ui/Card';
import Button from './ui/Button';

export interface GuideCardProps extends BaseProps {
  guide: LegalGuide;
  variant?: 'default' | 'summary';
  showActions?: boolean;
  isBookmarked?: boolean;
  onBookmark?: (guideId: string) => void;
  onShare?: (guideId: string) => void;
  onView?: (guideId: string) => void;
  onRate?: (guideId: string, rating: number) => void;
}

const GuideCard: React.FC<GuideCardProps> = ({
  className,
  guide,
  variant = 'default',
  showActions = true,
  isBookmarked = false,
  onBookmark,
  onShare,
  onView,
  onRate,
  ...props
}) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    onBookmark?.(guide.guideId);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShare?.(guide.guideId);
  };

  const handleView = () => {
    onView?.(guide.guideId);
  };

  const getVerificationIcon = () => {
    switch (guide.verificationStatus) {
      case 'verified':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'pending_review':
        return <Clock className="w-4 h-4 text-warning" />;
      case 'needs_update':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'disputed':
        return <AlertTriangle className="w-4 h-4 text-error" />;
      default:
        return null;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      traffic_stops: 'bg-blue-500/10 text-blue-400',
      searches: 'bg-purple-500/10 text-purple-400',
      arrests: 'bg-red-500/10 text-red-400',
      questioning: 'bg-yellow-500/10 text-yellow-400',
      protests: 'bg-green-500/10 text-green-400',
      home_visits: 'bg-indigo-500/10 text-indigo-400',
      workplace_rights: 'bg-pink-500/10 text-pink-400',
      constitutional_rights: 'bg-accent/10 text-accent',
      miranda_rights: 'bg-orange-500/10 text-orange-400',
      consent: 'bg-teal-500/10 text-teal-400',
      recording_rights: 'bg-cyan-500/10 text-cyan-400',
      general_interactions: 'bg-gray-500/10 text-gray-400',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500/10 text-gray-400';
  };

  const formatCategory = (category: string) => {
    return category.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getReadingLevelColor = (level: string) => {
    const colors = {
      elementary: 'text-green-400',
      middle_school: 'text-blue-400',
      high_school: 'text-yellow-400',
      college: 'text-orange-400',
      graduate: 'text-red-400',
    };
    return colors[level as keyof typeof colors] || 'text-gray-400';
  };

  if (variant === 'summary') {
    return (
      <Card
        className={clsx(
          'cursor-pointer transition-all duration-200',
          'hover:shadow-card-hover hover:scale-[1.02]',
          className
        )}
        onClick={handleView}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...props}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <BookOpen className="w-4 h-4 text-accent flex-shrink-0" />
              <h3 className="text-sm font-semibold text-text-primary truncate">
                {guide.title}
              </h3>
              {guide.requiresSubscription && (
                <Crown className="w-3 h-3 text-accent flex-shrink-0" />
              )}
            </div>
            
            <div className="flex items-center space-x-4 text-xs text-text-secondary">
              <div className="flex items-center space-x-1">
                <MapPin className="w-3 h-3" />
                <span>{guide.jurisdiction.state}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{guide.estimatedReadTime}min</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-3 h-3" />
                <span>{guide.rating.toFixed(1)}</span>
              </div>
            </div>
          </div>
          
          {getVerificationIcon()}
        </div>
      </Card>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className={clsx(
          'cursor-pointer transition-all duration-200',
          'hover:shadow-card-hover',
          className
        )}
        onClick={handleView}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...props}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <BookOpen className="w-5 h-5 text-accent flex-shrink-0" />
              <h3 className="text-heading font-semibold text-text-primary truncate">
                {guide.title}
              </h3>
              {guide.requiresSubscription && (
                <Crown className="w-4 h-4 text-accent flex-shrink-0" />
              )}
            </div>
            
            <p className="text-caption text-text-secondary line-clamp-2 mb-3">
              {guide.description}
            </p>
            
            {/* Category Badge */}
            <span className={clsx(
              'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
              getCategoryColor(guide.category)
            )}>
              {formatCategory(guide.category)}
            </span>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            {getVerificationIcon()}
            {showActions && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBookmark}
                className={clsx(
                  'opacity-0 group-hover:opacity-100 transition-opacity',
                  isHovered && 'opacity-100',
                  isBookmarked && 'text-accent'
                )}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
              >
                <Bookmark className={clsx(
                  'w-4 h-4',
                  isBookmarked && 'fill-current'
                )} />
              </Button>
            )}
          </div>
        </div>

        {/* Metadata */}
        <div className="flex items-center justify-between text-caption text-text-secondary mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <MapPin className="w-3 h-3" />
              <span>{guide.jurisdiction.state}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{guide.estimatedReadTime} min read</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye className="w-3 h-3" />
              <span>{guide.viewCount.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className={clsx(
              'text-xs',
              getReadingLevelColor(guide.readingLevel)
            )}>
              {guide.readingLevel.replace('_', ' ')}
            </span>
            <div className="flex items-center space-x-1">
              <Star className="w-3 h-3 text-yellow-400" />
              <span>{guide.rating.toFixed(1)}</span>
              <span className="text-text-secondary/60">
                ({guide.reviewCount})
              </span>
            </div>
          </div>
        </div>

        {/* Quick Tips Preview */}
        {guide.quickTips.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-text-primary mb-2">
              Quick Tips:
            </h4>
            <div className="space-y-1">
              {guide.quickTips.slice(0, 2).map((tip) => (
                <div
                  key={tip.id}
                  className="flex items-start space-x-2 text-caption text-text-secondary"
                >
                  <div className={clsx(
                    'w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0',
                    tip.type === 'do' && 'bg-success',
                    tip.type === 'dont' && 'bg-error',
                    tip.type === 'warning' && 'bg-warning',
                    tip.type === 'tip' && 'bg-info',
                    tip.type === 'remember' && 'bg-accent'
                  )} />
                  <span className="line-clamp-1">{tip.content}</span>
                </div>
              ))}
              {guide.quickTips.length > 2 && (
                <p className="text-xs text-text-secondary/60 ml-3.5">
                  +{guide.quickTips.length - 2} more tips
                </p>
              )}
            </div>
          </div>
        )}

        {/* Tags */}
        {guide.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {guide.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-surface/80 text-text-secondary text-xs rounded"
              >
                #{tag}
              </span>
            ))}
            {guide.tags.length > 3 && (
              <span className="px-2 py-0.5 bg-surface/80 text-text-secondary text-xs rounded">
                +{guide.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Footer Actions */}
        {showActions && (
          <div className="flex items-center justify-between pt-4 border-t border-text-secondary/10">
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBookmark}
                className={isBookmarked ? 'text-accent' : ''}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
              >
                <Bookmark className={clsx(
                  'w-4 h-4 mr-1',
                  isBookmarked && 'fill-current'
                )} />
                {isBookmarked ? 'Saved' : 'Save'}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleShare}
                aria-label="Share guide"
              >
                <Share2 className="w-4 h-4 mr-1" />
                Share
              </Button>
            </div>
            
            <div className="text-xs text-text-secondary">
              Updated {new Date(guide.lastUpdated).toLocaleDateString()}
            </div>
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default GuideCard;

