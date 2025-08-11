import { Injectable } from '@nestjs/common';

export interface ExpenseCategory {
  category: string;
  amount: number;
  percentage: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  budget?: number;
  isOverBudget?: boolean;
}

export interface FinancialHealthScore {
  overall: number;
  breakdown: {
    budgetAdherence: number;
    savingsRate: number;
    debtToIncomeRatio: number;
    emergencyFund: number;
    investmentDiversification: number;
  };
  improvements: string[];
}

export interface BudgetRecommendation {
  category: string;
  currentSpending: number;
  recommendedBudget: number;
  reasoning: string;
  priority: 'high' | 'medium' | 'low';
}

export interface Subscription {
  name: string;
  amount: number;
  frequency: 'monthly' | 'yearly' | 'weekly';
  lastPayment: Date;
  nextPayment: Date;
  category: string;
  isActive: boolean;
  riskLevel: 'forgotten' | 'underused' | 'valuable';
  recommendation: string;
}

@Injectable()
export class FinancialHealthService {
  /**
   * Harcama analizi ve kategorilere ayırma
   */
  async analyzeExpenses(transactions: any[]): Promise<{
    categories: ExpenseCategory[];
    monthlyTrends: { [month: string]: number };
    insights: string[];
  }> {
    // Simüle edilmiş harcama analizi
    const categories: ExpenseCategory[] = [
      {
        category: 'Market & Gıda',
        amount: 4250,
        percentage: 28.5,
        trend: 'increasing',
        budget: 4000,
        isOverBudget: true
      },
      {
        category: 'Ulaşım',
        amount: 1800,
        percentage: 12.1,
        trend: 'stable',
        budget: 2000,
        isOverBudget: false
      },
      {
        category: 'Eğlence & Sosyal',
        amount: 2100,
        percentage: 14.1,
        trend: 'increasing',
        budget: 1500,
        isOverBudget: true
      },
      {
        category: 'Faturalar',
        amount: 3200,
        percentage: 21.5,
        trend: 'stable',
        budget: 3500,
        isOverBudget: false
      },
      {
        category: 'Sağlık',
        amount: 950,
        percentage: 6.4,
        trend: 'decreasing',
        budget: 1000,
        isOverBudget: false
      },
      {
        category: 'Giyim',
        amount: 1400,
        percentage: 9.4,
        trend: 'stable',
        budget: 1200,
        isOverBudget: true
      },
      {
        category: 'Diğer',
        amount: 1200,
        percentage: 8.0,
        trend: 'stable',
        budget: 1000,
        isOverBudget: true
      }
    ];

    const monthlyTrends = {
      'Ocak': 13500,
      'Şubat': 14200,
      'Mart': 15100,
      'Nisan': 14800,
      'Mayıs': 15500,
      'Haziran': 16200,
      'Temmuz': 14900,
      'Ağustos': 14900
    };

    const insights = [
      'Gıda harcamalarınız bütçenizi %6.3 aştı',
      'Eğlence harcamalarında %40 artış var',
      'Ulaşım kategorisinde bütçe hedefinizdeyiz',
      'Genel olarak aylık harcamalarınız kontrol altında'
    ];

    return {
      categories,
      monthlyTrends,
      insights
    };
  }

