import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { z } from 'zod';
import Inquiry, { INTERESTS } from '../models/Inquiry.js';
import { adminAuth } from '../middleware/adminAuth.js';

const router = Router();

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(80),
  email: z.string().trim().email('Enter a valid email address.').max(160),
  company: z.string().trim().max(120).optional().default(''),
  interest: z.enum(INTERESTS).optional().default(INTERESTS[0]),
  message: z.string().trim().min(10, 'Tell us a little more (at least 10 characters).').max(2000, 'Keep the message under 2000 characters.'),
  website: z.string().max(200).optional().default('') // honeypot
});

// A few messages per connection is plenty for a contact form.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many requests. Try again later.' }
});

// Public: submit an inquiry
router.post('/', limiter, async (req, res, next) => {
  try {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      const errors = {};
      for (const issue of parsed.error.issues) errors[issue.path[0]] ||= issue.message;
      return res.status(400).json({ message: 'Please check the form.', errors });
    }
    const { website, ...data } = parsed.data;
    // Bots fill the hidden field. Reply as if it worked and store nothing.
    if (website) return res.status(201).json({ ok: true });
    const doc = await Inquiry.create(data);
    res.status(201).json({ ok: true, id: doc._id });
  } catch (err) {
    next(err);
  }
});

// Admin: list inquiries (newest first). ?status=new|read|replied&page=1&limit=25
router.get('/', adminAuth, async (req, res, next) => {
  try {
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 25, 1), 100);
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const filter = ['new', 'read', 'replied'].includes(req.query.status) ? { status: req.query.status } : {};
    const [items, total] = await Promise.all([
      Inquiry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Inquiry.countDocuments(filter)
    ]);
    res.json({ items, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
});

// Admin: change status
router.patch('/:id', adminAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid id' });
    const body = z.object({ status: z.enum(['new', 'read', 'replied']) }).safeParse(req.body);
    if (!body.success) return res.status(400).json({ message: 'status must be new, read or replied' });
    const doc = await Inquiry.findByIdAndUpdate(req.params.id, { status: body.data.status }, { new: true });
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

export default router;
