export const SUCCESS_MESSAGES = {
  GENERIC: {
    OK: 'Request successful',
  },
  AUTH: {
    REGISTERED: 'Account created successfully',
    LOGGED_IN: 'Logged in successfully',
    LOGGED_OUT: 'Logged out successfully',
    TOKEN_REFRESHED: 'Token refreshed successfully',
    FORGOT_PASSWORD_EMAIL: 'Email verified. You may now reset your password.',
    PASSWORD_RESET: 'Password reset successfully',
  },
  LINK: {
    CREATED: 'Short link created successfully',
    DELETED: 'Link deleted successfully',
  },
  REDIS: {
    CONNECTED: 'Redis connected successfully',
    ERROR: 'Redis connection error',
  },
} as const;
