import { Module } from '@nestjs/common';
import { AIAnalysisService } from './ai-analysis.service';
import { MarketDataService } from './market-data.service';
import { AIController } from './ai.controller';

@Module({
  controllers: [AIController],
  providers: [AIAnalysisService, MarketDataService],
  exports: [AIAnalysisService, MarketDataService],
})
export class AICoreModule {}
