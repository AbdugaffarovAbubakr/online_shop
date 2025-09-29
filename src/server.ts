import app from './app';
import { connectToDatabase } from './config/db';
import { env } from './config/env';

async function start(): Promise<void> {
	await connectToDatabase();
	app.listen(env.PORT, () => {
		// eslint-disable-next-line no-console
		console.log(`Server listening on port ${env.PORT}`);
	});
}

start().catch((err) => {
	// eslint-disable-next-line no-console
	console.error('Failed to start server:', err);
	process.exit(1);
});


