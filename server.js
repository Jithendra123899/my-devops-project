const express = require('express');
const app = express();
const PORT = process.env.PORT || 80;

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.BUILD_VERSION || 'local'
  });
});

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>My DevOps Project</title>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial; text-align: center; padding: 50px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
        <h1>🚀 My First CI/CD Pipeline!</h1>
        <p>Deployed automatically using Jenkins and AWS ECS</p>
        <p><strong>Build Version:</strong> ${process.env.BUILD_VERSION || 'local'}</p>
        <p><strong>Environment:</strong> ${process.env.NODE_ENV || 'development'}</p>
        <div style="margin-top: 30px; padding: 20px; background: rgba(255,255,255,0.1); border-radius: 10px;">
          <h3>✅ Features:</h3>
          <ul style="list-style: none; padding: 0;">
            <li>🔐 Secure deployment</li>
            <li>🔄 Automated CI/CD</li>
            <li>📊 Health monitoring</li>
            <li>🚀 Zero downtime updates</li>
          </ul>
        </div>
      </body>
    </html>
  `);
});

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

process.on('SIGTERM', () => {
  console.log('Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed');
  });
});

module.exports = app;
