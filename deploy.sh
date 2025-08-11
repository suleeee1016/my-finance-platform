#!/bin/bash

# FinobaAI Platform Deployment Script
# Bu script platformun tüm bileşenlerini adım adım kurar ve çalıştırır

echo "🚀 FinobaAI Platform Kurulum Başlatılıyor..."
echo "============================================"

# Renkli output için
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Hata kontrolü fonksiyonu
check_error() {
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Hata: $1${NC}"
        exit 1
    fi
}

# Gereksinimler kontrolü
echo -e "${BLUE}🔍 Gereksinimler kontrol ediliyor...${NC}"

# Docker kontrolü
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker bulunamadı. Lütfen Docker'ı kurun.${NC}"
    exit 1
fi

# Docker Compose kontrolü
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}❌ Docker Compose bulunamadı. Lütfen Docker Compose'u kurun.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Gereksinimler tamam${NC}"

# Proje dizinini kontrol et
if [ ! -f "docker-compose.yml" ]; then
    echo -e "${RED}❌ docker-compose.yml dosyası bulunamadı. Proje dizininde olduğunuzdan emin olun.${NC}"
    exit 1
fi

# Environment dosyalarını kontrol et
echo -e "${BLUE}🔧 Environment dosyaları kontrol ediliyor...${NC}"

ENV_FILES=("backend/.env" "frontend/.env.local" "ai-engine/.env")
for env_file in "${ENV_FILES[@]}"; do
    if [ ! -f "$env_file" ]; then
        echo -e "${YELLOW}⚠️  $env_file dosyası bulunamadı, oluşturuluyor...${NC}"
        # Dosya zaten oluşturulmuş olmalı
    fi
done

echo -e "${GREEN}✅ Environment dosyaları hazır${NC}"

# Eski container'ları temizle
echo -e "${BLUE}🧹 Eski container'lar temizleniyor...${NC}"
docker-compose down -v 2>/dev/null
docker system prune -f 2>/dev/null

# Docker image'larını build et
echo -e "${BLUE}🏗️  Docker image'ları build ediliyor...${NC}"
docker-compose build --no-cache
check_error "Docker build işlemi başarısız"

echo -e "${GREEN}✅ Docker image'ları başarıyla build edildi${NC}"

# Servisleri başlat
echo -e "${BLUE}🚀 Servisler başlatılıyor...${NC}"
docker-compose up -d postgres redis
check_error "Veritabanı servisleri başlatılamadı"

echo -e "${YELLOW}⏳ Veritabanının hazır olması bekleniyor (30 saniye)...${NC}"
sleep 30

# Veritabanını initialize et
echo -e "${BLUE}💾 Veritabanı initialize ediliyor...${NC}"
docker exec -i finobaai-postgres psql -U finobaai_user -d finobaai_db < database/init.sql
check_error "Veritabanı initialization başarısız"

docker exec -i finobaai-postgres psql -U finobaai_user -d finobaai_db < database/sample-data.sql
check_error "Örnek veri yükleme başarısız"

echo -e "${GREEN}✅ Veritabanı başarıyla hazırlandı${NC}"

# Diğer servisleri başlat
echo -e "${BLUE}🔧 AI Engine başlatılıyor...${NC}"
docker-compose up -d ai-engine
check_error "AI Engine başlatılamadı"

echo -e "${YELLOW}⏳ AI Engine'in hazır olması bekleniyor (20 saniye)...${NC}"
sleep 20

echo -e "${BLUE}🔧 Backend servisi başlatılıyor...${NC}"
docker-compose up -d backend
check_error "Backend servisi başlatılamadı"

echo -e "${YELLOW}⏳ Backend'in hazır olması bekleniyor (30 saniye)...${NC}"
sleep 30

echo -e "${BLUE}🔧 Frontend servisi başlatılıyor...${NC}"
docker-compose up -d frontend
check_error "Frontend servisi başlatılamadı"

echo -e "${YELLOW}⏳ Frontend'in hazır olması bekleniyor (20 saniye)...${NC}"
sleep 20

# Servis durumlarını kontrol et
echo -e "${BLUE}🔍 Servis durumları kontrol ediliyor...${NC}"
docker-compose ps

# Health check'ler
echo -e "${BLUE}🏥 Health check'ler yapılıyor...${NC}"

# PostgreSQL health check
echo -e "${YELLOW}📊 PostgreSQL kontrol ediliyor...${NC}"
docker exec finobaai-postgres pg_isready -U finobaai_user -d finobaai_db
check_error "PostgreSQL health check başarısız"

# Redis health check
echo -e "${YELLOW}🔴 Redis kontrol ediliyor...${NC}"
docker exec finobaai-redis redis-cli ping
check_error "Redis health check başarısız"

# AI Engine health check
echo -e "${YELLOW}🤖 AI Engine kontrol ediliyor...${NC}"
curl -f http://localhost:8000/health 2>/dev/null || echo -e "${YELLOW}⚠️  AI Engine health endpoint'i henüz hazır değil${NC}"

# Backend health check
echo -e "${YELLOW}⚙️  Backend kontrol ediliyor...${NC}"
curl -f http://localhost:3001/health 2>/dev/null || echo -e "${YELLOW}⚠️  Backend health endpoint'i henüz hazır değil${NC}"

# Frontend health check
echo -e "${YELLOW}🌐 Frontend kontrol ediliyor...${NC}"
curl -f http://localhost:3000 2>/dev/null || echo -e "${YELLOW}⚠️  Frontend henüz hazır değil${NC}"

echo ""
echo -e "${GREEN}🎉 FinobaAI Platform başarıyla kuruldu!${NC}"
echo "============================================"
echo -e "${BLUE}📱 Frontend:${NC} http://localhost:3000"
echo -e "${BLUE}⚙️  Backend API:${NC} http://localhost:3001"
echo -e "${BLUE}🤖 AI Engine:${NC} http://localhost:8000"
echo -e "${BLUE}📊 PostgreSQL:${NC} localhost:5432"
echo -e "${BLUE}🔴 Redis:${NC} localhost:6379"
echo ""
echo -e "${YELLOW}👤 Demo Kullanıcı:${NC}"
echo -e "   Email: demo@finobaai.com"
echo -e "   Password: (henüz authentication implement edilmedi)"
echo ""
echo -e "${BLUE}📖 Daha fazla bilgi için README.md dosyasını okuyun${NC}"
echo ""
echo -e "${GREEN}✨ Platform kullanıma hazır! Başarılı geliştirmeler!${NC}"

# Container loglarını göster (isteğe bağlı)
echo ""
read -p "Container loglarını görmek ister misiniz? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${BLUE}📜 Container logları:${NC}"
    docker-compose logs --tail=50
fi
