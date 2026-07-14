const app = require('./app');
const { config, connectDatabase } = require('./config');

(async () => {
  try {
    await connectDatabase();
    app.listen(config.port, () => {
      console.log(`[api] http://localhost:${config.port}/api/health`);
    });
  } catch (error) {
    console.error('[startup] failed:', error.message);
    process.exit(1);
  }
})();
