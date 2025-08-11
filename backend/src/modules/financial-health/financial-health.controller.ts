import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { FinancialHealthService } from './financial-health.service';

@Controller('api/financial-health')
export class FinancialHealthController {
  constructor(private readonly financialHealthService: FinancialHealthService) {}

  /**
   * Harcama analizi endpoint'i
   */
  @Post('analyze-expenses')
  async analyzeExpenses(@Body() transactionData: { transactions: any[] }) {
    return this.financialHealthService.analyzeExpenses(transactionData.transactions);
  }

  /**
   * Abonelik takibi endpoint'i
   */
  @Post('track-subscriptions')
  async trackSubscriptions(@Body() bankData: { data: any[] }) {
    return this.financialHealthService.trackSubscriptions(bankData.data);
  }

  /**
   * Bütçe önerileri endpoint'i
   */
  @Post('budget-recommendations')
  async getBudgetRecommendations(
    @Body() financialData: { 
      income: number;
      expenses: any[];
    }
  ) {
    return this.financialHealthService.generateBudgetRecommendations(
      financialData.income,
      financialData.expenses
    );
  }

  /**
   * Finansal sağlık skoru endpoint'i
   */
  @Post('health-score')
  async getHealthScore(
    @Body() financialData: {
      income: number;
      expenses: number;
      savings: number;
      debts: number;
      emergencyFund: number;
      investments: number;
    }
  ) {
    return this.financialHealthService.calculateFinancialHealthScore(financialData);
  }

  /**
   * Finansal hedefler takibi
   */
  @Get('goals')
  async getFinancialGoals(@Query('userId') userId?: string) {
    return this.financialHealthService.trackFinancialGoals([]);
  }

  /**
   * Hızlı finansal özet
   */
  @Get('summary')
  async getFinancialSummary(@Query('userId') userId?: string) {
    // Kullanıcı spesifik finansal özet
    return {
      monthlyIncome: 15000,
      monthlyExpenses: 12500,
      monthlySavings: 2500,
      savingsRate: 16.7,
      totalDebts: 45000,
      emergencyFund: 28000,
      investments: 45000,
      netWorth: 125000,
      budgetStatus: {
        onTrack: 6,
        overBudget: 2,
        categories: [
          { name: 'Gıda', status: 'over', amount: 4250, budget: 4000 },
          { name: 'Eğlence', status: 'over', amount: 2100, budget: 1500 },
          { name: 'Ulaşım', status: 'on-track', amount: 1800, budget: 2000 },
          { name: 'Faturalar', status: 'on-track', amount: 3200, budget: 3500 }
        ]
      },
      upcomingBills: [
        { name: 'Kira', amount: 4500, dueDate: '2025-08-15' },
        { name: 'Elektrik', amount: 350, dueDate: '2025-08-18' },
        { name: 'İnternet', amount: 120, dueDate: '2025-08-20' }
      ],
      insights: [
        'Bu ay harcamalarınız %6 arttı',
        'Tasarruf oranınız hedefin üzerinde',
        '3 adet kullanılmayan abonelik tespit edildi'
      ]
    };
  }
}
