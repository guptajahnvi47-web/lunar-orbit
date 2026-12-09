import crypto from 'node:crypto';

// Protects admin routes with a shared secret sent as the x-admin-key header.
export function adminAuth(req, res, next) {
  const expected = process.env.ADMIN_KEY || '';
  const given = String(req.get('x-admin-key') || '');
  const a = crypto.createHash('sha256').update(given).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  // Refuse when no real key is configured, and compare in constant time.
  if (!expected || expected === 'change-me' || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  next();
}
