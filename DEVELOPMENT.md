# FinobaAI Development Guide

## 🎯 Geliştirme Süreci

### 1. Local Development Setup

#### Hızlı Başlangıç
```bash
# 1. Projeyi klonlayın
git clone <repository-url>
cd my-finance-platform

# 2. Deploy script ile kurulum
./deploy.sh

# 3. Development modunda çalıştırın
docker-compose up
```

#### Manuel Development Setup
```bash
# Frontend development
cd frontend
npm install
npm run dev

# Backend development (yeni terminal)
cd backend
npm install
npm run start:dev

# AI Engine development (yeni terminal)
cd ai-engine
pip install -r requirements.txt
uvicorn main:app --reload
```

### 2. Development Workflow

#### Branch Strategy
```bash
# Ana development branch
git checkout develop

# Yeni feature için branch oluşturun
git checkout -b feature/new-ai-feature

# Değişiklikleri commit edin
git add .
git commit -m "feat: add new AI recommendation engine"

# Branch'i push edin
git push origin feature/new-ai-feature
```

#### Code Style
- **Frontend**: ESLint + Prettier
- **Backend**: ESLint + Prettier (NestJS)
- **AI Engine**: Black + isort (Python)

```bash
# Frontend linting
cd frontend
npm run lint
npm run format

# Backend linting
cd backend
npm run lint
npm run format

# Python formatting
cd ai-engine
black .
isort .
```

### 3. Testing Strategy

#### Frontend Testing
```bash
cd frontend

# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

#### Backend Testing
```bash
cd backend

# Unit tests
npm run test

# Integration tests
npm run test:e2e

# Test coverage
npm run test:cov
```

#### AI Engine Testing
```bash
cd ai-engine

# Unit tests
pytest

# With coverage
pytest --cov=.

# Specific test file
pytest tests/test_stock_prediction.py
```

### 4. Database Management

#### Migrations
```bash
# Backend migrations (TypeORM)
cd backend

# Generate migration
npm run migration:generate -- -n AddNewTable

# Run migrations
npm run migration:run

# Revert migration
npm run migration:revert
```

#### Database Seeds
```bash
# PostgreSQL'e bağlanın
docker exec -it finobaai-postgres psql -U finobaai_user -d finobaai_db

# Seed data çalıştırın
\i /docker-entrypoint-initdb.d/sample-data.sql

# Custom seed
\i /path/to/custom-seed.sql
```

### 5. API Development

#### Backend API (NestJS)
```typescript
// Yeni endpoint ekleme
@Controller('api/new-feature')
export class NewFeatureController {
  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.newFeatureService.findById(id);
  }

  @Post()
  async create(@Body() dto: CreateNewFeatureDto) {
    return this.newFeatureService.create(dto);
  }
}
```

#### AI Engine API (FastAPI)
```python
# Yeni AI endpoint ekleme
@app.post("/ai/new-prediction")
async def new_prediction(request: PredictionRequest):
    try:
        result = await ai_service.predict(request.data)
        return {"prediction": result, "confidence": 0.85}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
```

### 6. Frontend Development

#### Component Structure
```typescript
// React component örneği
interface NewComponentProps {
  data: DataType;
  onUpdate: (data: DataType) => void;
}

export default function NewComponent({ data, onUpdate }: NewComponentProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    try {
      const result = await api.submitData(formData);
      onUpdate(result);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {/* Component content */}
    </div>
  );
}
```

#### State Management
```typescript
// Custom hook örneği
export function useFinancialData(userId: string) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFinancialData(userId)
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [userId]);

  return { data, loading, error, refetch: () => fetchFinancialData(userId) };
}
```

### 7. AI/ML Development

#### Model Training
```python
# Model training örneği
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split

def train_stock_prediction_model(data: pd.DataFrame):
    features = ['open', 'high', 'low', 'volume', 'ma_20', 'rsi']
    X = data[features]
    y = data['next_day_close']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
    
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    score = model.score(X_test, y_test)
    return model, score
```

#### Data Pipeline
```python
# Veri pipeline örneği
class DataPipeline:
    def __init__(self):
        self.preprocessors = []
        self.model = None
    
    def add_preprocessor(self, preprocessor):
        self.preprocessors.append(preprocessor)
    
    def preprocess(self, data):
        for preprocessor in self.preprocessors:
            data = preprocessor.transform(data)
        return data
    
    def predict(self, raw_data):
        processed_data = self.preprocess(raw_data)
        return self.model.predict(processed_data)
```

### 8. Performance Optimization

#### Frontend Optimization
```typescript
// Code splitting
const LazyComponent = lazy(() => import('./HeavyComponent'));

// Memoization
const ExpensiveComponent = memo(({ data }: { data: ComplexData }) => {
  const processedData = useMemo(() => processData(data), [data]);
  
  return <div>{/* Render processed data */}</div>;
});

// Virtual scrolling for large lists
import { FixedSizeList as List } from 'react-window';
```

#### Backend Optimization
```typescript
// Caching
@Injectable()
export class CacheService {
  @Cacheable({ cacheKey: 'stock-data', ttl: 300 })
  async getStockData(symbol: string) {
    return this.externalApi.fetchStockData(symbol);
  }
}

// Database optimization
@Entity()
export class Transaction {
  @Index()
  @Column()
  userId: string;

  @Index()
  @Column()
  date: Date;
}
```

### 9. Debugging ve Monitoring

#### Logging
```typescript
// Backend logging
this.logger.debug('Processing stock analysis', { symbol, timeframe });
this.logger.error('API call failed', { error: error.message, stack: error.stack });

// Frontend logging
console.log('User action:', { action: 'portfolio_update', userId, timestamp: new Date() });
```

#### Monitoring
```bash
# Container logs
docker-compose logs -f backend
docker-compose logs -f ai-engine

# Performance monitoring
docker stats

# Database monitoring
docker exec -it finobaai-postgres psql -U finobaai_user -d finobaai_db -c "SELECT * FROM pg_stat_activity;"
```

### 10. Deployment

#### Staging Environment
```bash
# Staging build
docker-compose -f docker-compose.staging.yml up -d

# Environment variables
export NODE_ENV=staging
export DATABASE_URL=staging_database_url
```

#### Production Deployment
```bash
# Production build
docker-compose -f docker-compose.prod.yml up -d

# Health checks
curl -f https://api.finobaai.com/health
curl -f https://ai.finobaai.com/health
```

### 11. Troubleshooting

#### Common Issues
```bash
# Port conflicts
lsof -i :3000
kill -9 <PID>

# Docker issues
docker system prune -a
docker-compose down -v
docker-compose up --build

# Database connection issues
docker exec -it finobaai-postgres psql -U finobaai_user -d finobaai_db

# Redis connection issues
docker exec -it finobaai-redis redis-cli ping
```

#### Debug Mode
```bash
# Backend debug
docker-compose run --rm backend npm run start:debug

# AI Engine debug
docker-compose run --rm ai-engine python -m debugpy --listen 0.0.0.0:5678 main.py
```

### 12. Contributing Guidelines

#### Code Review Checklist
- [ ] Tests yazıldı ve çalışıyor
- [ ] Code style guidelines takip edildi
- [ ] Documentation güncellendi
- [ ] Performance impact değerlendirildi
- [ ] Security implications kontrol edildi
- [ ] Backward compatibility kontrol edildi

#### Pull Request Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots for UI changes
```

Bu guide, FinobaAI platformunun geliştirilmesi için kapsamlı bir rehber sunmaktadır. Her adım detayıyla açıklanmış ve pratik örneklerle desteklenmiştir.
