import { Injectable } from '@nestjs/common';

export interface MarketData {
  symbol: string;
  price: number;
  volume: number;
  change: number;
  timestamp: Date;
}

export interface AIAnalysisResult {
  symbol: string;
  technicalScore: number;
  fundamentalScore: number;
  aiPrediction: 'GÜÇLÜ AL' | 'AL' | 'TUT' | 'SAT' | 'GÜÇLÜ SAT';
  targetPrice: number;
  confidence: number;
  timeframe: string;
  reasons: string[];
}

export interface PortfolioOptimization {
  currentAllocation: { [symbol: string]: number };
  recommendedAllocation: { [symbol: string]: number };
  riskScore: number;
  expectedReturn: number;
  optimization: string[];
}

@Injectable()
export class AIAnalysisService {
  /**
   * Hisse senedi teknik analizi yapar
   */
  async analyzeStock(symbol: string, marketData: MarketData[]): Promise<AIAnalysisResult> {
    // Simüle edilmiş AI analiz
    const technicalScore = this.calculateTechnicalScore(marketData);
    const fundamentalScore = this.calculateFundamentalScore(symbol);
    const aiPrediction = this.generatePrediction(technicalScore, fundamentalScore);
    const targetPrice = this.calculateTargetPrice(marketData, technicalScore);
    
    return {
      symbol,
      technicalScore,
      fundamentalScore,
      aiPrediction,
      targetPrice,
      confidence: Math.min(95, (technicalScore + fundamentalScore) / 2),
      timeframe: '3M',
      reasons: this.generateReasons(technicalScore, fundamentalScore, aiPrediction)
    };
  }

  /**
   * Portföy optimizasyonu önerileri
   */
  async optimizePortfolio(
    currentPortfolio: { [symbol: string]: number },
    riskTolerance: number
  ): Promise<PortfolioOptimization> {
    const totalValue = Object.values(currentPortfolio).reduce((sum, value) => sum + value, 0);
    const currentAllocation = {};
    
    // Mevcut dağılımı hesapla
    Object.entries(currentPortfolio).forEach(([symbol, value]) => {
      currentAllocation[symbol] = (value / totalValue) * 100;
    });

    // AI tabanlı yeniden dağılım önerisi
    const recommendedAllocation = this.generateOptimalAllocation(
      currentAllocation, 
      riskTolerance
    );

    return {
      currentAllocation,
      recommendedAllocation,
      riskScore: this.calculatePortfolioRisk(currentAllocation),
      expectedReturn: this.calculateExpectedReturn(recommendedAllocation),
      optimization: this.generateOptimizationReasons(currentAllocation, recommendedAllocation)
    };
  }

  /**
   * Piyasa duyarlılığı analizi
   */
  async analyzeSentiment(sources: string[]): Promise<{
    overall: number;
    news: number;
    social: number;
    technical: number;
    summary: string;
  }> {
    // Simüle edilmiş duyarlılık analizi
    return {
      overall: 0.72, // %72 pozitif
      news: 0.68,
      social: 0.58,
      technical: 0.89,
      summary: 'Genel piyasa duyarlılığı pozitif. Teknik indikatörler güçlü alım sinyali veriyor.'
    };
  }

  /**
   * Risk analizi
   */
  async analyzeRisk(portfolio: any): Promise<{
    overallRisk: number;
    diversification: number;
    volatility: number;
    recommendations: string[];
  }> {
    return {
      overallRisk: 7.2,
      diversification: 85,
      volatility: 12.5,
      recommendations: [
        'Teknoloji sektörüne %15 daha fazla yatırım yapın',
        'Kripto pozisyonunuzu %10\'a düşürün',
        'Sağlık sektöründe pozisyon alın'
      ]
    };
  }

  private calculateTechnicalScore(marketData: MarketData[]): number {
    // RSI, MACD, Moving Averages vb. hesaplaması
    const rsi = this.calculateRSI(marketData);
    const macd = this.calculateMACD(marketData);
    const sma = this.calculateSMA(marketData, 20);
    
    // Weighted score
    return Math.min(100, (rsi * 0.3) + (macd * 0.4) + (sma * 0.3));
  }

  private calculateFundamentalScore(symbol: string): number {
    // P/E, debt ratio, revenue growth vb. simüle edilmiş hesaplama
    const fundamentalFactors = {
      'THYAO': 92,
      'GARAN': 88,
      'BIMAS': 85,
      'AKBNK': 82,
      'KCHOL': 89
    };
    
    return fundamentalFactors[symbol] || 75;
  }

