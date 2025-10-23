interface UrlsType {
  BASE_URL: string;
  PAGES: {
    HOME: string;
    LOGIN: string;
    REGISTER: string;
    DASHBOARD: string;
    PROFILE: string;
    SETTINGS: string;
    FORGOT_PASSWORD: string;
    RESET_PASSWORD: string;
  };
}

export const URLS: UrlsType = {
  // Base URL for browser automation
  BASE_URL: 'http://localhost:3000',
  
  // Page URLs for browser navigation
  PAGES: {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    DASHBOARD: '/dashboard',
    PROFILE: '/profile',
    SETTINGS: '/settings',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password'
  }
} as const;