import mongoose, { Schema, Document, Model, Types } from 'mongoose';

interface ICartProduct {
	productId: Types.ObjectId;
	quantity: number;
}

export interface ICart extends Document {
	userId: Types.ObjectId;
	products: ICartProduct[];
	totalPrice: number;
}

const CartProductSchema = new Schema<ICartProduct>({
	productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
	quantity: { type: Number, required: true, min: 1 },
});

const CartSchema = new Schema<ICart>({
	userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
	products: { type: [CartProductSchema], default: [] },
	totalPrice: { type: Number, default: 0 },
});

export const Cart: Model<ICart> = mongoose.model<ICart>('Cart', CartSchema);
