interface MessagesType {
  SUCCESS: {
    LOGIN: string;
    LOGOUT: string;
    PROFILE_UPDATED: string;
    DATA_SAVED: string;
  };
  ERROR: {
    INVALID_CREDENTIALS: string;
    REQUIRED_FIELD: string;
    INVALID_EMAIL: string;
    PASSWORD_TOO_SHORT: string;
    NETWORK_ERROR: string;
    UNAUTHORIZED: string;
  };
  VALIDATION: {
    EMAIL_REQUIRED: string;
    PASSWORD_REQUIRED: string;
    FIRST_NAME_REQUIRED: string;
    LAST_NAME_REQUIRED: string;
  };
  CONFIRMATION: {
    DELETE_USER: string;
    LOGOUT: string;
    UNSAVED_CHANGES: string;
  };
}

export const MESSAGES: MessagesType = {
  // Success messages
  SUCCESS: {
    LOGIN: 'Login successful',
    LOGOUT: 'Logout successful',
    PROFILE_UPDATED: 'Profile updated successfully',
    DATA_SAVED: 'Data saved successfully'
  },
  
  // Error messages
  ERROR: {
    INVALID_CREDENTIALS: 'Invalid email or password',
    REQUIRED_FIELD: 'This field is required',
    INVALID_EMAIL: 'Please enter a valid email address',
    PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
    NETWORK_ERROR: 'Network error occurred',
    UNAUTHORIZED: 'You are not authorized to perform this action'
  },
  
  // Validation messages
  VALIDATION: {
    EMAIL_REQUIRED: 'Email is required',
    PASSWORD_REQUIRED: 'Password is required',
    FIRST_NAME_REQUIRED: 'First name is required',
    LAST_NAME_REQUIRED: 'Last name is required'
  },
  
  // Confirmation messages
  CONFIRMATION: {
    DELETE_USER: 'Are you sure you want to delete this user?',
    LOGOUT: 'Are you sure you want to logout?',
    UNSAVED_CHANGES: 'You have unsaved changes. Do you want to continue?'
  }
} as const;