const cron = require('node-cron');

const API_URL = process.env.API_URL || 'http://localhost:3000';

console.log('[Cron Service] Starting Top Coach Form Notifications...');
console.log('[Cron Service] Target API:', API_URL);
console.log('[Cron Service] Current time:', new Date().toISOString());

// Run every hour at :00
cron.schedule('0 * * * *', async () => {
  const now = new Date();
  console.log(`[Cron] Running hourly form notifications job at ${now.toISOString()}`);

  try {
    const response = await fetch(`${API_URL}/api/forms/notifications/create`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (response.ok) {
      console.log('[Cron] ✅ Job completed successfully:', data);
    } else {
      console.error('[Cron] ❌ Job failed with status:', response.status, data);
    }
  } catch (error) {
    console.error('[Cron] ❌ Job error:', error.message);
  }
});

// Also run at 8 AM daily for morning notifications
cron.schedule('0 8 * * *', async () => {
  const now = new Date();
  console.log(`[Cron] Running morning notifications at ${now.toISOString()}`);

  try {
    const response = await fetch(`${API_URL}/api/forms/notifications/create`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    console.log('[Cron] ✅ Morning notifications sent:', data);
  } catch (error) {
    console.error('[Cron] ❌ Morning notifications error:', error.message);
  }
});

console.log('[Cron Service] ✅ Scheduled jobs registered:');
console.log('[Cron Service]   - Hourly check: 0 * * * * (every hour)');
console.log('[Cron Service]   - Morning push: 0 8 * * * (8 AM daily)');
console.log('[Cron Service] Waiting for triggers...');

// Health check to keep process alive
setInterval(() => {
  const uptime = process.uptime();
  const hours = Math.floor(uptime / 3600);
  const minutes = Math.floor((uptime % 3600) / 60);
  console.log(`[Cron Service] ❤️  Health check - Uptime: ${hours}h ${minutes}m`);
}, 5 * 60 * 1000); // Every 5 minutes

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('[Cron Service] SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('[Cron Service] SIGINT received, shutting down gracefully...');
  process.exit(0);
});
