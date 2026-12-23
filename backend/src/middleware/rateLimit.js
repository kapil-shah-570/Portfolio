// Small in-memory, per-IP rate limiter. On serverless hosts each instance keeps
// its own counters, so this slows down abuse rather than enforcing a hard quota.
module.exports = function rateLimit({ windowMs, max, message }) {
  const hits = new Map();

  return function rateLimitMiddleware(req, res, next) {
    const now = Date.now();
    const key = req.ip || req.socket?.remoteAddress || 'unknown';
    let entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(key, entry);
    }
    entry.count += 1;

    if (hits.size > 5000) {
      for (const [storedKey, stored] of hits) {
        if (stored.resetAt <= now) hits.delete(storedKey);
      }
    }

    if (entry.count > max) {
      res.set('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000)));
      return res.status(429).json({ error: message });
    }
    return next();
  };
};
