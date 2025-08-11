from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import joblib
import asyncio
import logging

# FastAPI app
app = FastAPI(
    title="FinobaAI - Financial AI Engine",
    description="AI-powered financial analysis and prediction engine",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class StockPredictionRequest(BaseModel):
    symbol: str
    historical_data: List[Dict]
    timeframe: int = 30  # days

class PortfolioOptimizationRequest(BaseModel):
    holdings: Dict[str, float]
    risk_tolerance: float
    investment_horizon: int

class SentimentAnalysisRequest(BaseModel):
    text_data: List[str]
    symbols: List[str]

class RiskAssessmentRequest(BaseModel):
    portfolio: Dict[str, float]
    user_profile: Dict[str, any]

# AI Models (simulated - gerçek projede ML modelleri yüklenecek)
class AIModelManager:
    def __init__(self):
        self.models = {
            'stock_predictor': None,
            'sentiment_analyzer': None,
            'risk_assessor': None,
            'portfolio_optimizer': None
        }
        self.load_models()
    
    def load_models(self):
        """AI modellerini yükle (simüle edilmiş)"""
        logging.info("Loading AI models...")
        # Gerçek projede burada eğitilmiş modeller yüklenecek
        self.models['stock_predictor'] = 'mock_stock_model'
        self.models['sentiment_analyzer'] = 'mock_sentiment_model'
        self.models['risk_assessor'] = 'mock_risk_model'
        self.models['portfolio_optimizer'] = 'mock_portfolio_model'
        logging.info("AI models loaded successfully")

# Global model manager
model_manager = AIModelManager()

@app.get("/")
async def root():
    return {
        "message": "FinobaAI Engine is running",
        "version": "1.0.0",
        "status": "active",
        "models_loaded": len([m for m in model_manager.models.values() if m is not None])
    }

@app.post("/predict/stock-price")
async def predict_stock_price(request: StockPredictionRequest):
    """Hisse senedi fiyat tahmini"""
    try:
        # Simüle edilmiş AI tahmin algoritması
        symbol = request.symbol
        historical_data = request.historical_data
        
        if not historical_data:
            raise HTTPException(status_code=400, detail="Historical data required")
        
        # Mock prediction algorithm
        current_price = historical_data[-1].get('close', 100)
        
        # Simulated technical indicators
        sma_20 = current_price * (0.98 + np.random.random() * 0.04)
        rsi = 30 + np.random.random() * 40
        macd = np.random.random() - 0.5
        
        # AI confidence based on technical indicators
        confidence = 0.75 + (rsi - 50) / 200 + macd / 10
        confidence = max(0.6, min(0.95, confidence))
        
        # Price prediction
        trend_factor = 1 + (rsi - 50) / 500 + macd / 50
        predicted_price = current_price * trend_factor
        
        # Generate prediction for next N days
        predictions = []
        price = current_price
        for i in range(1, request.timeframe + 1):
            volatility = 0.02 * np.random.randn()
            trend = 0.001 * (rsi - 50) / 10
            price = price * (1 + trend + volatility)
            
            predictions.append({
                "date": (datetime.now() + timedelta(days=i)).isoformat(),
                "predicted_price": round(price, 2),
                "confidence": round(confidence - (i * 0.01), 2)
            })
        
        return {
            "symbol": symbol,
            "current_price": current_price,
            "predicted_price": round(predicted_price, 2),
            "confidence": round(confidence, 2),
            "timeframe_days": request.timeframe,
            "technical_indicators": {
                "sma_20": round(sma_20, 2),
                "rsi": round(rsi, 1),
                "macd": round(macd, 3)
            },
            "predictions": predictions,
            "recommendation": "AL" if predicted_price > current_price * 1.05 else "TUT" if predicted_price > current_price * 0.95 else "SAT"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.post("/analyze/sentiment")
async def analyze_sentiment(request: SentimentAnalysisRequest):
    """Piyasa duyarlılığı analizi"""
    try:
        text_data = request.text_data
        symbols = request.symbols
        
        # Simulated sentiment analysis
        sentiments = []
        overall_sentiment = 0
        
        for text in text_data:
            # Mock sentiment scoring
            positive_words = ['yükseliş', 'kazanç', 'büyüme', 'pozitif', 'artış', 'güçlü']
            negative_words = ['düşüş', 'zarar', 'risk', 'negatif', 'azalış', 'zayıf']
            
            text_lower = text.lower()
            positive_score = sum(1 for word in positive_words if word in text_lower)
            negative_score = sum(1 for word in negative_words if word in text_lower)
            
            if positive_score > negative_score:
                sentiment = 'positive'
                score = 0.6 + (positive_score - negative_score) * 0.1
            elif negative_score > positive_score:
                sentiment = 'negative'
                score = 0.4 - (negative_score - positive_score) * 0.1
            else:
                sentiment = 'neutral'
                score = 0.5
            
            sentiments.append({
                "text": text[:100] + "..." if len(text) > 100 else text,
                "sentiment": sentiment,
                "score": round(max(0, min(1, score)), 2)
            })
            
            overall_sentiment += score
        
        overall_sentiment = overall_sentiment / len(text_data) if text_data else 0.5
        
        # Symbol-specific sentiment
        symbol_sentiments = {}
        for symbol in symbols:
            # Mock symbol-specific sentiment
            symbol_sentiment = 0.4 + np.random.random() * 0.4
            symbol_sentiments[symbol] = {
                "sentiment_score": round(symbol_sentiment, 2),
                "classification": "positive" if symbol_sentiment > 0.6 else "negative" if symbol_sentiment < 0.4 else "neutral",
                "confidence": round(0.7 + np.random.random() * 0.2, 2)
            }
        
        return {
            "overall_sentiment": round(overall_sentiment, 2),
            "classification": "positive" if overall_sentiment > 0.6 else "negative" if overall_sentiment < 0.4 else "neutral",
            "individual_sentiments": sentiments,
            "symbol_sentiments": symbol_sentiments,
            "analysis_timestamp": datetime.now().isoformat(),
            "confidence": round(0.8 + np.random.random() * 0.15, 2)
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Sentiment analysis error: {str(e)}")

@app.post("/optimize/portfolio")
async def optimize_portfolio(request: PortfolioOptimizationRequest):
    """Portföy optimizasyonu"""
    try:
        holdings = request.holdings
        risk_tolerance = request.risk_tolerance
        investment_horizon = request.investment_horizon
        
        # Simulated Modern Portfolio Theory optimization
        assets = list(holdings.keys())
        current_weights = np.array(list(holdings.values()))
        current_weights = current_weights / current_weights.sum()  # Normalize
        
        # Mock expected returns and risks
        expected_returns = {}
        risks = {}
        correlations = {}
        
        for asset in assets:
            # Simulated expected annual returns
            expected_returns[asset] = 0.08 + np.random.random() * 0.15
            # Simulated annual volatility
            risks[asset] = 0.15 + np.random.random() * 0.25
            
            # Simulated correlations with other assets
            correlations[asset] = {}
            for other_asset in assets:
                if asset == other_asset:
                    correlations[asset][other_asset] = 1.0
                else:
                    correlations[asset][other_asset] = 0.3 + np.random.random() * 0.4
        
        # Risk tolerance based optimization
        if risk_tolerance < 3:  # Conservative
            # Favor lower risk assets
            optimized_weights = current_weights * 0.7  # Reduce risky positions
            # Add bonds/stable assets (simulated)
            bond_weight = 0.3
        elif risk_tolerance > 7:  # Aggressive
            # Favor higher return assets
            optimized_weights = current_weights * 1.2  # Increase positions
            bond_weight = 0.1
        else:  # Moderate
            optimized_weights = current_weights
            bond_weight = 0.2
        
        # Normalize weights
        optimized_weights = optimized_weights / optimized_weights.sum() * (1 - bond_weight)
        
        # Calculate portfolio metrics
        portfolio_return = sum(optimized_weights[i] * expected_returns[assets[i]] for i in range(len(assets)))
        portfolio_risk = np.sqrt(sum(optimized_weights[i]**2 * risks[assets[i]]**2 for i in range(len(assets))))
        sharpe_ratio = portfolio_return / portfolio_risk if portfolio_risk > 0 else 0
        
        # Generate recommendations
        recommendations = []
        for i, asset in enumerate(assets):
            weight_change = optimized_weights[i] - current_weights[i]
            if abs(weight_change) > 0.05:  # 5% threshold
                action = "artırın" if weight_change > 0 else "azaltın"
                recommendations.append(f"{asset} pozisyonunu %{abs(weight_change)*100:.1f} {action}")
        
        if risk_tolerance < 5:
            recommendations.append("Risk toleransınız düşük, sabit getirili yatırımları değerlendirin")
        
        return {
            "current_allocation": {assets[i]: float(current_weights[i]) for i in range(len(assets))},
            "optimized_allocation": {assets[i]: float(optimized_weights[i]) for i in range(len(assets))},
            "portfolio_metrics": {
                "expected_return": round(portfolio_return, 3),
                "portfolio_risk": round(portfolio_risk, 3),
                "sharpe_ratio": round(sharpe_ratio, 2),
                "diversification_score": round(1 - max(optimized_weights), 2)
            },
            "risk_assessment": {
                "risk_level": "düşük" if portfolio_risk < 0.15 else "yüksek" if portfolio_risk > 0.25 else "orta",
                "risk_tolerance_match": abs(risk_tolerance - 5) < 2
            },
            "recommendations": recommendations,
            "optimization_timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Portfolio optimization error: {str(e)}")

@app.post("/assess/risk")
async def assess_risk(request: RiskAssessmentRequest):
    """Risk değerlendirmesi"""
    try:
        portfolio = request.portfolio
        user_profile = request.user_profile
        
        # Portfolio risk calculation
        total_value = sum(portfolio.values())
        weights = {asset: value/total_value for asset, value in portfolio.items()}
        
        # Simulated risk metrics
        asset_risks = {
            'THYAO': 0.28,
            'GARAN': 0.22,
            'BIMAS': 0.19,
            'AKBNK': 0.21,
            'BTC': 0.65,
            'ETH': 0.58
        }
        
        # Calculate portfolio risk
        portfolio_volatility = 0
        for asset, weight in weights.items():
            asset_vol = asset_risks.get(asset, 0.25)
            portfolio_volatility += weight * asset_vol
        
        # Diversification score
        diversification = 1 - max(weights.values()) if weights else 0
        
        # Age-based risk tolerance
        age = user_profile.get('age', 35)
        max_equity_ratio = (100 - age) / 100
        current_equity_ratio = sum(weights.get(asset, 0) for asset in ['THYAO', 'GARAN', 'BIMAS', 'AKBNK'])
        
        # Risk score calculation (1-10)
        risk_score = 5  # Base score
        risk_score += (portfolio_volatility - 0.25) * 10  # Volatility adjustment
        risk_score -= diversification * 2  # Diversification bonus
        if current_equity_ratio > max_equity_ratio:
            risk_score += 1
        
        risk_score = max(1, min(10, risk_score))
        
        # Risk recommendations
        recommendations = []
        if portfolio_volatility > 0.3:
            recommendations.append("Portföy volatilitesi yüksek, daha istikrarlı varlıklar ekleyin")
        if diversification < 0.7:
            recommendations.append("Portföy çeşitlendirmesi yetersiz, farklı sektörlerden yatırım yapın")
        if current_equity_ratio > max_equity_ratio:
            recommendations.append(f"Yaşınıza göre hisse ağırlığı fazla (%{current_equity_ratio*100:.1f})")
        
        return {
            "overall_risk_score": round(risk_score, 1),
            "risk_level": "düşük" if risk_score < 4 else "yüksek" if risk_score > 7 else "orta",
            "portfolio_metrics": {
                "volatility": round(portfolio_volatility, 3),
                "diversification_score": round(diversification, 2),
                "equity_ratio": round(current_equity_ratio, 2),
                "recommended_equity_ratio": round(max_equity_ratio, 2)
            },
            "risk_breakdown": {
                asset: {
                    "weight": round(weight, 3),
                    "individual_risk": asset_risks.get(asset, 0.25),
                    "contribution_to_portfolio_risk": round(weight * asset_risks.get(asset, 0.25), 3)
                } for asset, weight in weights.items()
            },
            "recommendations": recommendations,
            "assessment_timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Risk assessment error: {str(e)}")

@app.get("/models/status")
async def get_model_status():
    """AI model durumları"""
    return {
        "models": {
            name: {
                "status": "active" if model is not None else "inactive",
                "last_update": datetime.now().isoformat(),
                "version": "1.0.0"
            } for name, model in model_manager.models.items()
        },
        "total_models": len(model_manager.models),
        "active_models": len([m for m in model_manager.models.values() if m is not None]),
        "system_status": "healthy"
    }

@app.post("/retrain/model")
async def retrain_model(model_name: str):
    """Model yeniden eğitimi (simüle edilmiş)"""
    if model_name not in model_manager.models:
        raise HTTPException(status_code=404, detail="Model not found")
    
    # Simulated retraining process
    await asyncio.sleep(2)  # Simulate training time
    
    return {
        "model_name": model_name,
        "status": "retrained",
        "performance_improvement": round(np.random.random() * 0.1, 3),
        "retrain_timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
