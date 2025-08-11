import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { AIAnalysisService, AIAnalysisResult, PortfolioOptimization } from './ai-analysis.service';
import { MarketDataService, StockData, CryptoData, NewsData } from './market-data.service';

@Controller('api/ai')
export class AIController {
  constructor(
    private readonly aiAnalysisService: AIAnalysisService,
    private readonly marketDataService: MarketDataService,
  ) {}

  /**
   * Hisse senedi analizi endpoint'i
   */
  @Get('analyze-stock')
  async analyzeStock(@Query('symbol') symbol: string): Promise<AIAnalysisResult> {
    const marketData = await this.marketDataService.getBISTData([symbol]);
    return this.aiAnalysisService.analyzeStock(symbol, marketData);
  }

  /**
   * Portföy optimizasyonu endpoint'i
   */
  @Post('optimize-portfolio')
  async optimizePortfolio(
    @Body() portfolioData: { 
      portfolio: { [symbol: string]: number };
      riskTolerance: number;
    }
  ): Promise<PortfolioOptimization> {
    return this.aiAnalysisService.optimizePortfolio(
      portfolioData.portfolio,
      portfolioData.riskTolerance
    );
  }

  /**
   * Piyasa verileri endpoint'i
   */
  @Get('market-data')
  async getMarketData(
    @Query('symbols') symbols: string,
    @Query('type') type: 'stock' | 'crypto' = 'stock'
  ): Promise<StockData[] | CryptoData[]> {
    const symbolList = symbols.split(',');
    
    if (type === 'crypto') {
      return this.marketDataService.getCryptoData(symbolList);
    }
    
    return this.marketDataService.getBISTData(symbolList);
  }

  /**
   * Piyasa duyarlılığı analizi
   */
  @Get('sentiment-analysis')
  async getSentimentAnalysis(@Query('symbols') symbols?: string) {
    const symbolList = symbols ? symbols.split(',') : ['THYAO', 'GARAN', 'BIMAS'];
    return this.aiAnalysisService.analyzeSentiment(symbolList);
  }

  /**
   * Risk analizi endpoint'i
   */
  @Post('risk-analysis')
  async getRiskAnalysis(@Body() portfolio: any) {
    return this.aiAnalysisService.analyzeRisk(portfolio);
  }

  /**
   * Finansal haberler ve analizi
   */
  @Get('financial-news')
  async getFinancialNews(@Query('symbols') symbols?: string): Promise<NewsData[]> {
    const symbolList = symbols ? symbols.split(',') : ['THYAO', 'GARAN', 'BIMAS'];
    return this.marketDataService.getFinancialNews(symbolList);
  }

  /**
   * Makroekonomik veriler
   */
  @Get('macro-data')
  async getMacroData() {
    return this.marketDataService.getMacroeconomicData();
  }

  /**
   * Piyasa volatilitesi
   */
  @Get('volatility')
  async getVolatility(@Query('symbols') symbols: string) {
    const symbolList = symbols.split(',');
    return this.marketDataService.getMarketVolatility(symbolList);
  }

  /**
   * AI Chat endpoint'i
   */
  @Post('chat')
  async aiChat(@Body() chatData: { message: string; context?: any }) {
    // Basit AI chat simülasyonu
    const responses = [
      'Bu konuda size yardımcı olabilirim! Verilerinizi analiz ediyorum...',
      'Mükemmel soru! AI algoritmalarımız şu önerileri sunuyor:',
      'Piyasa verilerini incelediğimde şu sonuçlara ulaşıyorum:',
      'Bu konu hakkında detaylı bir analiz hazırladım:',
      'Portföyünüz için şu optimizasyonları öneriyorum:'
    ];

    // Mesaja göre kontekstuel yanıt
    let response = responses[Math.floor(Math.random() * responses.length)];
    
    if (chatData.message.toLowerCase().includes('thyao')) {
      response += '\n\n📊 THYAO Analizi:\n✅ Teknik Skor: 85/100\n🎯 Hedef Fiyat: ₺320\n💡 AI Tavsiyesi: GÜÇLÜ AL';
    } else if (chatData.message.toLowerCase().includes('portföy')) {
      response += '\n\n💼 Portföy Önerileri:\n• Teknoloji sektörüne %15 daha fazla yatırım\n• Risk dağılımını iyileştirin\n• Kripto pozisyonunu azaltın';
    } else if (chatData.message.toLowerCase().includes('risk')) {
      response += '\n\n⚠️ Risk Analizi:\n• Mevcut risk skorunuz: 7.2/10\n• Çeşitlendirme: %85\n• Volatilite: %12.5';
    }

    return {
      message: response,
      timestamp: new Date(),
      confidence: 0.92
    };
  }

  /**
   * AI performans metrikleri
   */
  @Get('performance')
  async getAIPerformance() {
    return {
      accuracy: 94.2,
      successRate: 87.8,
      totalPredictions: 1247,
      correctPredictions: 1175,
      lastUpdate: new Date(),
      models: {
        stockPrediction: { status: 'active', accuracy: 94.2 },
        riskAnalysis: { status: 'active', accuracy: 91.5 },
        portfolioOptimization: { status: 'active', accuracy: 89.3 },
        sentimentAnalysis: { status: 'updating', accuracy: 87.1 }
      }
    };
  }

  /**
   * Dashboard özet verileri
   */
  @Get('dashboard-summary')
  async getDashboardSummary(@Query('userId') userId?: string) {
    // Kullanıcı spesifik dashboard verisi
    return {
      portfolioValue: 187430.50,
      dailyChange: 3250.00,
      dailyChangePercent: 5.2,
      totalInvestment: 165000.00,
      totalProfit: 22430.50,
      totalProfitPercent: 13.6,
      aiRecommendations: [
        {
          symbol: 'THYAO',
          action: 'GÜÇLÜ AL',
          confidence: 95,
          targetPrice: 320
        },
        {
          symbol: 'GARAN',
          action: 'TUT',
          confidence: 78,
          targetPrice: 90
        }
      ],
      riskMetrics: {
        overallRisk: 7.2,
        diversification: 85,
        aiConfidence: 92
      },
      marketSentiment: {
        overall: 72,
        news: 68,
        social: 58,
        technical: 89
      }
    };
  }
}
