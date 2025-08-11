import { Injectable } from '@nestjs/common';

export interface CreditOffer {
  bankName: string;
  productName: string;
  interestRate: number;
  monthlyPayment: number;
  totalCost: number;
  creditLimit: number;
  term: number;
  features: string[];
  eligibilityScore: number;
  aiRecommendation: 'excellent' | 'good' | 'fair' | 'poor';
  reasonings: string[];
}

export interface DebtPayoffPlan {
  strategy: 'snowball' | 'avalanche' | 'balanced';
  totalDebt: number;
  totalInterest: number;
  payoffTime: number; // months
  monthlySavings: number;
  schedule: DebtPayment[];
}

export interface DebtPayment {
  month: number;
  debtName: string;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
}

export interface CreditScoreImprovement {
  currentScore: number;
  targetScore: number;
  timeline: number; // months
  actions: CreditAction[];
  impactEstimate: number;
}

export interface CreditAction {
  action: string;
  impact: number; // points
  timeline: number; // months
  priority: 'high' | 'medium' | 'low';
  description: string;
}

@Injectable()
export class CreditDebtService {
  /**
   * Akıllı kredi karşılaştırma
   */
  async compareCredits(
    loanAmount: number,
    term: number,
    userProfile: {
      income: number;
      creditScore: number;
      existingDebts: number;
      employmentType: string;
    }
  ): Promise<{
    offers: CreditOffer[];
    bestMatch: CreditOffer;
    insights: string[];
  }> {
    // Simüle edilmiş kredi teklifleri
    const baseOffers: Omit<CreditOffer, 'eligibilityScore' | 'aiRecommendation' | 'reasonings'>[] = [
      {
        bankName: 'Garanti BBVA',
        productName: 'İhtiyaç Kredisi',
        interestRate: 3.29,
        monthlyPayment: this.calculateMonthlyPayment(loanAmount, 3.29, term),
        totalCost: this.calculateTotalCost(loanAmount, 3.29, term),
        creditLimit: 250000,
        term,
        features: ['Erken ödeme ücreti yok', 'Online başvuru', 'Hızlı onay']
      },
      {
        bankName: 'Yapı Kredi',
        productName: 'World İhtiyaç Kredisi',
        interestRate: 3.15,
        monthlyPayment: this.calculateMonthlyPayment(loanAmount, 3.15, term),
        totalCost: this.calculateTotalCost(loanAmount, 3.15, term),
        creditLimit: 300000,
        term,
        features: ['Düşük faiz', 'Esnek ödeme', 'Masrafsız']
      },
      {
        bankName: 'İş Bankası',
        productName: 'Maximum İhtiyaç Kredisi',
        interestRate: 3.45,
        monthlyPayment: this.calculateMonthlyPayment(loanAmount, 3.45, term),
        totalCost: this.calculateTotalCost(loanAmount, 3.45, term),
        creditLimit: 200000,
        term,
        features: ['Güvenilir banka', 'Geniş şube ağı', 'Müşteri hizmetleri']
      },
      {
        bankName: 'Ziraat Bankası',
        productName: 'Bireysel İhtiyaç Kredisi',
        interestRate: 3.55,
        monthlyPayment: this.calculateMonthlyPayment(loanAmount, 3.55, term),
        totalCost: this.calculateTotalCost(loanAmount, 3.55, term),
        creditLimit: 180000,
        term,
        features: ['Devlet güvencesi', 'Uygun faiz', 'Kolay başvuru']
      },
      {
        bankName: 'Akbank',
        productName: 'Axess İhtiyaç Kredisi',
        interestRate: 3.39,
        monthlyPayment: this.calculateMonthlyPayment(loanAmount, 3.39, term),
        totalCost: this.calculateTotalCost(loanAmount, 3.39, term),
        creditLimit: 275000,
        term,
        features: ['Dijital bankacılık', 'Bonus puan', 'Mobil uygulama']
      }
    ];

    // AI tabanlı uygunluk skorları
    const offers = baseOffers.map(offer => ({
      ...offer,
      eligibilityScore: this.calculateEligibilityScore(offer, userProfile),
      aiRecommendation: this.getAIRecommendation(offer, userProfile),
      reasonings: this.generateReasonings(offer, userProfile)
    }));

    // En iyi eşleşmeyi bul
    const bestMatch = offers.reduce((best, current) => 
      current.eligibilityScore > best.eligibilityScore ? current : best
    );

    const insights = [
      `Kredi skorunuz (${userProfile.creditScore}) ile en iyi faiz oranı: %${bestMatch.interestRate}`,
      `Aylık gelirinizin %${((bestMatch.monthlyPayment / userProfile.income) * 100).toFixed(1)}'i kredi ödemesine gidecek`,
      `${offers.length} banka arasında en uygun seçenek: ${bestMatch.bankName}`,
      offers.filter(o => o.aiRecommendation === 'excellent').length > 0 ? 
        'Mükemmel koşullarda onay alabilecek teklifler mevcut' :
        'Kredi skorunuzu iyileştirerek daha iyi şartlar elde edebilirsiniz'
    ];

    return {
      offers: offers.sort((a, b) => b.eligibilityScore - a.eligibilityScore),
      bestMatch,
      insights
    };
  }

