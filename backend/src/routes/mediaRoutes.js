const express = require('express');
const requireAdminSession = require('../middleware/requireAdminSession');
const rateLimit = require('../middleware/rateLimit');
const Media = require('../models/mediaModel');

// Kept under Vercel's 4.5 MB request limit. The admin shrinks large photos before uploading.
const MAX_BYTES = 4 * 1024 * 1024;

// Only raster formats, checked by their first bytes rather than trusting the browser.
// SVG is refused on purpose: it can carry scripts.
function detectType(buffer) {
  if (buffer.length < 12) return null;
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'image/jpeg';
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buffer.subarray(0, 4).toString('ascii') === 'GIF8') return 'image/gif';
  if (buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
  const brand = buffer.subarray(4, 12).toString('ascii');
  if (brand === 'ftypavif' || brand === 'ftypavis') return 'image/avif';
  return null;
}

function publicBaseUrl(req) {
  const configured = (process.env.PUBLIC_API_URL || '').trim().replace(/\/+$/, '');
  return configured || `${req.protocol}://${req.get('host')}`;
}

const router = express.Router();

router.post(
  '/',
  requireAdminSession,
  rateLimit({ windowMs: 10 * 60 * 1000, max: 60, message: 'Too many uploads. Try again in a few minutes.' }),
  (req, res, next) => express.raw({ type: () => true, limit: MAX_BYTES })(req, res, (error) => {
    if (error?.type === 'entity.too.large') return res.status(413).json({ error: 'That image is larger than 4 MB.' });
    return next(error);
  }),
  async (req, res, next) => {
    try {
      const data = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
      const contentType = detectType(data);
      if (!contentType) {
        return res.status(400).json({ error: 'Upload a JPG, PNG, WebP, GIF or AVIF image.' });
      }
      const name = String(req.get('X-File-Name') || '').slice(0, 200);
      const media = await Media.create({ name: decodeURIComponent(name || 'image'), contentType, size: data.length, data });
      return res.status(201).json({ id: String(media._id), url: `${publicBaseUrl(req)}/api/media/${media._id}`, size: data.length, contentType });
    } catch (error) {
      return next(error);
    }
  },
);

router.get('/:id', async (req, res, next) => {
  try {
    if (!/^[a-f0-9]{24}$/i.test(req.params.id)) return res.status(404).json({ error: 'Image not found.' });
    const media = await Media.findById(req.params.id).lean();
    if (!media) return res.status(404).json({ error: 'Image not found.' });
    // lean() returns BSON Binary for Buffer fields; .buffer is the raw bytes.
    const bytes = Buffer.isBuffer(media.data) ? media.data : Buffer.from(media.data.buffer);
    res.set({
      'Content-Type': media.contentType,
      'Content-Length': String(bytes.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
      'Cross-Origin-Resource-Policy': 'cross-origin',
    });
    return res.end(bytes);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
