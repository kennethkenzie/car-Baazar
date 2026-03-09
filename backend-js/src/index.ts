import 'dotenv/config';
import app from './server';
import { env } from './config/env';
import { checkDatabaseHealth } from './lib/dbHealth';

const port = env.port;
// Force validation of OPTIMIZE_API_KEY at startup.
void env.optimizeApiKey;

app.listen(port, async () => {
  console.log(`API listening on http://localhost:${port}`);
  const db = await checkDatabaseHealth();
  if (db.ok) {
    console.log(`[db] connected: ${db.details}`);
  } else {
    console.error(`[db] disconnected: ${db.details}`);
  }
});
