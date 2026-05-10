// NRI Parents Care App - Brand Color Palette
// Primary Brand Colors - Trust, Care, Professional
export const BRAND_COLORS = {
  // Primary - Deep Blue (Trust, Professional, Healthcare)
  primary: '#1E3A8A',
  primaryLight: '#2C5282',
  primaryDark: '#152B42',
  
  // Secondary - Warm Orange (Energy, Vitality, Support)
  secondary: '#FF6B35',
  secondaryLight: '#FF8A65',
  secondaryDark: '#E55A2B',
  
  // Success - Green (Health, Growth, Reliability)
  success: '#27AE60',
  successLight: '#2ECC71',
  successDark: '#229954',
  
  // Warning - Amber (Attention, Care, Alert)
  warning: '#F39C12',
  warningLight: '#F5B041',
  warningDark: '#D68910',
  
  // Danger - Red (Emergency, Urgency, Critical)
  danger: '#E74C3C',
  dangerLight: '#F5515C',
  dangerDark: '#C0392B',
  
  // Neutral Grays (Professional, Clean, Senior-Friendly)
  neutral: {
    50: '#F8F9FA',
    100: '#F1F3F4',
    200: '#E9ECEF',
    300: '#DEE2E6',
    400: '#CED4DA',
    500: '#A0AEC0',
    600: '#718096',
    700: '#4A5568',
    800: '#2D3748',
    900: '#1A202C',
  },
  
  // Background Colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F8F9FA',
    card: '#FFFFFF',
    modal: '#FFFFFF',
    input: '#FFFFFF',
  },
  
  // Text Colors
  text: {
    primary: '#1A202C',
    secondary: '#4A5568',
    light: '#718096',
    inverse: '#FFFFFF',
    muted: '#A0AEC0',
  },
  
  // Service Category Colors (Consistent across all screens)
  services: {
    healthcare: '#1E3A8A',  // Primary - Healthcare
    legal: '#1E3A8A',       // Primary - Legal Services
    financial: '#1E3A8A',   // Primary - Financial Services
    daily: '#FF6B35',        // Secondary - Daily Services
    emergency: '#E74C3C',    // Danger - Emergency
    technology: '#718096',   // Neutral - Tech Support
  },
  
  // UI Elements
  ui: {
    border: '#E9ECEF',
    shadow: 'rgba(0, 0, 0, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.5)',
    homeButton: '#1E3A8A',
    tabBar: '#1A202C',
  }
};

// Brand Identity
export const BRAND_IDENTITY = {
  name: 'NRI Parents Care',
  tagline: 'Caring for NRI Parents in India',
  logo: '🏠', // House emoji representing care and home
  version: '1.0.0',
  city: 'Hyderabad',
  country: 'India',
};

// Typography
export const TYPOGRAPHY = {
  fontFamily: {
    primary: 'System', // System font for best readability on all devices
    secondary: 'System',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

// Border Radius
export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
};

// Shadow
export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
};
