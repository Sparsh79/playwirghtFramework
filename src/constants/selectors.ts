interface SelectorsType {
  SUBMIT_BUTTON: string;
  CANCEL_BUTTON: string;
  LOADING_SPINNER: string;
  ERROR_MESSAGE: string;
  SUCCESS_MESSAGE: string;
  HEADER: {
    LOGO: string;
    SEARCH_INPUT: string;
    PROFILE_MENU: string;
    NOTIFICATION_ICON: string;
  };
  LOGIN: {
    EMAIL_INPUT: string;
    PASSWORD_INPUT: string;
    LOGIN_BUTTON: string;
    REMEMBER_ME: string;
    FORGOT_PASSWORD: string;
  };
  DASHBOARD: {
    WELCOME_MESSAGE: string;
    USER_AVATAR: string;
    SIDEBAR_MENU: string;
  };
  MODAL: {
    CONTAINER: string;
    TITLE: string;
    CONTENT: string;
    CLOSE_BUTTON: string;
  };
}

export const SELECTORS: SelectorsType = {
  // Common selectors
  SUBMIT_BUTTON: '[data-testid="submit-button"]',
  CANCEL_BUTTON: '[data-testid="cancel-button"]',
  LOADING_SPINNER: '[data-testid="loading-spinner"]',
  ERROR_MESSAGE: '[data-testid="error-message"]',
  SUCCESS_MESSAGE: '[data-testid="success-message"]',
  
  // Header selectors
  HEADER: {
    LOGO: '[data-testid="app-logo"]',
    SEARCH_INPUT: '[data-testid="search-input"]',
    PROFILE_MENU: '[data-testid="profile-menu"]',
    NOTIFICATION_ICON: '[data-testid="notification-icon"]'
  },
  
  // Login page selectors
  LOGIN: {
    EMAIL_INPUT: '[data-testid="email-input"]',
    PASSWORD_INPUT: '[data-testid="password-input"]',
    LOGIN_BUTTON: '[data-testid="login-button"]',
    REMEMBER_ME: '[data-testid="remember-me"]',
    FORGOT_PASSWORD: '[data-testid="forgot-password"]'
  },
  
  // Dashboard selectors
  DASHBOARD: {
    WELCOME_MESSAGE: '[data-testid="welcome-message"]',
    USER_AVATAR: '[data-testid="user-avatar"]',
    SIDEBAR_MENU: '[data-testid="sidebar-menu"]'
  },
  
  // Modal selectors
  MODAL: {
    CONTAINER: '[data-testid="modal"]',
    TITLE: '[data-testid="modal-title"]',
    CONTENT: '[data-testid="modal-content"]',
    CLOSE_BUTTON: '[data-testid="modal-close"]'
  }
} as const;