import dotenv from 'dotenv';

dotenv.config();

export const env = {
	MONGO_URI: process.env.MONGO_URI || '',
	JWT_SECRET: process.env.JWT_SECRET || 'dev_secret',
	PORT: Number(process.env.PORT || 5000),
};

if (!env.MONGO_URI) {
	// eslint-disable-next-line no-console
	console.warn('Warning: MONGO_URI is not set. Set it in your .env file.');
}


