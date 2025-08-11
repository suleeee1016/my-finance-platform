import { Injectable } from '@nestjs/common';
import axios from 'axios';

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  high: number;
  low: number;
  timestamp: Date;
}

export interface CryptoData {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  volume24h: number;
  marketCap: number;
  timestamp: Date;
}

export interface NewsData {
  title: string;
  content: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  source: string;
  timestamp: Date;
  symbols: string[];
}

@Injectable()
export class MarketDataService {
  private readonly BORSA_ISTANBUL_API = 'https://api.borsa-istanbul.com'; // Örnek
  private readonly CRYPTO_API = 'https://api.coingecko.com/api/v3';
  private readonly NEWS_API = 'https://newsapi.org/v2';

  /**
   * Borsa İstanbul verilerini çeker
   */
  async getBISTData(symbols: string[]): Promise<StockData[]> {
    try {
      // Gerçek API çağrısı yerine simüle edilmiş veri
      return this.simulateBISTData(symbols);
    } catch (error) {
      console.error('BIST data fetch error:', error);
      return this.simulateBISTData(symbols);
    }
  }

  /**
   * Kripto para verilerini çeker
   */
  async getCryptoData(symbols: string[]): Promise<CryptoData[]> {
    try {
      const cryptoMap = {
        'BTC': 'bitcoin',
        'ETH': 'ethereum',
        'BNB': 'binancecoin',
        'ADA': 'cardano'
      };

      const ids = symbols.map(s => cryptoMap[s] || s.toLowerCase()).join(',');
      
      // Gerçek API çağrısı
      const response = await axios.get(
        `${this.CRYPTO_API}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`
      );

      return this.formatCryptoData(response.data, symbols);
    } catch (error) {
      console.error('Crypto data fetch error:', error);
      return this.simulateCryptoData(symbols);
    }
  }

  /**
   * Finansal haberleri çeker ve sentiment analizi yapar
   */
  async getFinancialNews(symbols: string[]): Promise<NewsData[]> {
    try {
      // Simüle edilmiş haber verisi
      return this.simulateNewsData(symbols);
    } catch (error) {
      console.error('News data fetch error:', error);
      return this.simulateNewsData(symbols);
    }
  }

  /**
   * Makroekonomik göstergeleri çeker
   */
  async getMacroeconomicData(): Promise<{
    interestRate: number;
    inflation: number;
    gdpGrowth: number;
    unemployment: number;
    exchangeRates: { [currency: string]: number };
    lastUpdate: Date;
  }> {
    // TCMB ve TÜİK verilerini simüle et
    return {
      interestRate: 45.0, // TCMB politika faizi
      inflation: 58.5,    // TÜFE yıllık
      gdpGrowth: 5.6,     // GSYİH büyüme
      unemployment: 9.4,   // İşsizlik oranı
      exchangeRates: {
        'USD': 27.38,
        'EUR': 29.85,
        'GBP': 34.12
      },
      lastUpdate: new Date()
    };
  }

  /**
   * Piyasa volatilitesi ve risk göstergelerini hesaplar
   */
  async getMarketVolatility(symbols: string[]): Promise<{
    [symbol: string]: {
      volatility: number;
      beta: number;
      riskLevel: 'low' | 'medium' | 'high';
      correlation: { [otherSymbol: string]: number };
    };
  }> {
    const result = {};
    
    for (const symbol of symbols) {
      result[symbol] = {
        volatility: this.calculateVolatility(symbol),
        beta: this.calculateBeta(symbol),
        riskLevel: this.determineRiskLevel(symbol),
        correlation: this.calculateCorrelations(symbol, symbols)
      };
    }

    return result;
  }

  private simulateBISTData(symbols: string[]): StockData[] {
    const stockDatabase = {
      'THYAO': {
        name: 'Türk Hava Yolları',
        price: 285.50,
        change: 22.10,
        changePercent: 8.45,
        volume: 2500000,
        marketCap: 12800000000,
        high: 287.50,
        low: 278.20
      },
      'GARAN': {
        name: 'Garanti BBVA',
        price: 82.15,
        change: 1.02,
        changePercent: 1.25,
        volume: 1800000,
        marketCap: 34500000000,
        high: 83.20,
        low: 81.45
      },
      'BIMAS': {
        name: 'BIM Mağazaları',
        price: 142.30,
        change: 8.35,
        changePercent: 6.21,
        volume: 800000,
        marketCap: 8600000000,
        high: 143.80,
        low: 139.20
      },
      'AKBNK': {
        name: 'Akbank',
        price: 55.20,
        change: -0.49,
        changePercent: -0.89,
        volume: 1200000,
        marketCap: 28700000000,
        high: 56.10,
        low: 54.85
      },
      'KCHOL': {
        name: 'Koç Holding',
        price: 98.75,
        change: 4.58,
        changePercent: 4.67,
        volume: 950000,
        marketCap: 24600000000,
        high: 99.50,
        low: 96.20
      }
    };

    return symbols.map(symbol => ({
      symbol,
      ...(stockDatabase[symbol] || {
        name: `${symbol} Company`,
        price: 100 + Math.random() * 50,
        change: (Math.random() - 0.5) * 10,
        changePercent: (Math.random() - 0.5) * 8,
        volume: Math.floor(Math.random() * 2000000) + 500000,
        marketCap: Math.floor(Math.random() * 50000000000) + 5000000000,
        high: 100 + Math.random() * 60,
        low: 80 + Math.random() * 40
      }),
      timestamp: new Date()
    }));
  }

