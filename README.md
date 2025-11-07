# Dummy OVO Public API

Backend API untuk testing OVO payment gateway

## Endpoints

- POST /api/qris/pay - QRIS Payment
- POST /api/checkout - Checkout
- POST /api/va/callback - Virtual Account Callback
- POST /api/payout - Payout/Disbursement
- POST /api/loyalty/earn - Loyalty Earn Points
- POST /api/loyalty/burn - Loyalty Burn Points
- GET /health - Health Check

## API Key

Gunakan header `x-api-key: TEST_API_KEY_123` untuk semua protected endpoints.

## Local Development

```bash
npm install
npm start
```

Server akan berjalan di http://localhost:3000
