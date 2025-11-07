# Deploy Backend ke Vercel

## Langkah-langkah Deploy:

### 1. Install Vercel CLI (jika belum)
```powershell
npm install -g vercel
```

### 2. Login ke Vercel
```powershell
vercel login
```

### 3. Deploy dari folder backend_rahasisa
```powershell
# Pastikan Anda di folder backend_rahasisa
cd backend_rahasisa

# Deploy ke Vercel (production)
vercel --prod
```

### 4. Ikuti Prompt Vercel
- **Set up and deploy**: Pilih `Y`
- **Which scope**: Pilih account Anda
- **Link to existing project**: Pilih `N` (jika project baru)
- **What's your project's name**: `backend-rahasisa` atau nama lain
- **In which directory is your code located**: `./` (enter)
- **Want to override the settings**: `N` (enter)

### 5. Setelah Deploy Selesai
Vercel akan memberikan URL seperti:
```
https://backend-rahasisa.vercel.app
```

### 6. Test API Anda
```powershell
# Test health endpoint
curl https://backend-rahasisa.vercel.app/health

# Test QRIS endpoint
curl -X POST https://backend-rahasisa.vercel.app/api/qris/pay `
  -H "Content-Type: application/json" `
  -H "x-api-key: TEST_API_KEY_123" `
  -d '{"merchantId":"M-001","amount":25000,"currency":"IDR","orderRef":"ORD-1001"}'
```

### 7. Update Frontend
Setelah deploy, ganti `BASE` di `index.html` dengan URL Vercel Anda:
```javascript
const BASE = 'https://backend-rahasisa.vercel.app';
```

## Deploy Ulang (Update)
Jika ada perubahan code:
```powershell
vercel --prod
```

## Melihat Logs
```powershell
vercel logs
```

## Troubleshooting

### CORS Error
Jika ada CORS error dari frontend, pastikan CORS sudah di-enable (sudah ada di code).

### API Key Error
Pastikan header `x-api-key: TEST_API_KEY_123` selalu dikirim.

### Environment Variables
Jika perlu set environment variable di Vercel:
```powershell
vercel env add API_KEY
```
Atau melalui Vercel Dashboard → Project Settings → Environment Variables
