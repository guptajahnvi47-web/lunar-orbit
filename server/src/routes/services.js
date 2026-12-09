import { Router } from 'express';
import Service from '../models/Service.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const items = await Service.find().sort({ order: 1 }).select('-_id -__v -createdAt -updatedAt').lean();
    res.set('Cache-Control', 'public, max-age=300');
    res.json(items);
  } catch (err) {
    next(err);
  }
});

export default router;