  /**
   * Abonelik takibi ve analizi
   */
  async trackSubscriptions(bankData: any[]): Promise<{
    subscriptions: Subscription[];
    totalMonthlyCost: number;
    unusedSubscriptions: Subscription[];
    recommendations: string[];
  }> {
    const subscriptions: Subscription[] = [
      {
        name: 'Netflix',
        amount: 63.99,
        frequency: 'monthly',
        lastPayment: new Date('2025-08-01'),
        nextPayment: new Date('2025-09-01'),
        category: 'Eğlence',
        isActive: true,
        riskLevel: 'valuable',
        recommendation: 'Düzenli kullanım, devam edin'
      },
      {
        name: 'Spotify Premium',
        amount: 29.99,
        frequency: 'monthly',
        lastPayment: new Date('2025-08-03'),
        nextPayment: new Date('2025-09-03'),
        category: 'Eğlence',
        isActive: true,
        riskLevel: 'valuable',
        recommendation: 'Aktif kullanım'
      },
      {
        name: 'Adobe Creative Cloud',
        amount: 199.99,
        frequency: 'monthly',
        lastPayment: new Date('2025-07-15'),
        nextPayment: new Date('2025-08-15'),
        category: 'Çalışma',
        isActive: true,
        riskLevel: 'underused',
        recommendation: 'Son 2 ayda az kullanım - gözden geçirin'
      },
      {
        name: 'Gym Üyeliği',
        amount: 250.00,
        frequency: 'monthly',
        lastPayment: new Date('2025-08-01'),
        nextPayment: new Date('2025-09-01'),
        category: 'Sağlık',
        isActive: true,
        riskLevel: 'forgotten',
        recommendation: 'Son 3 ayda hiç kullanılmamış - iptal edin'
      },
      {
        name: 'iCloud Storage',
        amount: 12.99,
        frequency: 'monthly',
        lastPayment: new Date('2025-08-05'),
        nextPayment: new Date('2025-09-05'),
        category: 'Teknoloji',
        isActive: true,
        riskLevel: 'valuable',
        recommendation: 'Gerekli hizmet'
      }
    ];

    const totalMonthlyCost = subscriptions.reduce((sum, sub) => {
      if (sub.frequency === 'monthly') return sum + sub.amount;
      if (sub.frequency === 'yearly') return sum + (sub.amount / 12);
      return sum + (sub.amount * 4); // weekly
    }, 0);

    const unusedSubscriptions = subscriptions.filter(
      sub => sub.riskLevel === 'forgotten' || sub.riskLevel === 'underused'
    );

    const recommendations = [
      `Toplam aylık abonelik maliyetiniz: ₺${totalMonthlyCost.toFixed(2)}`,
      `${unusedSubscriptions.length} adet kullanılmayan abonelik tespit edildi`,
      'Gym üyeliğinizi iptal ederek aylık ₺250 tasarruf edebilirsiniz',
      'Adobe aboneliğinizi gözden geçirmeyi değerlendirin'
    ];

    return {
      subscriptions,
      totalMonthlyCost,
      unusedSubscriptions,
      recommendations
    };
  }

  /**
   * Akıllı bütçe önerileri
   */
  async generateBudgetRecommendations(
    income: number,
    expenses: ExpenseCategory[]
  ): Promise<{
    recommendations: BudgetRecommendation[];
    budgetRules: string[];
    savingsGoal: number;
  }> {
    const recommendations: BudgetRecommendation[] = [
      {
        category: 'Market & Gıda',
        currentSpending: 4250,
        recommendedBudget: 3800,
        reasoning: '50/30/20 kuralına göre gelirin %25\'i gıda için idealdir',
        priority: 'high'
      },
      {
        category: 'Eğlence & Sosyal',
        currentSpending: 2100,
        recommendedBudget: 1500,
        reasoning: 'Eğlence harcamaları gelirin %10\'unu geçmemelidir',
        priority: 'high'
      },
      {
        category: 'Acil Durum Fonu',
        currentSpending: 0,
        recommendedBudget: 1500,
        reasoning: '6 aylık masraf kadar acil durum fonu oluşturun',
        priority: 'high'
      },
      {
        category: 'Yatırım',
        currentSpending: 800,
        recommendedBudget: 2250,
        reasoning: 'Gelirin en az %15\'ini yatırıma ayırın',
        priority: 'medium'
      }
    ];

    const budgetRules = [
      '50/30/20 Kuralı: Gelirin %50\'si ihtiyaçlar, %30\'u istekler, %20\'si tasarruf',
      'Acil durum fonu: 6 aylık masraf tutarı',
      'Yatırım hedefi: Gelirin en az %15\'i',
      'Konut masrafları: Gelirin %30\'unu geçmemeli',
      'Borç geri ödemesi: Gelirin %20\'sinden fazla olmamalı'
    ];

    const savingsGoal = income * 0.20; // %20 tasarruf hedefi

    return {
      recommendations,
      budgetRules,
      savingsGoal
    };
  }