  /**
   * Borç ödeme planı optimizasyonu
   */
  async optimizeDebtPayoff(
    debts: Array<{
      name: string;
      balance: number;
      interestRate: number;
      minimumPayment: number;
    }>,
    extraPayment: number = 0,
    strategy: 'snowball' | 'avalanche' | 'balanced' = 'avalanche'
  ): Promise<{
    plans: { [strategy: string]: DebtPayoffPlan };
    recommendation: DebtPayoffPlan;
    comparison: string[];
  }> {
    const plans = {
      snowball: this.calculateSnowballPlan(debts, extraPayment),
      avalanche: this.calculateAvalanchePlan(debts, extraPayment),
      balanced: this.calculateBalancedPlan(debts, extraPayment)
    };

    // AI tabanlı en iyi strateji seçimi
    const recommendation = this.selectBestStrategy(plans, strategy);

    const comparison = [
      `Kar Topu yöntemi: ${plans.snowball.payoffTime} ay, ₺${plans.snowball.totalInterest.toFixed(0)} faiz`,
      `Çığ yöntemi: ${plans.avalanche.payoffTime} ay, ₺${plans.avalanche.totalInterest.toFixed(0)} faiz`,
      `Dengeli yaklaşım: ${plans.balanced.payoffTime} ay, ₺${plans.balanced.totalInterest.toFixed(0)} faiz`,
      `En iyi strateji ile ${Math.max(...Object.values(plans).map(p => p.payoffTime)) - recommendation.payoffTime} ay tasarruf`
    ];

    return {
      plans,
      recommendation,
      comparison
    };
  }

  /**
   * Kredi notu iyileştirme planı
   */
  async generateCreditImprovementPlan(
    currentScore: number,
    targetScore: number,
    userProfile: {
      paymentHistory: number; // 0-100
      creditUtilization: number; // 0-100
      creditHistory: number; // years
      creditMix: number; // 0-100
      newCredit: number; // recent inquiries
    }
  ): Promise<CreditScoreImprovement> {
    const actions: CreditAction[] = [];

    // Ödeme geçmişi iyileştirme
    if (userProfile.paymentHistory < 95) {
      actions.push({
        action: 'Tüm ödemeleri zamanında yapın',
        impact: 15,
        timeline: 3,
        priority: 'high',
        description: 'Ödeme geçmişi kredi notunun %35\'ini oluşturur'
      });
    }

    // Kredi kullanım oranı
    if (userProfile.creditUtilization > 30) {
      actions.push({
        action: 'Kredi kartı kullanımını %30\'un altına düşürün',
        impact: 12,
        timeline: 1,
        priority: 'high',
        description: 'İdeal kullanım oranı %10\'un altındadır'
      });
    }

    // Kredi çeşitliliği
    if (userProfile.creditMix < 60) {
      actions.push({
        action: 'Kredi türlerini çeşitlendirin',
        impact: 8,
        timeline: 6,
        priority: 'medium',
        description: 'Farklı kredi türleri skorunuzu olumlu etkiler'
      });
    }

    // Yeni kredi başvuruları
    if (userProfile.newCredit > 3) {
      actions.push({
        action: 'Yeni kredi başvurularını sınırlayın',
        impact: 5,
        timeline: 2,
        priority: 'medium',
        description: 'Çok fazla sorgulama skorunuzu düşürür'
      });
    }

    // Kredi geçmişi
    if (userProfile.creditHistory < 5) {
      actions.push({
        action: 'Eski kredi kartlarınızı kapatmayın',
        impact: 10,
        timeline: 12,
        priority: 'low',
        description: 'Uzun kredi geçmişi avantaj sağlar'
      });
    }

    const totalImpact = actions.reduce((sum, action) => sum + action.impact, 0);
    const timeline = Math.max(...actions.map(action => action.timeline));

    return {
      currentScore,
      targetScore,
      timeline,
      actions: actions.sort((a, b) => {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }),
      impactEstimate: Math.min(targetScore - currentScore, totalImpact)
    };
  }

