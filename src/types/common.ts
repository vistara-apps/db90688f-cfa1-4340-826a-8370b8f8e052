import React from 'react';

// Common utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Component types
export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
  'data-testid'?: string;
}

export interface ClickableProps extends BaseProps {
  onClick?: (event: React.MouseEvent) => void;
  disabled?: boolean;
  loading?: boolean;
}

export interface FormProps extends BaseProps {
  onSubmit?: (event: React.FormEvent) => void;
  disabled?: boolean;
  loading?: boolean;
}

// Size variants
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type Spacing = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// Color variants
export type ColorVariant = 
  | 'primary'
  | 'secondary' 
  | 'accent'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'neutral';

// Component variants
export type ButtonVariant = 
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'link'
  | 'destructive';

export type InputVariant = 
  | 'default'
  | 'filled'
  | 'outline'
  | 'underline';

export type CardVariant = 
  | 'default'
  | 'elevated'
  | 'outlined'
  | 'filled';

// Loading states
export interface LoadingProps {
  loading?: boolean;
  loadingText?: string;
  loadingComponent?: React.ComponentType;
}

// Error states
export interface ErrorProps {
  error?: Error | string | null;
  onRetry?: () => void;
  errorComponent?: React.ComponentType<{ error: Error | string; onRetry?: () => void }>;
}

// Async states
export interface AsyncState<T = any> {
  data?: T;
  loading: boolean;
  error?: Error | string | null;
}

// Form field types
export type FieldType = 
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'search'
  | 'textarea'
  | 'select'
  | 'multiselect'
  | 'checkbox'
  | 'radio'
  | 'switch'
  | 'slider'
  | 'date'
  | 'time'
  | 'datetime'
  | 'file'
  | 'color';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
  group?: string;
}

// Animation types
export type AnimationType = 
  | 'fade'
  | 'slide'
  | 'scale'
  | 'rotate'
  | 'bounce'
  | 'pulse';

export type AnimationDirection = 
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'in'
  | 'out';

export interface AnimationProps {
  animation?: AnimationType;
  direction?: AnimationDirection;
  duration?: number;
  delay?: number;
  easing?: string;
}

// Layout types
export type FlexDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';
export type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';
export type JustifyContent = 
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';
export type AlignItems = 
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'baseline'
  | 'stretch';

export interface FlexProps {
  direction?: FlexDirection;
  wrap?: FlexWrap;
  justify?: JustifyContent;
  align?: AlignItems;
  gap?: Spacing;
}

export interface GridProps {
  columns?: number | string;
  rows?: number | string;
  gap?: Spacing;
  columnGap?: Spacing;
  rowGap?: Spacing;
}

// Responsive types
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type ResponsiveValue<T> = T | {
  [K in Breakpoint]?: T;
};

// Theme types
export interface ThemeColors {
  bg: string;
  surface: string;
  primary: string;
  accent: string;
  'text-primary': string;
  'text-secondary': string;
  success: string;
  warning: string;
  error: string;
  info: string;
}

export interface ThemeSpacing {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
}

export interface ThemeRadius {
  sm: string;
  md: string;
  lg: string;
}

export interface ThemeShadows {
  card: string;
  'card-hover': string;
  'inner-glow': string;
}

export interface ThemeTypography {
  display: {
    fontSize: string;
    lineHeight: string;
    fontWeight: string;
  };
  heading: {
    fontSize: string;
    lineHeight: string;
    fontWeight: string;
  };
  body: {
    fontSize: string;
    lineHeight: string;
    fontWeight: string;
  };
  caption: {
    fontSize: string;
    lineHeight: string;
    fontWeight: string;
  };
}

export interface Theme {
  colors: ThemeColors;
  spacing: ThemeSpacing;
  radius: ThemeRadius;
  shadows: ThemeShadows;
  typography: ThemeTypography;
}

// Event types
export interface CustomEvent<T = any> {
  type: string;
  data: T;
  timestamp: Date;
  source?: string;
}

// Utility types for hooks
export interface UseAsyncOptions {
  immediate?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
}

export interface UseLocalStorageOptions {
  serializer?: {
    read: (value: string) => any;
    write: (value: any) => string;
  };
  syncAcrossTabs?: boolean;
}

// Permission types
export type Permission = 
  | 'camera'
  | 'microphone'
  | 'geolocation'
  | 'notifications'
  | 'storage';

export interface PermissionState {
  granted: boolean;
  denied: boolean;
  prompt: boolean;
}

// Device types
export interface DeviceCapabilities {
  hasCamera: boolean;
  hasMicrophone: boolean;
  hasGeolocation: boolean;
  hasNotifications: boolean;
  hasStorage: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  supportsWebRTC: boolean;
  supportsServiceWorker: boolean;
  supportsPWA: boolean;
}

// Network types
export interface NetworkState {
  online: boolean;
  effectiveType?: '2g' | '3g' | '4g' | 'slow-2g';
  downlink?: number;
  rtt?: number;
  saveData?: boolean;
}

// Accessibility types
export interface A11yProps {
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-expanded'?: boolean;
  'aria-hidden'?: boolean;
  'aria-disabled'?: boolean;
  'aria-required'?: boolean;
  'aria-invalid'?: boolean;
  role?: string;
  tabIndex?: number;
}

// Search and filter types
export interface SearchFilters {
  query?: string;
  category?: string[];
  tags?: string[];
  dateFrom?: Date;
  dateTo?: Date;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  offset?: number;
  limit?: number;
}

// File types
export interface FileInfo {
  name: string;
  size: number;
  type: string;
  lastModified: number;
  url?: string;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

// Validation types
export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean | string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

// Toast/notification types
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastOptions {
  type?: ToastType;
  duration?: number;
  position?: 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  dismissible?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Modal types
export interface ModalProps extends BaseProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  size?: Size;
  closable?: boolean;
  maskClosable?: boolean;
  keyboard?: boolean;
  centered?: boolean;
  destroyOnClose?: boolean;
}

// Drawer types
export interface DrawerProps extends BaseProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  placement?: 'top' | 'right' | 'bottom' | 'left';
  size?: Size | number;
  closable?: boolean;
  maskClosable?: boolean;
  keyboard?: boolean;
}

// Table types
export interface TableColumn<T = any> {
  key: string;
  title: string;
  dataIndex?: keyof T;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  filterable?: boolean;
  fixed?: 'left' | 'right';
}

export interface TableProps<T = any> extends BaseProps {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  pagination?: boolean | PaginationParams;
  rowKey?: keyof T | ((record: T) => string);
  onRow?: (record: T, index: number) => React.HTMLAttributes<HTMLTableRowElement>;
  scroll?: { x?: number | string; y?: number | string };
}

// Chart types
export interface ChartDataPoint {
  x: string | number | Date;
  y: number;
  label?: string;
  color?: string;
}

export interface ChartSeries {
  name: string;
  data: ChartDataPoint[];
  color?: string;
  type?: 'line' | 'bar' | 'area' | 'pie';
}

export interface ChartProps extends BaseProps {
  data: ChartSeries[];
  type?: 'line' | 'bar' | 'area' | 'pie' | 'mixed';
  width?: number | string;
  height?: number | string;
  responsive?: boolean;
  legend?: boolean;
  tooltip?: boolean;
  grid?: boolean;
  animation?: boolean;
}

