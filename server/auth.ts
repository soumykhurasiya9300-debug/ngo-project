import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { Request, Response, NextFunction } from 'express';
import type { AdminUserRecord } from './store.ts';

const SECRET_FILE = path.resolve('data/.session-secret');
let cachedSecret: string | null = null;
const revokedJtis = new Set<string>();

export async function getSessionSecret(): Promise<string> {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  if (cachedSecret) return cachedSecret;
  try {
    const existing = await fs.readFile(SECRET_FILE, 'utf8');
    if (existing.trim().length >= 32) {
      cachedSecret = existing.trim();
      return cachedSecret;
    }
  } catch {
    // Generate persistent random secret on first boot
  }
  await fs.mkdir(path.dirname(SECRET_FILE), { recursive: true });
  cachedSecret = crypto.randomBytes(48).toString('hex');
  await fs.writeFile(SECRET_FILE, cachedSecret, { mode: 0o600 });
  return cachedSecret;
}

export function hashSecret(value: string): { hash: string; salt: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(value, salt, 64).toString('hex');
  return { hash: derived, salt };
}

export function verifySecret(
  value: string,
  expectedHash: string,
  salt: string
): boolean {
  const derived = crypto.scryptSync(value, salt, 64);
  const expectedBuf = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

interface TokenPayload {
  sub: string;
  email: string;
  name: string;
  jti: string;
  exp: number;
}

export async function createSessionToken(
  user: AdminUserRecord
): Promise<string> {
  const secret = await getSessionSecret();
  const payload: TokenPayload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    jti: crypto.randomBytes(16).toString('hex'),
    exp: Date.now() + 1000 * 60 * 60 * 12, // 12 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', secret)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export async function verifySessionToken(
  token: string
): Promise<TokenPayload | null> {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const secret = await getSessionSecret();
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }
  try {
    const payload = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as TokenPayload;
    if (!payload.exp || payload.exp < Date.now()) return null;
    if (revokedJtis.has(payload.jti)) return null;
    return payload;
  } catch {
    return null;
  }
}

export function revokeTokenPayload(payload: TokenPayload | null) {
  if (payload?.jti) {
    revokedJtis.add(payload.jti);
  }
}

export function extractTokenFromRequest(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    const cookies = cookieHeader.split(';').map((c) => c.trim());
    for (const cookie of cookies) {
      if (cookie.startsWith('ppf_admin_token=')) {
        return decodeURIComponent(cookie.slice('ppf_admin_token='.length));
      }
    }
  }
  return null;
}

export interface AuthenticatedRequest extends Request {
  admin?: TokenPayload;
}

export async function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const token = extractTokenFromRequest(req);
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  const payload = await verifySessionToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
  req.admin = payload;
  next();
}
