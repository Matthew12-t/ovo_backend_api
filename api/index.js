const { v4: uuidv4 } = require('uuid');

const VALID_API_KEY = "TEST_API_KEY_123";

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-api-key');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const method = req.method;
  const path = req.url.split('?')[0];
  const headers = req.headers;
  const body = req.body;

  if (path === '/health' || path === '/api/health' || path === '/') {
    return res.status(200).json({
      status: 'ok',
      ts: new Date().toISOString()
    });
  }

  const apiKey = headers['x-api-key'];
  if (!apiKey || apiKey !== VALID_API_KEY) {
    return res.status(401).json({ error: 'missing_or_invalid_api_key' });
  }

  if (method === 'POST' && path === '/api/qris/pay') {
    const { merchantId, amount, currency = 'IDR', orderRef } = body || {};
    return res.status(201).json({
      transactionId: uuidv4(),
      orderRef: orderRef || null,
      merchantId: merchantId || 'unknown',
      amount,
      currency,
      status: 'PENDING',
      message: 'QR created. Awaiting customer scan/confirmation.',
      createdAt: new Date().toISOString()
    });
  }

  if (method === 'POST' && path === '/api/checkout') {
    const { userId, amount, paymentMethod = 'OVO' } = body || {};
    return res.status(200).json({
      transactionId: uuidv4(),
      userId: userId || null,
      amount,
      paymentMethod,
      status: 'SUCCESS',
      approvalCode: 'APP-' + Math.floor(Math.random() * 900000 + 100000),
      createdAt: new Date().toISOString()
    });
  }

  if (method === 'POST' && path === '/api/va/callback') {
    const { vaNumber, bank, amount, referenceId } = body || {};
    return res.status(200).json({
      event: 'VA_PAID',
      vaNumber,
      bank,
      amount,
      referenceId: referenceId || uuidv4(),
      processedAt: new Date().toISOString(),
      result: 'WALLET_TOPUP_OK'
    });
  }

  if (method === 'POST' && path === '/api/payout') {
    const { recipientAccount, bankCode, amount, currency = 'IDR', note } = body || {};
    return res.status(202).json({
      payoutId: uuidv4(),
      recipientAccount,
      bankCode,
      amount,
      currency,
      status: 'PROCESSING',
      initiatedAt: new Date().toISOString(),
      message: 'Payout accepted and queued for bank settlement'
    });
  }

  if (method === 'POST' && path === '/api/loyalty/earn') {
    const { userId, merchantId, points } = body || {};
    return res.status(200).json({
      eventId: uuidv4(),
      type: 'EARN',
      userId,
      merchantId,
      points,
      balanceAfter: 1000 + (points || 0),
      message: 'Points credited',
      ts: new Date().toISOString()
    });
  }

  if (method === 'POST' && path === '/api/loyalty/burn') {
    const { userId, merchantId, points } = body || {};
    return res.status(200).json({
      eventId: uuidv4(),
      type: 'BURN',
      userId,
      merchantId,
      points,
      balanceAfter: 1000 - (points || 0),
      message: 'Points redeemed',
      ts: new Date().toISOString()
    });
  }

  return res.status(404).json({ error: 'Not Found' });
};
