import mongoose, { Schema, Document, Model, Types } from 'mongoose';

interface IReview {
	userId: Types.ObjectId;
	comment: string;
	date: Date;
}

export interface IProduct extends Document {
	name: string;
	description: string;
	price: number;
	image: string;
	stock: number;
	category: Types.ObjectId;
	reviews: IReview[];
}

const ReviewSchema = new Schema<IReview>({
	userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
	comment: { type: String, required: true },
	date: { type: Date, default: Date.now },
});

const ProductSchema = new Schema<IProduct>({
	name: { type: String, required: true },
	description: { type: String, default: '' },
	price: { type: Number, required: true },
	image: { type: String, default: '' },
	stock: { type: Number, default: 0 },
	category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
	reviews: { type: [ReviewSchema], default: [] },
});

export const Product: Model<IProduct> = mongoose.model<IProduct>('Product', ProductSchema);


