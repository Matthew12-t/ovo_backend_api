# Deploy Backend ke Render.com

## Langkah-langkah Deploy:

### 1. Push Code ke GitHub (jika belum)

```powershell
# Inisialisasi git (jika belum)
git init
git add .
git commit -m "Initial commit - OVO API Backend"

# Buat repository di GitHub, lalu:
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy di Render.com

1. **Buka**: https://render.com
2. **Sign up/Login** (bisa pakai GitHub)
3. **Klik "New +"** → **"Web Service"**
4. **Connect GitHub repository** Anda
5. **Pilih repository** yang baru di-push

### 3. Configure Web Service

**Settings yang perlu diisi:**

- **Name**: `backend-api-ovo` (atau nama lain)
- **Region**: Singapore (terdekat)
- **Branch**: `main`
- **Root Directory**: `backend_rahasisa` (PENTING!)
- **Runtime**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Instance Type**: `Free`

### 4. Environment Variables (Optional)

Klik **"Environment"** tab, tambahkan:
- Key: `PORT`
- Value: `3000` (atau biarkan kosong, Render auto-set)

### 5. Deploy

1. Klik **"Create Web Service"**
2. Tunggu 2-5 menit sampai deploy selesai
3. Render akan memberikan URL seperti: `https://backend-api-ovo.onrender.com`

### 6. Test API

Setelah deploy selesai (status "Live"):

```powershell
# Test health
curl https://backend-api-ovo.onrender.com/health

# Test QRIS
curl -X POST https://backend-api-ovo.onrender.com/api/qris/pay `
  -H "Content-Type: application/json" `
  -H "x-api-key: TEST_API_KEY_123" `
  -d '{"merchantId":"M-001","amount":25000}'
```

### 7. Update Frontend

Ganti `BASE` URL di `index.html`:

```javascript
const BASE = 'https://backend-api-ovo.onrender.com';
```

## Alternatif: Deploy Tanpa GitHub

Jika tidak ingin pakai GitHub, gunakan **Render's Git**:

1. Di Render, pilih **"New +" → "Web Service"**
2. Pilih **"Deploy from Git repository"**
3. Gunakan **Manual Deploy** atau **Render Disk Upload**

## Troubleshooting

### Build Failed
- Pastikan `package.json` sudah benar
- Pastikan Root Directory = `backend_rahasisa`

### Service Crashed
- Cek logs di Render Dashboard
- Pastikan PORT environment variable sudah set
- Pastikan semua dependencies terinstall

### Timeout/Slow Response (Free Tier)
- Free tier Render akan "sleep" setelah 15 menit tidak ada traffic
- First request setelah sleep akan lambat (30-60 detik)
- Untuk always-on, upgrade ke paid tier ($7/month)

## Notes

- **Free Tier Limitations**:
  - 750 hours/month free
  - Sleeps after 15 minutes inactivity
  - Limited bandwidth
  
- **Advantages**:
  - Mudah setup
  - Auto-deploy dari GitHub
  - Built-in HTTPS
  - Logs dan monitoring gratis
