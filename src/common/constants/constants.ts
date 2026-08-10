import { seconds } from '@nestjs/throttler';
export const SHORT_URL_LENGTH = 7;
export const MAX_COLLISION_ATTEMPTS = 10;
export const ATTEMPTS = 0;
export const LINKS = '/api/v1/links';
export const LINK_CACHE_TTL = 3600; // 1 hour in seconds

export const RATE_LIMITER = {
  ttl: {
    ttl30s: seconds(30),
    ttl1m: seconds(60),
    ttl1h: seconds(3600),
  },
  limit: {
    limit4: 4,
    limit60: 60,
    limit100: 100,
  },
};

export const CACHE_KEYS = {
  link: (shortCode: string) => `link:${shortCode}`,
  blackList: (token: string) => `blacklist:${token}`,
};
