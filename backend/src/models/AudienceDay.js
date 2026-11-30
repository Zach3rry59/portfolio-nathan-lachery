import mongoose from 'mongoose';
import { audienceKeys } from '../../../shared/audience.js';

const schema = new mongoose.Schema({
  _id: String,
  expiresAt: { type: Date, required: true, expires: 0 },
  ...Object.fromEntries(audienceKeys.map(key => [key, Number])),
}, { versionKey: false, strict: 'throw' });
export const AudienceDay = mongoose.model('AudienceDay', schema);