  /**
   * Borç konsolidasyonu analizi
   */
  async analyzeDebtConsolidation(
    debts: Array<{
      name: string;
      balance: number;
      interestRate: number;
      minimumPayment: number;
    }>,
    userProfile: any
  ): Promise<{
    isRecommended: boolean;
    savings: {
      monthlyPayment: number;
      totalInterest: number;
      payoffTime: number;
    };
    consolidationOptions: Array<{
      type: 'personal-loan' | 'balance-transfer' | 'home-equity';
      interestRate: number;
      monthlyPayment: number;
      totalCost: number;
      pros: string[];
      cons: string[];
    }>;
    recommendation: string;
  }> {
    const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0);
    const totalMinPayment = debts.reduce((sum, debt) => sum + debt.minimumPayment, 0);
    const weightedInterestRate = debts.reduce((sum, debt) => 
      sum + (debt.interestRate * debt.balance / totalDebt), 0
    );

    const consolidationOptions = [
      {
        type: 'personal-loan' as const,
        interestRate: 2.95,
        monthlyPayment: this.calculateMonthlyPayment(totalDebt, 2.95, 36),
        totalCost: this.calculateTotalCost(totalDebt, 2.95, 36),
        pros: ['Sabit faiz oranı', 'Belirli ödeme planı', 'Tek ödeme'],
        cons: ['Kredi onayı gerekli', 'Ek masraflar olabilir']
      },
      {
        type: 'balance-transfer' as const,
        interestRate: 0.99, // İlk 12 ay
        monthlyPayment: totalDebt / 12,
        totalCost: totalDebt + (totalDebt * 0.02), // Transfer ücreti
        pros: ['Düşük giriş faizi', 'Tek kart', 'Puan kazanımı'],
        cons: ['Faiz artabilir', 'Disiplin gerektirir']
      }
    ];

    const bestOption = consolidationOptions[0]; // Personal loan
    const monthlyPaymentSavings = totalMinPayment - bestOption.monthlyPayment;
    const isRecommended = monthlyPaymentSavings > 0 && weightedInterestRate > bestOption.interestRate;

