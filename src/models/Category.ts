import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICategory extends Document {
	name: string;
}

const CategorySchema = new Schema<ICategory>({
	name: { type: String, required: true, unique: true, trim: true },
});

export const Category: Model<ICategory> = mongoose.model<ICategory>('Category', CategorySchema);


