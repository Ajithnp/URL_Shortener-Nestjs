export const ERROR_MESSAGES = {
  AUTH: {
    EMAIL_ALREADY_EXISTS: 'Email already in use',
    INVALID_CREDENTIALS: 'Invalid credentials',
    UNAUTHORIZED: 'You are not authorized to perform this action',
  },
  USER: {
    NOT_FOUND: 'User not found',
  },
  LINK: {
    NOT_FOUND: 'Link not found',
    INVALID_URL: 'Please provide a valid URL',
  },
  COMMON: {
    INTERNAL_ERROR: 'Something went wrong. Please try again later',
  },
} as const;