  /**
   * Finansal sağlık skoru hesaplama
   */
  async calculateFinancialHealthScore(
    userFinancialData: {
      income: number;
      expenses: number;
      savings: number;
      debts: number;
      emergencyFund: number;
      investments: number;
    }
  ): Promise<FinancialHealthScore> {
    const { income, expenses, savings, debts, emergencyFund, investments } = userFinancialData;

    // Bütçe uyumu (0-100)
    const budgetAdherence = Math.min(100, ((income - expenses) / income) * 100 * 2);

    // Tasarruf oranı (0-100)
    const savingsRate = Math.min(100, (savings / income) * 100 * 5);

    // Borç/Gelir oranı (100 - borç oranı)
    const debtToIncomeRatio = Math.max(0, 100 - ((debts / income) * 100 * 2));

    // Acil durum fonu (3-6 aylık masraf)
    const monthlyExpenses = expenses;
    const emergencyFundScore = Math.min(100, (emergencyFund / (monthlyExpenses * 6)) * 100);

    // Yatırım çeşitlendirmesi
    const investmentDiversification = Math.min(100, (investments / income) * 100 * 6);

    const overall = (
      budgetAdherence * 0.25 +
      savingsRate * 0.20 +
      debtToIncomeRatio * 0.25 +
      emergencyFundScore * 0.15 +
      investmentDiversification * 0.15
    );

    const improvements: string[] = [];

    if (budgetAdherence < 70) improvements.push('Harcamalarınızı kontrol altına alın');
    if (savingsRate < 60) improvements.push('Tasarruf oranınızı artırın');
    if (debtToIncomeRatio < 60) improvements.push('Borçlarınızı azaltmaya odaklanın');
    if (emergencyFundScore < 50) improvements.push('Acil durum fonu oluşturun');
    if (investmentDiversification < 40) improvements.push('Yatırım portföyünüzü genişletin');

    return {
      overall: Math.round(overall),
      breakdown: {
        budgetAdherence: Math.round(budgetAdherence),
        savingsRate: Math.round(savingsRate),
        debtToIncomeRatio: Math.round(debtToIncomeRatio),
        emergencyFund: Math.round(emergencyFundScore),
        investmentDiversification: Math.round(investmentDiversification)
      },
      improvements
    };
  }

  /**
   * Finansal hedef takibi
   */
  async trackFinancialGoals(goals: any[]): Promise<{
    activeGoals: any[];
    completedGoals: any[];
    recommendations: string[];
  }> {
    const activeGoals = [
      {
        id: 1,
        title: 'Acil Durum Fonu',
        targetAmount: 45000,
        currentAmount: 28000,
        progress: 62.2,
        deadline: new Date('2025-12-31'),
        monthlyContribution: 2500,
        onTrack: true
      },
      {
        id: 2,
        title: 'Yeni Ev Peşinatı',
        targetAmount: 150000,
        currentAmount: 75000,
        progress: 50.0,
        deadline: new Date('2026-06-30'),
        monthlyContribution: 7500,
        onTrack: true
      },
      {
        id: 3,
        title: 'Yatırım Portföyü',
        targetAmount: 100000,
        currentAmount: 45000,
        progress: 45.0,
        deadline: new Date('2025-12-31'),
        monthlyContribution: 4000,
        onTrack: false
      }
    ];

    const completedGoals = [
      {
        id: 4,
        title: 'Kredi Kartı Borcu Kapatma',
        targetAmount: 15000,
        currentAmount: 15000,
        progress: 100,
        completedDate: new Date('2025-06-15')
      }
    ];

    const recommendations = [
      'Yatırım portföyü hedefi için aylık katkıyı ₺1,500 artırmanız gerekiyor',
      'Acil durum fonu hedefinde çok iyi ilerliyorsunuz',
      'Ev peşinatı için tasarruf planınız hedefle uyumlu'
    ];

    return {
      activeGoals,
      completedGoals,
      recommendations
    };
  }
}
