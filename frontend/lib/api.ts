// API Client for Backend Integration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

class APIClient {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    console.log(`🌐 Making API request: ${options.method || 'GET'} ${url}`);
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      console.log('📡 Request config:', config);
      const response = await fetch(url, config);
      
      console.log(`📥 Response status: ${response.status} ${response.statusText}`);
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log('✅ Response data:', data);
      return data;
    } catch (error) {
      console.error(`❌ API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // AI Endpoints
  async getDashboardSummary(userId?: string) {
    const params = userId ? `?userId=${userId}` : '';
    return this.request(`/api/ai/dashboard-summary${params}`);
  }

  async analyzeStock(symbol: string) {
    return this.request(`/api/ai/analyze-stock?symbol=${symbol}`);
  }

  async optimizePortfolio(portfolioData: any) {
    return this.request('/api/ai/optimize-portfolio', {
      method: 'POST',
      body: JSON.stringify(portfolioData),
    });
  }

  async getSentimentAnalysis(symbols?: string[]) {
    const params = symbols ? `?symbols=${symbols.join(',')}` : '';
    return this.request(`/api/ai/sentiment-analysis${params}`);
  }

  async getAIPerformance() {
    return this.request('/api/ai/performance');
  }

  async getMarketData(symbols: string[], type: 'stock' | 'crypto' = 'stock') {
    return this.request(`/api/ai/market-data?symbols=${symbols.join(',')}&type=${type}`);
  }

  async sendAIChat(message: string, context?: any) {
    return this.request('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message, context }),
    });
  }

  // Financial Health Endpoints
  async getFinancialSummary(userId?: string) {
    const params = userId ? `?userId=${userId}` : '';
    return this.request(`/api/financial-health/summary${params}`);
  }

  async analyzeExpenses(transactions: any[]) {
    return this.request('/api/financial-health/analyze-expenses', {
      method: 'POST',
      body: JSON.stringify({ transactions }),
    });
  }

  async getBudgetRecommendations(income: number, expenses: any[]) {
    return this.request('/api/financial-health/budget-recommendations', {
      method: 'POST',
      body: JSON.stringify({ income, expenses }),
    });
  }

  async getFinancialHealthScore(financialData: any) {
    return this.request('/api/financial-health/health-score', {
      method: 'POST',
      body: JSON.stringify(financialData),
    });
  }

  // Credit & Debt Endpoints
  async getCreditSummary(userId?: string) {
    const params = userId ? `?userId=${userId}` : '';
    return this.request(`/api/credit-debt/credit-summary${params}`);
  }

  async getDebtSummary(userId?: string) {
    const params = userId ? `?userId=${userId}` : '';
    return this.request(`/api/credit-debt/debt-summary${params}`);
  }

  async getCreditOpportunities(userId?: string) {
    const params = userId ? `?userId=${userId}` : '';
    return this.request(`/api/credit-debt/credit-opportunities${params}`);
  }

  async compareCredits(requestData: any) {
    return this.request('/api/credit-debt/compare-credits', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
  }

  async getDebtPayoffPlan(requestData: any) {
    return this.request('/api/credit-debt/debt-payoff-plan', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
  }
}

// Create singleton instance
export const apiClient = new APIClient();

// Export types
export interface DashboardSummary {
  portfolioValue: number;
  dailyChange: number;
  dailyChangePercent: number;
  totalInvestment: number;
  totalProfit: number;
  totalProfitPercent: number;
  aiRecommendations: Array<{
    symbol: string;
    action: string;
    confidence: number;
    targetPrice: number;
  }>;
  riskMetrics: {
    overallRisk: number;
    diversification: number;
    aiConfidence: number;
  };
  marketSentiment: {
    overall: number;
    news: number;
    social: number;
    technical: number;
  };
}

export interface FinancialSummary {
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlySavings: number;
  savingsRate: number;
  totalDebts: number;
  emergencyFund: number;
  investments: number;
  netWorth: number;
  budgetStatus: {
    onTrack: number;
    overBudget: number;
    categories: Array<{
      name: string;
      status: string;
      amount: number;
      budget: number;
    }>;
  };
}

export interface CreditSummary {
  currentScore: number;
  scoreRange: string;
  lastUpdate: Date;
  scoreHistory: Array<{
    month: string;
    score: number;
  }>;
  factors: {
    paymentHistory: { score: number; impact: string };
    creditUtilization: { score: number; impact: string };
    creditHistory: { score: number; impact: string };
    creditMix: { score: number; impact: string };
    newCredit: { score: number; impact: string };
  };
  recommendations: string[];
}
