// server.js
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

// Simple API Key (Public-style but still controlled)
const VALID_API_KEY = "TEST_API_KEY_123";

function requireApiKey(req, res, next) {
  const key = req.header('x-api-key') || req.query.api_key;
  if (!key || key !== VALID_API_KEY) {
    return res.status(401).json({ error: 'missing_or_invalid_api_key' });
  }
  next();
}

/**
 * 1. QRIS Payment - Create QR
 * POST /api/qris/pay
 */
app.post('/api/qris/pay', requireApiKey, (req, res) => {
  const { merchantId, amount, currency = 'IDR', orderRef } = req.body || {};

  const txId = uuidv4();

  const response = {
    transactionId: txId,
    orderRef: orderRef || null,
    merchantId: merchantId || 'unknown',
    amount,
    currency,
    status: 'PENDING',
    message: 'QR created. Awaiting customer scan/confirmation.',
    createdAt: new Date().toISOString()
  };

  return res.status(201).json(response);
});

/**
 * 2. Checkout Payment
 * POST /api/checkout
 */
app.post('/api/checkout', requireApiKey, (req, res) => {
  const { userId, amount, paymentMethod = 'OVO' } = req.body || {};

  const txId = uuidv4();

  const response = {
    transactionId: txId,
    userId: userId || null,
    amount,
    paymentMethod,
    status: 'SUCCESS',
    approvalCode: 'APP-' + Math.floor(Math.random() * 900000 + 100000),
    createdAt: new Date().toISOString()
  };

  return res.json(response);
});

/**
 * 3. VA Callback (Top Up VA)
 * POST /api/va/callback
 */
app.post('/api/va/callback', requireApiKey, (req, res) => {
  const { vaNumber, bank, amount, referenceId } = req.body || {};

  const response = {
    event: 'VA_PAID',
    vaNumber,
    bank,
    amount,
    referenceId: referenceId || uuidv4(),
    processedAt: new Date().toISOString(),
    result: 'WALLET_TOPUP_OK'
  };

  return res.json(response);
});

/**
 * 4. Payout (Transfer ke Bank)
 * POST /api/payout
 */
app.post('/api/payout', requireApiKey, (req, res) => {
  const { recipientAccount, bankCode, amount, currency = 'IDR', note } = req.body || {};

  const payoutId = uuidv4();

  const response = {
    payoutId,
    recipientAccount,
    bankCode,
    amount,
    currency,
    status: 'PROCESSING',
    initiatedAt: new Date().toISOString(),
    message: 'Payout accepted and queued for bank settlement'
  };

  return res.status(202).json(response);
});

/**
 * 5. Loyalty - Earn Points
 * POST /api/loyalty/earn
 */
app.post('/api/loyalty/earn', requireApiKey, (req, res) => {
  const { userId, merchantId, points } = req.body || {};

  const eventId = uuidv4();

  const response = {
    eventId,
    type: 'EARN',
    userId,
    merchantId,
    points,
    balanceAfter: 1000 + (points || 0), // dummy balance
    message: 'Points credited',
    ts: new Date().toISOString()
  };

  return res.json(response);
});

/**
 * 6. Loyalty - Burn Points
 * POST /api/loyalty/burn
 */
app.post('/api/loyalty/burn', requireApiKey, (req, res) => {
  const { userId, merchantId, points } = req.body || {};

  const eventId = uuidv4();

  const response = {
    eventId,
    type: 'BURN',
    userId,
    merchantId,
    points,
    balanceAfter: 1000 - (points || 0), // dummy balance
    message: 'Points redeemed',
    ts: new Date().toISOString()
  };

  return res.json(response);
});

/**
 * 7. Health Check
 * GET /health
 */
app.get('/health', (req, res) => {
  return res.json({
    status: 'ok',
    ts: new Date().toISOString()
  });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Dummy OVO Public API server running on http://localhost:${PORT}`);
  console.log(`Use API key: ${VALID_API_KEY} (header 'x-api-key' or ?api_key=)`);
});

module.exports = app;
