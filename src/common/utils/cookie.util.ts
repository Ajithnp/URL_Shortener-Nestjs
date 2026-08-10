import { Response } from 'express';

const isProduction = process.env.NODE_ENV === 'production';

interface CookieOptionsOverride {
  path?: string;
}

const buildCookieOptions = (
  maxAge: number,
  override?: CookieOptionsOverride,
) => {
  const sameSite: 'none' | 'lax' = isProduction ? 'none' : 'lax';
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite,
    path: override?.path ?? '/',
    maxAge,
  };
};

export const setAuthCookie = (
  res: Response,
  key: string,
  value: string,
  maxAge: number,
  override?: CookieOptionsOverride,
): void => {
  res.cookie(key, value, buildCookieOptions(maxAge, override));
};

export const clearAuthCookie = (
  res: Response,
  key: string,
  override?: CookieOptionsOverride,
): void => {
  const { httpOnly, secure, sameSite, path } = buildCookieOptions(0, override);
  res.clearCookie(key, { httpOnly, secure, sameSite, path });
};