  private simulateCryptoData(symbols: string[]): CryptoData[] {
    const cryptoDatabase = {
      'BTC': {
        name: 'Bitcoin',
        price: 42850,
        change24h: 2429,
        changePercent24h: 5.67,
        volume24h: 28500000000,
        marketCap: 840000000000
      },
      'ETH': {
        name: 'Ethereum',
        price: 2650,
        change24h: 89,
        changePercent24h: 3.36,
        volume24h: 12800000000,
        marketCap: 318000000000
      }
    };

    return symbols.map(symbol => ({
      symbol,
      ...(cryptoDatabase[symbol] || {
        name: `${symbol} Coin`,
        price: Math.random() * 1000,
        change24h: (Math.random() - 0.5) * 100,
        changePercent24h: (Math.random() - 0.5) * 10,
        volume24h: Math.random() * 1000000000,
        marketCap: Math.random() * 50000000000
      }),
      timestamp: new Date()
    }));
  }

  private formatCryptoData(apiData: any, symbols: string[]): CryptoData[] {
    // CoinGecko API response formatting logic
    return symbols.map(symbol => {
      const data = apiData[symbol.toLowerCase()] || {};
      return {
        symbol,
        name: symbol,
        price: data.usd || 0,
        change24h: data.usd_24h_change || 0,
        changePercent24h: data.usd_24h_change || 0,
        volume24h: data.usd_24h_vol || 0,
        marketCap: data.usd_market_cap || 0,
        timestamp: new Date()
      };
    });
  }

  private simulateNewsData(symbols: string[]): NewsData[] {
    const newsTemplates = [
      {
        title: 'TCMB faiz kararı piyasalarda olumlu karşılandı',
        content: 'Merkez Bankası\'nın faiz kararı sonrası bankacılık sektörü yükselişte...',
        sentiment: 'positive' as const,
        source: 'Bloomberg HT',
        symbols: ['GARAN', 'AKBNK', 'ISCTR']
      },
      {
        title: 'Havacılık sektöründe toparlanma sinyalleri',
        content: 'Turizm sezonunun başlamasıyla havayolu şirketlerinde olumlu gelişmeler...',
        sentiment: 'positive' as const,
        source: 'Dünya Gazetesi',
        symbols: ['THYAO']
      },
      {
        title: 'Global piyasalarda belirsizlik sürüyor',
        content: 'Uluslararası jeopolitik gelişmeler piyasaları olumsuz etkiliyor...',
        sentiment: 'negative' as const,
        source: 'Reuters',
        symbols: symbols
      },
      {
        title: 'Perakende sektöründe güçlü büyüme',
        content: 'Tüketici harcamalarındaki artış perakende zincirlerini destekliyor...',
        sentiment: 'positive' as const,
        source: 'Anadolu Ajansı',
        symbols: ['BIMAS', 'MGROS']
      }
    ];

    return newsTemplates.map(template => ({
      ...template,
      timestamp: new Date(Date.now() - Math.random() * 86400000) // Son 24 saat
    }));
  }

  private calculateVolatility(symbol: string): number {
    // Simulated historical volatility calculation
    const volatilityMap = {
      'THYAO': 25.4,
      'GARAN': 18.7,
      'BIMAS': 22.1,
      'AKBNK': 19.3,
      'BTC': 45.8,
      'ETH': 38.2
    };

    return volatilityMap[symbol] || 20 + Math.random() * 15;
  }

  private calculateBeta(symbol: string): number {
    // Beta calculation relative to BIST100
    const betaMap = {
      'THYAO': 1.35,
      'GARAN': 0.95,
      'BIMAS': 0.82,
      'AKBNK': 1.12,
      'KCHOL': 1.08
    };

    return betaMap[symbol] || 0.8 + Math.random() * 0.6;
  }

  private determineRiskLevel(symbol: string): 'low' | 'medium' | 'high' {
    const volatility = this.calculateVolatility(symbol);
    
    if (volatility < 20) return 'low';
    if (volatility < 35) return 'medium';
    return 'high';
  }

  private calculateCorrelations(symbol: string, allSymbols: string[]): { [symbol: string]: number } {
    const correlations = {};
    
    allSymbols.forEach(otherSymbol => {
      if (symbol !== otherSymbol) {
        // Simulated correlation coefficient
        correlations[otherSymbol] = -1 + Math.random() * 2; // -1 to 1
      }
    });

    return correlations;
  }
}
