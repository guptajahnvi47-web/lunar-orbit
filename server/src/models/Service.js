import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    pillar: { type: String, required: true, enum: ['Platforms', 'Process', 'People'] },
    color: { type: String, required: true },
    title: { type: String, required: true },
    items: { type: [String], default: [] },
    tags: { type: [String], default: [] },
    order: { type: Number, default: 0, index: true }
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);
