import { Schema, model, Document, Types } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description?: string;
  status: 'active' | 'completed';
  owner: Types.ObjectId;
}

const projectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['active', 'completed'], default: 'active' },
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default model<IProject>('Project', projectSchema);
