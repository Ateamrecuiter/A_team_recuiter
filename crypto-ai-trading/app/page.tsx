"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface CryptoData {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume: string;
  marketCap: string;
}

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  sentiment: "bullish" | "bearish" | "neutral";
  time: string;
}

export default function Home() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([
    { symbol: "BTC", name: "Bitcoin", price: 67234.50, change24h: 2.34, volume: "$28.5B", marketCap: "$1.31T" },
    { symbol: "ETH", name: "Ethereum", price: 3456.78, change24h: -1.23, volume: "$15.2B", marketCap: "$415.6B" },
    { symbol: "BNB", name: "Binance Coin", price: 589.23, change24h: 3.45, volume: "$2.1B", marketCap: "$88.4B" },
    { symbol: "SOL", name: "Solana", price: 178.90, change24h: 5.67, volume: "$3.8B", marketCap: "$82.1B" },
    { symbol: "XRP", name: "Ripple", price: 0.6234, change24h: -0.89, volume: "$1.9B", marketCap: "$35.2B" },
  ]);

  const [news, setNews] = useState<NewsItem[]>([
    {
      id: 1,
      title: "Bitcoin Breaks $67K Resistance - AI Predicts Further Upside",
      summary: "Our AI model detects strong bullish momentum with 87% confidence for continued growth.",
      sentiment: "bullish",
      time: "2 hours ago"
    },
    {
      id: 2,
      title: "Ethereum Options Volume Surges 340% - Major Move Expected",
      summary: "AI analysis shows unusual options activity suggesting significant price movement within 48 hours.",
      sentiment: "neutral",
      time: "4 hours ago"
    },
    {
      id: 3,
      title: "Solana Futures Open Interest Hits All-Time High",
      summary: "AI risk indicators suggest caution as leverage ratios reach extreme levels.",
      sentiment: "bearish",
      time: "6 hours ago"
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCryptoData(prev => prev.map(crypto => ({
        ...crypto,
        price: crypto.price * (1 + (Math.random() - 0.5) * 0.002),
        change24h: crypto.change24h + (Math.random() - 0.5) * 0.1,
      })));
    }, 3000);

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
              <Link href="/" className="text-white font-medium hover:text-blue-400 transition-colors">
                Home
              </Link>
              <Link href="/ai-signals" className="text-slate-300 hover:text-blue-400 transition-colors">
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

      {/* Price Ticker */}
      <div className="bg-slate-800/50 border-b border-slate-700 overflow-hidden">
        <div className="container mx-auto px-4 py-3">
          <div className="flex gap-8 overflow-x-auto scrollbar-hide">
            {cryptoData.map((crypto) => (
              <div key={crypto.symbol} className="flex items-center gap-3 min-w-fit">
                <span className="text-slate-400 font-medium">{crypto.symbol}</span>
                <span className="text-white font-semibold">${crypto.price.toFixed(2)}</span>
                <span className={`text-sm font-medium ${crypto.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h.toFixed(2)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* AI Market Sentiment */}
        <div className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">AI Market Sentiment</h2>
              <p className="text-blue-100">Real-time AI analysis of market conditions</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">78%</div>
              <div className="text-sm text-blue-100">Bullish Confidence</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-sm text-blue-100 mb-1">Risk Level</div>
              <div className="text-xl font-bold">Low</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-sm text-blue-100 mb-1">Volatility</div>
              <div className="text-xl font-bold">Medium</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-sm text-blue-100 mb-1">Trend</div>
              <div className="text-xl font-bold">Upward</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Market Overview */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-6">Market Overview</h2>
              <div className="space-y-4">
                {cryptoData.map((crypto) => (
                  <div key={crypto.symbol} className="bg-slate-900/50 rounded-xl p-4 hover:bg-slate-900/70 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                          <span className="text-white font-bold text-sm">{crypto.symbol.slice(0, 2)}</span>
                        </div>
                        <div>
                          <div className="text-white font-semibold">{crypto.name}</div>
                          <div className="text-slate-400 text-sm">{crypto.symbol}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-bold text-lg">${crypto.price.toFixed(2)}</div>
                        <div className={`text-sm font-medium ${crypto.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-slate-700">
                      <div>
                        <div className="text-slate-400 text-xs mb-1">Volume 24h</div>
                        <div className="text-white text-sm font-medium">{crypto.volume}</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs mb-1">Market Cap</div>
                        <div className="text-white text-sm font-medium">{crypto.marketCap}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-4">
              <Link href="/ai-signals" className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 hover:from-green-500 hover:to-green-600 transition-all">
                <div className="text-white">
                  <div className="text-3xl mb-2">🤖</div>
                  <div className="font-bold text-lg mb-1">AI Signals</div>
                  <div className="text-sm text-green-100">Get AI-powered trading signals</div>
                </div>
              </Link>
              <Link href="/futures" className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 hover:from-blue-500 hover:to-blue-600 transition-all">
                <div className="text-white">
                  <div className="text-3xl mb-2">📈</div>
                  <div className="font-bold text-lg mb-1">Futures</div>
                  <div className="text-sm text-blue-100">Trade futures with AI insights</div>
                </div>
              </Link>
              <Link href="/options" className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 hover:from-purple-500 hover:to-purple-600 transition-all">
                <div className="text-white">
                  <div className="text-3xl mb-2">⚡</div>
                  <div className="font-bold text-lg mb-1">Options</div>
                  <div className="text-sm text-purple-100">Options trading strategies</div>
                </div>
              </Link>
            </div>
          </div>

          {/* News & Predictions */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
              <h2 className="text-xl font-bold text-white mb-4">AI News & Predictions</h2>
              <div className="space-y-4">
                {news.map((item) => (
                  <div key={item.id} className="bg-slate-900/50 rounded-lg p-4 hover:bg-slate-900/70 transition-colors">
                    <div className="flex items-start gap-2 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.sentiment === 'bullish' ? 'bg-green-500/20 text-green-400' :
                        item.sentiment === 'bearish' ? 'bg-red-500/20 text-red-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {item.sentiment.toUpperCase()}
                      </span>
                      <span className="text-slate-500 text-xs">{item.time}</span>
                    </div>
                    <h3 className="text-white font-semibold text-sm mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Risk Alert */}
            <div className="bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">⚠️</span>
                <h3 className="font-bold text-lg">AI Risk Alert</h3>
              </div>
              <p className="text-sm text-amber-50 mb-4">
                Our AI has detected increased volatility in the next 24 hours. Consider using stop-loss orders.
              </p>
              <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-xs text-amber-100 mb-1">Recommended Action</div>
                <div className="text-sm font-semibold">Reduce leverage & set protective stops</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-slate-400 text-sm">
            <p className="mb-2">⚠️ Trading cryptocurrencies carries risk. AI predictions are for informational purposes only.</p>
            <p>© 2025 CryptoAI Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
