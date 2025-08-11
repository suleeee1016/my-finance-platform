# FinobaAI - AI Destekli Finansal Platform

FinobaAI, yapay zeka teknolojileri ile desteklenen kapsamlı bir finansal yönetim platformudur. Kullanıcıların finansal durumlarını analiz etmelerine, yatırım kararları almalarına ve borç yönetimi yapmalarına yardımcı olur.

## 🚀 Özellikler

### 💰 Finansal Sağlık Analizi
- Gelir/gider takibi ve kategorilendirme
- Bütçe planlama ve hedef belirleme
- Finansal performans metrikleri
- Otomatik tasarruf önerileri

### 📈 Yatırım ve Piyasa Analizi
- Gerçek zamanlı piyasa verileri
- AI destekli hisse senedi analizi
- Portföy optimizasyonu önerileri
- Risk değerlendirmesi ve çeşitlendirme

### 💳 Kredi ve Borç Yönetimi
- Borç takibi ve ödeme planlaması
- Kredi karşılaştırma ve önerileri
- Faiz hesaplamaları
- Borç konsolidasyonu stratejileri

### 🤖 AI Finansal Danışman
- Kişiselleştirilmiş finansal öneriler
- Doğal dil işleme ile sohbet
- Akıllı uyarılar ve bildirimler
- Trend analizi ve tahminler

## 🛠️ Teknoloji Stack

### Frontend
- **Next.js 15.4.6** - React framework
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **React Hooks** - State management

### Backend
- **NestJS** - Node.js framework
- **TypeScript** - Server-side language
- **PostgreSQL** - Ana veritabanı
- **Redis** - Cache ve session storage

### AI Engine
- **Python FastAPI** - AI servisleri
- **scikit-learn** - Machine learning
- **pandas & numpy** - Veri analizi
- **yfinance** - Piyasa verisi

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-service orchestration

## 📦 Kurulum

### Gereksinimler
- Node.js 20+
- Python 3.10+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+

### Hızlı Başlangıç

1. **Projeyi klonlayın:**
```bash
git clone <repository-url>
cd my-finance-platform
```

2. **Environment değişkenlerini ayarlayın:**
```bash
# Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_AI_ENGINE_URL=http://localhost:8000

# Backend (.env)
DATABASE_URL=postgresql://finobaai_user:finobaai_password@localhost:5432/finobaai_db
REDIS_URL=redis://localhost:6379
AI_ENGINE_URL=http://localhost:8000
JWT_SECRET=your-jwt-secret-key
```

3. **Docker ile başlatın:**
```bash
docker-compose up -d
```

4. **Veritabanını initialize edin:**
```bash
# PostgreSQL container'ına bağlanın
docker exec -it finobaai-postgres psql -U finobaai_user -d finobaai_db

# SQL scriptlerini çalıştırın
\i /docker-entrypoint-initdb.d/init.sql
\i /docker-entrypoint-initdb.d/sample-data.sql
```

### Manuel Kurulum

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

#### Backend
```bash
cd backend
npm install
npm run start:dev
```

#### AI Engine
```bash
cd ai-engine
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## 🎯 Kullanım

### Ana Sayfa
- Platform dashboard'u `http://localhost:3000` adresinde erişilebilir
- Demo kullanıcı: `demo@finobaai.com`

### API Endpoints

#### Backend (NestJS) - Port 3001
- `GET /api/financial-health/summary` - Finansal özet
- `GET /api/ai-analysis/stocks/:symbol` - Hisse analizi
- `POST /api/credit-debt/calculate-loan` - Kredi hesaplama

#### AI Engine (FastAPI) - Port 8000
- `POST /predict/stock-price` - Hisse fiyat tahmini
- `POST /analyze/sentiment` - Duygu analizi
- `POST /optimize/portfolio` - Portföy optimizasyonu

## 🏗️ Proje Yapısı

```
my-finance-platform/
├── frontend/                 # Next.js uygulaması
│   ├── src/
│   │   ├── app/             # App router
│   │   │   ├── page.tsx     # Ana sayfa
│   │   │   └── layout.tsx   # Layout
│   │   └── components/      # React bileşenleri
│   ├── package.json
│   └── Dockerfile
├── backend/                  # NestJS API
│   ├── src/
│   │   ├── modules/         # Feature modülleri
│   │   │   ├── ai-core/     # AI servisleri
│   │   │   ├── financial-health/
│   │   │   └── credit-debt/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   └── Dockerfile
├── ai-engine/               # Python AI servisleri
│   ├── main.py             # FastAPI ana dosya
│   ├── requirements.txt
│   └── Dockerfile
├── database/               # Veritabanı scriptleri
│   ├── init.sql           # Tablo yapıları
│   └── sample-data.sql    # Örnek veriler
└── docker-compose.yml     # Multi-service orchestration
```

## 🧪 Test Etme

### Frontend Test
```bash
cd frontend
npm run test
```

### Backend Test
```bash
cd backend
npm run test
```

### AI Engine Test
```bash
cd ai-engine
pytest
```

## 🔒 Güvenlik

- JWT tabanlı authentication
- Password hashing (bcrypt)
- CORS koruması
- Rate limiting
- Input validation
- SQL injection koruması

## 📊 Performans

- Redis caching
- Database indexing
- Code splitting (Next.js)
- Image optimization
- API response optimization

## 🔄 CI/CD Pipeline

Proje GitHub Actions ile otomatik deployment destekler:
- Automated testing
- Docker image building
- Production deployment
- Database migrations

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📝 Lisans

Bu proje MIT lisansı altındadır. Detaylar için `LICENSE` dosyasına bakın.

## 🆘 Destek

Sorunlar için:
- GitHub Issues açabilirsiniz
- Documentation'ı kontrol edin
- Email: support@finobaai.com

## 🔮 Gelecek Özellikler

- [ ] Mobil uygulama (React Native)
- [ ] Blockchain entegrasyonu
- [ ] Sosyal trading özellikleri
- [ ] Advanced ML modelleri
- [ ] Multi-currency desteği
- [ ] Tax optimization
- [ ] Insurance integration

## 📈 Versiyonlar

- **v1.0.0** - İlk stable release
- **v0.9.0** - Beta sürüm
- **v0.8.0** - Alpha sürüm

---

**FinobaAI** - Finansal geleceğinizi yapay zeka ile şekillendirin! 🚀💰🤖
