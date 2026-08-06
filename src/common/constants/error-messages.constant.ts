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
    UNIQUE_CODE_GENERATION_ERROR:
      'Could not generate a unique short link. Please try again.',
    CREATE_FAILED: 'Failed to create link in database',
  },
  COMMON: {
    INTERNAL_ERROR: 'Something went wrong. Please try again later',
  },
} as const;