  private generatePrediction(techScore: number, fundScore: number): AIAnalysisResult['aiPrediction'] {
    const averageScore = (techScore + fundScore) / 2;
    
    if (averageScore >= 90) return 'GÜÇLÜ AL';
    if (averageScore >= 80) return 'AL';
    if (averageScore >= 60) return 'TUT';
    if (averageScore >= 40) return 'SAT';
    return 'GÜÇLÜ SAT';
  }

  private calculateTargetPrice(marketData: MarketData[], techScore: number): number {
    const currentPrice = marketData[marketData.length - 1]?.price || 100;
    const multiplier = 1 + (techScore - 50) / 100; // 50+ skor için yukarı revizyon
    return Math.round(currentPrice * multiplier * 100) / 100;
  }

  private generateReasons(techScore: number, fundScore: number, prediction: string): string[] {
    const reasons: string[] = [];
    
    if (techScore > 80) {
      reasons.push('Güçlü teknik indikatörler');
    }
    
    if (fundScore > 85) {
      reasons.push('Sağlam finansal yapı');
    }
    
    if (prediction.includes('AL')) {
      reasons.push('AI modeli yükseliş öngörüyor');
      reasons.push('Hacim artışı destekliyor');
    }
    
    return reasons;
  }

  private generateOptimalAllocation(
    current: { [symbol: string]: number }, 
    riskTolerance: number
  ): { [symbol: string]: number } {
    // Basitleştirilmiş optimal dağılım algoritması
    const optimal = { ...current };
    
    // Risk toleransına göre ayarlama
    if (riskTolerance < 5) {
      // Düşük risk: Bankacılık ağırlığını artır
      if (optimal['GARAN']) optimal['GARAN'] += 5;
      if (optimal['AKBNK']) optimal['AKBNK'] += 3;
    } else if (riskTolerance > 7) {
      // Yüksek risk: Teknoloji ve havacılık artır
      if (optimal['THYAO']) optimal['THYAO'] += 8;
    }
    
    return optimal;
  }

  private calculatePortfolioRisk(allocation: { [symbol: string]: number }): number {
    // Simplified risk calculation
    let risk = 0;
    const riskWeights = {
      'THYAO': 8.5,
      'GARAN': 5.2,
      'BIMAS': 4.8,
      'AKBNK': 5.5,
      'BTC': 15.0
    };
    
    Object.entries(allocation).forEach(([symbol, weight]) => {
      risk += (riskWeights[symbol] || 7) * (weight / 100);
    });
    
    return Math.round(risk * 10) / 10;
  }

  private calculateExpectedReturn(allocation: { [symbol: string]: number }): number {
    // Simplified expected return calculation
    const expectedReturns = {
      'THYAO': 18.5,
      'GARAN': 12.3,
      'BIMAS': 15.7,
      'AKBNK': 11.8,
      'BTC': 25.4
    };
    
    let totalReturn = 0;
    Object.entries(allocation).forEach(([symbol, weight]) => {
      totalReturn += (expectedReturns[symbol] || 10) * (weight / 100);
    });
    
    return Math.round(totalReturn * 10) / 10;
  }

  private generateOptimizationReasons(
    current: { [symbol: string]: number },
    recommended: { [symbol: string]: number }
  ): string[] {
    const reasons: string[] = [];
    
    // Basit karşılaştırma
    Object.entries(recommended).forEach(([symbol, newWeight]) => {
      const currentWeight = current[symbol] || 0;
      const diff = newWeight - currentWeight;
      
      if (Math.abs(diff) > 2) {
        if (diff > 0) {
          reasons.push(`${symbol} pozisyonunu %${Math.round(diff)} artırın`);
        } else {
          reasons.push(`${symbol} pozisyonunu %${Math.round(Math.abs(diff))} azaltın`);
        }
      }
    });
    
    return reasons;
  }

  private calculateRSI(marketData: MarketData[]): number {
    // Simplified RSI calculation
    return 67.5;
  }

  private calculateMACD(marketData: MarketData[]): number {
    // Simplified MACD calculation
    return 75;
  }

  private calculateSMA(marketData: MarketData[], period: number): number {
    // Simplified SMA calculation
    return 80;
  }
}
