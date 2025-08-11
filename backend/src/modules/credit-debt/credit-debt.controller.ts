import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { CreditDebtService } from './credit-debt.service';

@Controller('api/credit-debt')
export class CreditDebtController {
  constructor(private readonly creditDebtService: CreditDebtService) {}

  /**
   * Kredi karşılaştırma endpoint'i
   */
  @Post('compare-credits')
  async compareCredits(
    @Body() requestData: {
      loanAmount: number;
      term: number;
      userProfile: {
        income: number;
        creditScore: number;
        existingDebts: number;
        employmentType: string;
      };
    }
  ) {
    return this.creditDebtService.compareCredits(
      requestData.loanAmount,
      requestData.term,
      requestData.userProfile
    );
  }

  /**
   * Borç ödeme planı endpoint'i
   */
  @Post('debt-payoff-plan')
  async getDebtPayoffPlan(
    @Body() requestData: {
      debts: Array<{
        name: string;
        balance: number;
        interestRate: number;
        minimumPayment: number;
      }>;
      extraPayment?: number;
      strategy?: 'snowball' | 'avalanche' | 'balanced';
    }
  ) {
    return this.creditDebtService.optimizeDebtPayoff(
      requestData.debts,
      requestData.extraPayment,
      requestData.strategy
    );
  }

  /**
   * Kredi notu iyileştirme planı
   */
  @Post('credit-improvement-plan')
  async getCreditImprovementPlan(
    @Body() requestData: {
      currentScore: number;
      targetScore: number;
      userProfile: {
        paymentHistory: number;
        creditUtilization: number;
        creditHistory: number;
        creditMix: number;
        newCredit: number;
      };
    }
  ) {
    return this.creditDebtService.generateCreditImprovementPlan(
      requestData.currentScore,
      requestData.targetScore,
      requestData.userProfile
    );
  }

  /**
   * Borç konsolidasyonu analizi
   */
  @Post('debt-consolidation')
  async analyzeDebtConsolidation(
    @Body() requestData: {
      debts: Array<{
        name: string;
        balance: number;
        interestRate: number;
        minimumPayment: number;
      }>;
      userProfile: any;
    }
  ) {
    return this.creditDebtService.analyzeDebtConsolidation(
      requestData.debts,
      requestData.userProfile
    );
  }

  /**
   * Kredi skorları özeti
   */
  @Get('credit-summary')
  async getCreditSummary(@Query('userId') userId?: string) {
    // Simüle edilmiş kredi özeti
    return {
      currentScore: 742,
      scoreRange: 'Çok İyi (700-850)',
      lastUpdate: new Date(),
      scoreHistory: [
        { month: 'Şubat', score: 698 },
        { month: 'Mart', score: 712 },
        { month: 'Nisan', score: 725 },
        { month: 'Mayıs', score: 738 },
        { month: 'Haziran', score: 741 },
        { month: 'Temmuz', score: 742 }
      ],
      factors: {
        paymentHistory: { score: 95, impact: 'Pozitif' },
        creditUtilization: { score: 25, impact: 'Çok İyi' },
        creditHistory: { score: 8.5, impact: 'İyi' },
        creditMix: { score: 75, impact: 'İyi' },
        newCredit: { score: 2, impact: 'Düşük Risk' }
      },
      recommendations: [
        'Kredi kartı kullanımınızı %20\'nin altına düşürün',
        'Mevcut iyi ödeme geçmişinizi sürdürün',
        'Yeni kredi başvurularını sınırlayın'
      ],
      eligibleOffers: [
        {
          type: 'Kredi Kartı',
          offer: 'Premium Kredi Kartı - %0 faiz 12 ay',
          bank: 'Garanti BBVA'
        },
        {
          type: 'İhtiyaç Kredisi',
          offer: '%2.95 faiz oranı - 100.000 TL limit',
          bank: 'Yapı Kredi'
        }
      ]
    };
  }

  /**
   * Borçlar özeti
   */
  @Get('debt-summary')
  async getDebtSummary(@Query('userId') userId?: string) {
    return {
      totalDebt: 45000,
      monthlyPayments: 3200,
      debtToIncomeRatio: 21.3,
      creditUtilization: 35.8,
      debts: [
        {
          name: 'Kredi Kartı (Garanti)',
          balance: 15000,
          interestRate: 3.5,
          minimumPayment: 750,
          type: 'revolving',
          lastPayment: new Date('2025-08-01')
        },
        {
          name: 'İhtiyaç Kredisi',
          balance: 25000,
          interestRate: 2.95,
          minimumPayment: 1850,
          type: 'installment',
          remainingTerm: 18
        },
        {
          name: 'Kredi Kartı (Akbank)',
          balance: 5000,
          interestRate: 3.8,
          minimumPayment: 250,
          type: 'revolving',
          lastPayment: new Date('2025-08-03')
        }
      ],
      payoffProjections: {
        snowball: { months: 24, totalInterest: 4200 },
        avalanche: { months: 22, totalInterest: 3800 },
        balanced: { months: 23, totalInterest: 4000 }
      },
      recommendations: [
        'Çığ yöntemi ile 4 ay erken bitirebilirsiniz',
        'Kredi kartı bakiyelerini azaltın',
        'Aylık %15 ek ödeme ile 6 ay tasarruf edin'
      ]
    };
  }

  /**
   * Kredi fırsatları
   */
  @Get('credit-opportunities')
  async getCreditOpportunities(@Query('userId') userId?: string) {
    return {
      preApprovedOffers: [
        {
          bank: 'Garanti BBVA',
          product: 'İhtiyaç Kredisi',
          amount: 150000,
          interestRate: 2.95,
          term: 36,
          monthlyPayment: 4785,
          validUntil: new Date('2025-08-31'),
          features: ['Masrafsız', 'Hızlı onay', 'Erken ödeme cezası yok']
        },
        {
          bank: 'Yapı Kredi',
          product: 'World Kredi Kartı',
          creditLimit: 50000,
          interestRate: 0.0,
          introductoryPeriod: 12,
          annualFee: 0,
          validUntil: new Date('2025-09-15'),
          features: ['12 ay %0 faiz', 'Yıllık aidat muafiyeti', 'Bonus puan']
        }
      ],
      refinancingOptions: [
        {
          currentLoan: 'İhtiyaç Kredisi',
          currentRate: 3.5,
          newRate: 2.75,
          monthlySavings: 180,
          totalSavings: 3240,
          recommendation: 'Önerilir'
        }
      ],
      creditLimitIncreases: [
        {
          card: 'Garanti BBVA Bonus',
          currentLimit: 25000,
          proposedLimit: 40000,
          reasoning: 'Mükemmel ödeme geçmişi'
        }
      ]
    };
  }
}