    return {
      isRecommended,
      savings: {
        monthlyPayment: monthlyPaymentSavings,
        totalInterest: (totalMinPayment * 36) - bestOption.totalCost,
        payoffTime: 36
      },
      consolidationOptions,
      recommendation: isRecommended ? 
        `Borç konsolidasyonu ile aylık ₺${monthlyPaymentSavings.toFixed(0)} tasarruf edebilirsiniz` :
        'Mevcut borçlarınızı ayrı ayrı ödemeniz daha avantajlı'
    };
  }

  // Yardımcı metodlar
  private calculateMonthlyPayment(principal: number, rate: number, term: number): number {
    const monthlyRate = rate / 100 / 12;
    return (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
           (Math.pow(1 + monthlyRate, term) - 1);
  }

  private calculateTotalCost(principal: number, rate: number, term: number): number {
    return this.calculateMonthlyPayment(principal, rate, term) * term;
  }

  private calculateEligibilityScore(offer: any, userProfile: any): number {
    let score = 50; // Base score

    // Credit score impact
    if (userProfile.creditScore >= 750) score += 25;
    else if (userProfile.creditScore >= 650) score += 15;
    else if (userProfile.creditScore >= 550) score += 5;

    // Income impact
    const debtToIncomeRatio = (offer.monthlyPayment + userProfile.existingDebts) / userProfile.income;
    if (debtToIncomeRatio < 0.3) score += 15;
    else if (debtToIncomeRatio < 0.4) score += 10;
    else if (debtToIncomeRatio < 0.5) score += 5;

    // Employment type
    if (userProfile.employmentType === 'permanent') score += 10;
    else if (userProfile.employmentType === 'contract') score += 5;

    return Math.min(100, score);
  }

  private getAIRecommendation(offer: any, userProfile: any): 'excellent' | 'good' | 'fair' | 'poor' {
    const score = this.calculateEligibilityScore(offer, userProfile);
    if (score >= 80) return 'excellent';
    if (score >= 65) return 'good';
    if (score >= 50) return 'fair';
    return 'poor';
  }

  private generateReasonings(offer: any, userProfile: any): string[] {
    const reasonings: string[] = [];
    
    if (offer.interestRate < 3.3) {
      reasonings.push('Çok uygun faiz oranı');
    }
    
    if (userProfile.creditScore >= 700) {
      reasonings.push('Yüksek kredi skorunuz avantaj sağlıyor');
    }
    
    reasonings.push(`${offer.features.length} adet ek avantaj`);
    
    return reasonings;
  }

  private calculateSnowballPlan(debts: any[], extraPayment: number): DebtPayoffPlan {
    // Kar topu yöntemi: En küçük bakiyeden başla
    const sortedDebts = [...debts].sort((a, b) => a.balance - b.balance);
    return this.calculatePayoffPlan(sortedDebts, extraPayment, 'snowball');
  }

  private calculateAvalanchePlan(debts: any[], extraPayment: number): DebtPayoffPlan {
    // Çığ yöntemi: En yüksek faizden başla
    const sortedDebts = [...debts].sort((a, b) => b.interestRate - a.interestRate);
    return this.calculatePayoffPlan(sortedDebts, extraPayment, 'avalanche');
  }

  private calculateBalancedPlan(debts: any[], extraPayment: number): DebtPayoffPlan {
    // Dengeli yaklaşım: Faiz ve bakiye ağırlıklı
    const sortedDebts = [...debts].sort((a, b) => 
      (b.interestRate * b.balance) - (a.interestRate * a.balance)
    );
    return this.calculatePayoffPlan(sortedDebts, extraPayment, 'balanced');
  }

  private calculatePayoffPlan(debts: any[], extraPayment: number, strategy: string): DebtPayoffPlan {
    // Simplified calculation - gerçek implementasyon daha karmaşık olacak
    const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0);
    const totalMinPayment = debts.reduce((sum, debt) => sum + debt.minimumPayment, 0);
    const totalPayment = totalMinPayment + extraPayment;
    
    // Rough estimation
    const averageRate = debts.reduce((sum, debt) => 
      sum + (debt.interestRate * debt.balance / totalDebt), 0
    );
    
    const payoffTime = Math.ceil(totalDebt / totalPayment);
    const totalInterest = (totalPayment * payoffTime) - totalDebt;

    return {
      strategy: strategy as any,
      totalDebt,
      totalInterest,
      payoffTime,
      monthlySavings: extraPayment,
      schedule: [] // Detaylı schedule burada hesaplanacak
    };
  }

  private selectBestStrategy(plans: { [key: string]: DebtPayoffPlan }, preferredStrategy: string): DebtPayoffPlan {
    if (preferredStrategy in plans) {
      return plans[preferredStrategy];
    }
    
    // En az toplam faiz ödeyen stratejiyi seç
    return Object.values(plans).reduce((best: DebtPayoffPlan, current: DebtPayoffPlan) => 
      current.totalInterest < best.totalInterest ? current : best
    );
  }
}
