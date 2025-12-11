# Top Coach Cron Service

Handles scheduled tasks for form notifications.

## Railway Deployment

1. Create new service in Railway
2. Set root directory: `cron-service`
3. Add environment variable: `API_URL=https://your-app.up.railway.app`
4. Deploy

## Local Testing

```bash
cd cron-service
npm install
API_URL=http://localhost:3000 npm start
```

## Schedule

- **Every hour (0 * * * *)**: Check and send pending notifications
- **8 AM daily (0 8 * * *)**: Morning notification push
