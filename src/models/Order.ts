import mongoose, { Schema, Document, Model, Types } from 'mongoose';

interface IOrderProduct {
	productId: Types.ObjectId;
	quantity: number;
	price: number;
}

export interface IOrder extends Document {
	userId: Types.ObjectId;
	products: IOrderProduct[];
	totalPrice: number;
	status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
	createdAt: Date;
}

const OrderProductSchema = new Schema<IOrderProduct>({
	productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
	quantity: { type: Number, required: true },
	price: { type: Number, required: true },
});

const OrderSchema = new Schema<IOrder>(
	{
		userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
		products: { type: [OrderProductSchema], default: [] },
		totalPrice: { type: Number, required: true },
		status: { type: String, enum: ['pending', 'paid', 'shipped', 'completed', 'cancelled'], default: 'pending' },
		createdAt: { type: Date, default: Date.now },
	},
	{ timestamps: false }
);

export const Order: Model<IOrder> = mongoose.model<IOrder>('Order', OrderSchema);


