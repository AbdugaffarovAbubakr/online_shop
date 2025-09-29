import mongoose, { Schema, Document, Model } from 'mongoose';
import bcrypt from 'bcrypt';

export interface IUser extends Document {
	name: string;
	email: string;
	password: string;
	role: 'admin' | 'customer';
	comparePassword(candidate: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
	{
		name: { type: String, required: true },
		email: { type: String, required: true, unique: true, lowercase: true },
		password: { type: String, required: true },
		role: { type: String, enum: ['admin', 'customer'], default: 'customer' },
	},
	{ timestamps: true }
);

UserSchema.pre('save', async function (next) {
	const user = this as IUser;
	if (!user.isModified('password')) return next();
	const saltRounds = 10;
	user.password = await bcrypt.hash(user.password, saltRounds);
	next();
});

UserSchema.methods.comparePassword = function (candidate: string) {
	return bcrypt.compare(candidate, this.password);
};

export const User: Model<IUser> = mongoose.model<IUser>('User', UserSchema);


