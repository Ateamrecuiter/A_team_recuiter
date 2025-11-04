"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Signal {
  id: number;
  symbol: string;
  name: string;
  signal: "BUY" | "SELL" | "HOLD";
  confidence: number;
  currentPrice: number;
  targetPrice: number;
  stopLoss: number;
  timeframe: string;
  reason: string;
  riskLevel: "Low" | "Medium" | "High";
}

export default function AISignals() {
  const [signals, setSignals] = useState<Signal[]>([
    {
      id: 1,
      symbol: "BTC",
      name: "Bitcoin",
      signal: "BUY",
      confidence: 87,
      currentPrice: 67234.50,
      targetPrice: 72000,
      stopLoss: 65000,
      timeframe: "3-5 days",
      reason: "Strong bullish momentum detected. RSI oversold recovery with volume confirmation.",
      riskLevel: "Low"
    },
    {
      id: 2,
      symbol: "ETH",
      name: "Ethereum",
      signal: "HOLD",
      confidence: 72,
      currentPrice: 3456.78,
      targetPrice: 3600,
      stopLoss: 3300,
      timeframe: "2-4 days",
      reason: "Consolidation phase. Wait for breakout confirmation above $3,500 resistance.",
      riskLevel: "Medium"
    },
    {
      id: 3,
      symbol: "SOL",
      name: "Solana",
      signal: "BUY",
      confidence: 91,
      currentPrice: 178.90,
      targetPrice: 195,
      stopLoss: 172,
      timeframe: "1-3 days",
      reason: "Breakout from ascending triangle pattern. Strong institutional buying detected.",
      riskLevel: "Low"
    },
    {
      id: 4,
      symbol: "BNB",
      name: "Binance Coin",
      signal: "SELL",
      confidence: 78,
      currentPrice: 589.23,
      targetPrice: 560,
      stopLoss: 600,
      timeframe: "2-3 days",
      reason: "Overbought conditions. Bearish divergence on 4H chart with declining volume.",
      riskLevel: "Medium"
    },
    {
      id: 5,
      symbol: "XRP",
      name: "Ripple",
      signal: "HOLD",
      confidence: 65,
      currentPrice: 0.6234,
      targetPrice: 0.65,
      stopLoss: 0.60,
      timeframe: "5-7 days",
      reason: "Mixed signals. Awaiting regulatory clarity and volume increase.",
      riskLevel: "High"
    },
  ]);

  const [selectedSignal, setSelectedSignal] = useState<Signal | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSignals(prev => prev.map(signal => ({
        ...signal,
        currentPrice: signal.currentPrice * (1 + (Math.random() - 0.5) * 0.002),
        confidence: Math.min(99, Math.max(60, signal.confidence + (Math.random() - 0.5) * 2)),
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">AI</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">CryptoAI Pro</h1>
                <p className="text-xs text-slate-400">AI-Powered Trading Platform</p>
              </div>
            </div>
            <nav className="hidden md:flex gap-6">
              <Link href="/" className="text-slate-300 hover:text-blue-400 transition-colors">
                Home
              </Link>
              <Link href="/ai-signals" className="text-white font-medium hover:text-blue-400 transition-colors">
                AI Signals
              </Link>
              <Link href="/futures" className="text-slate-300 hover:text-blue-400 transition-colors">
                Futures
              </Link>
              <Link href="/options" className="text-slate-300 hover:text-blue-400 transition-colors">
                Options
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">AI Trading Signals</h1>
          <p className="text-slate-400 text-lg">Real-time AI-powered trading recommendations with risk management</p>
        </div>

        {/* AI Status Banner */}
        <div className="mb-8 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <div className="font-bold text-xl mb-1">AI Engine Active</div>
                <div className="text-green-100 text-sm">Analyzing 50+ indicators across 5 cryptocurrencies</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">95.2%</div>
              <div className="text-sm text-green-100">Accuracy Rate</div>
            </div>
          </div>
        </div>

        {/* Signals Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {signals.map((signal) => (
            <div
              key={signal.id}
              className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-slate-600 transition-all cursor-pointer"
              onClick={() => setSelectedSignal(signal)}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white font-bold">{signal.symbol.slice(0, 2)}</span>
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">{signal.name}</div>
                    <div className="text-slate-400 text-sm">{signal.symbol}</div>
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-lg font-bold text-lg ${
                  signal.signal === 'BUY' ? 'bg-green-500/20 text-green-400' :
                  signal.signal === 'SELL' ? 'bg-red-500/20 text-red-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {signal.signal}
                </div>
              </div>

              {/* Confidence Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">AI Confidence</span>
                  <span className="text-white font-bold">{signal.confidence.toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      signal.confidence >= 80 ? 'bg-green-500' :
                      signal.confidence >= 70 ? 'bg-yellow-500' :
                      'bg-orange-500'
                    }`}
                    style={{ width: `${signal.confidence}%` }}
                  />
                </div>
              </div>

              {/* Price Info */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <div className="text-slate-400 text-xs mb-1">Current</div>
                  <div className="text-white font-semibold text-sm">${signal.currentPrice.toFixed(2)}</div>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <div className="text-slate-400 text-xs mb-1">Target</div>
                  <div className="text-green-400 font-semibold text-sm">${signal.targetPrice.toFixed(2)}</div>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <div className="text-slate-400 text-xs mb-1">Stop Loss</div>
                  <div className="text-red-400 font-semibold text-sm">${signal.stopLoss.toFixed(2)}</div>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Timeframe:</span>
                  <span className="text-white font-medium">{signal.timeframe}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Risk Level:</span>
                  <span className={`font-medium ${
                    signal.riskLevel === 'Low' ? 'text-green-400' :
                    signal.riskLevel === 'Medium' ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {signal.riskLevel}
                  </span>
                </div>
              </div>

              {/* Reason */}
              <div className="bg-slate-900/50 rounded-lg p-3">
                <div className="text-slate-400 text-xs mb-1">AI Analysis</div>
                <div className="text-slate-300 text-sm leading-relaxed">{signal.reason}</div>
              </div>

              {/* Potential Profit */}
              <div className="mt-4 pt-4 border-t border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-sm">Potential Profit:</span>
                  <span className="text-green-400 font-bold">
                    +{(((signal.targetPrice - signal.currentPrice) / signal.currentPrice) * 100).toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Risk Management Tips */}
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
          <h2 className="text-2xl font-bold text-white mb-4">🛡️ AI Risk Management Tips</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-900/50 rounded-lg p-4">
              <div className="text-green-400 font-semibold mb-2">✓ Always Use Stop Loss</div>
              <div className="text-slate-400 text-sm">
                Our AI calculates optimal stop-loss levels to protect your capital. Never trade without one.
              </div>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-4">
              <div className="text-green-400 font-semibold mb-2">✓ Position Sizing</div>
              <div className="text-slate-400 text-sm">
                Risk only 1-2% of your portfolio per trade. AI signals work best with proper risk management.
              </div>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-4">
              <div className="text-green-400 font-semibold mb-2">✓ Diversification</div>
              <div className="text-slate-400 text-sm">
                Don't put all capital in one signal. Spread risk across multiple AI-recommended trades.
              </div>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-4">
              <div className="text-green-400 font-semibold mb-2">✓ Monitor Confidence</div>
              <div className="text-slate-400 text-sm">
                Higher confidence signals (85%+) have better success rates. Start with those if you're new.
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-slate-400 text-sm">
            <p className="mb-2">⚠️ AI signals are predictions, not guarantees. Always do your own research.</p>
            <p>© 2025 CryptoAI Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
