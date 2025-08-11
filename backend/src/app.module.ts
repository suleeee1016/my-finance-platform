import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AICoreModule } from './modules/ai-core/ai-core.module';
import { FinancialHealthController } from './modules/financial-health/financial-health.controller';
import { FinancialHealthService } from './modules/financial-health/financial-health.service';
import { CreditDebtController } from './modules/credit-debt/credit-debt.controller';
import { CreditDebtService } from './modules/credit-debt/credit-debt.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AICoreModule,
  ],
  controllers: [
    AppController,
    FinancialHealthController,
    CreditDebtController,
  ],
  providers: [
    AppService,
    FinancialHealthService,
    CreditDebtService,
  ],
})
export class AppModule {}
