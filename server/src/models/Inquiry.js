import mongoose from 'mongoose';

export const INTERESTS = [
  'Software & IT consulting',
  'Business operations & compliance',
  'Training, HR & careers',
  'Marketing services',
  'Something else'
];

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    company: { type: String, trim: true, maxlength: 120, default: '' },
    interest: { type: String, enum: INTERESTS, default: INTERESTS[0] },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: { type: String, enum: ['new', 'read', 'replied'], default: 'new', index: true }
  },
  { timestamps: true }
);

inquirySchema.index({ createdAt: -1 });

export default mongoose.model('Inquiry', inquirySchema);
