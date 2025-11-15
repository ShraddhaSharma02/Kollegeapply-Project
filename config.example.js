// Configuration Example File
// Copy this file to config.js and update with your values
// DO NOT commit config.js to version control

module.exports = {
    // Pipedream Webhook URL
    // Get this from: https://pipedream.com → New Workflow → HTTP Trigger
    pipedreamWebhookUrl: 'YOUR_PIPEDREAM_WEBHOOK_URL_HERE',
    
    // Server Configuration
    port: process.env.PORT || 3000,
    
    // API Configuration
    apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
    
    // CORS Configuration
    corsOrigins: process.env.CORS_ORIGINS || '*'
};

