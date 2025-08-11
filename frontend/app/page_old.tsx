'use client';

import { useState } from 'react';

export default function Home() {
  const [selectedTab, setSelectedTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      {/* Animated background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-emerald-500/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gradient-to-l from-cyan-500/20 to-transparent rounded-full blur-3xl"></div>
      </div>
      
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-emerald-400 to-cyan-400 p-3 rounded-xl shadow-lg">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 9.54 9 11 5.16-1.46 9-5.45 9-11V7l-10-5z M12 4.15L20 8.13v8.37c0 4.17-2.84 7.21-8 8.5-5.16-1.29-8-4.33-8-8.5V8.13L12 4.15z M8 10v4h8v-4H8z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  FinansAI Pro
                </h1>
                <p className="text-xs text-gray-400 font-medium">Yapay Zeka Destekli Yatırım Platformu</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-2">
              {[
                { id: 'dashboard', label: '🏠 Ana Panel', icon: '📊' },
                { id: 'portfolio', label: '💼 Portföy', icon: '📈' },
                { id: 'trading', label: '⚡ İşlemler', icon: '💱' },
                { id: 'analysis', label: '📊 Analiz', icon: '🔍' },
                { id: 'ai-advisor', label: '🤖 AI Danışman', icon: '✨' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    selectedTab === tab.id
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
                      : 'text-gray-300 hover:text-white hover:bg-white/10 backdrop-blur-sm'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label.split(' ').slice(1).join(' ')}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {selectedTab === 'dashboard' && <Dashboard />}
        {selectedTab === 'portfolio' && <Portfolio />}
        {selectedTab === 'trading' && <Trading />}
        {selectedTab === 'analysis' && <Analysis />}
        {selectedTab === 'ai-advisor' && <AIAdvisor />}
      </main>
    </div>
  );
}

// Component definitions
function MarketCard({ title, value, change, positive, icon }: {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
}) {
  return (
    <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        <span className={`text-sm font-semibold px-2 py-1 rounded-full ${
          positive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {change}
        </span>
      </div>
      <h4 className="text-gray-400 text-sm font-medium">{title}</h4>
      <p className="text-white text-xl font-bold">{value}</p>
    </div>
  );
}

function SummaryCard({ title, amount, change, positive, icon, gradient }: {
  title: string;
  amount: string;
  change: string;
  positive: boolean;
  icon: string;
  gradient?: string;
}) {
  return (
    <div className={`bg-gradient-to-br ${gradient || 'from-gray-800 to-gray-900'} rounded-2xl p-6 border border-white/10 shadow-xl`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-300 text-sm font-medium mb-1">{title}</p>
          <p className="text-white text-2xl font-bold mb-2">{amount}</p>
          <p className={`text-sm font-semibold ${positive ? 'text-green-400' : 'text-red-400'}`}>
            {change}
          </p>
        </div>
        <div className="text-4xl opacity-80">{icon}</div>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black text-white mb-2">
              Hoş Geldin, Yatırımcı! 👋
            </h2>
            <p className="text-gray-300 text-lg">AI destekli finansal analiz platformına hoş geldin</p>
          </div>
          <div className="hidden lg:block">
            <div className="text-6xl animate-pulse">🚀</div>
          </div>
        </div>
      </div>
      
      {/* Market Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            📈 Piyasa Durumu 
            <span className="ml-2 px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">CANLI</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MarketCard
              title="BIST 100"
              value="9,847.32"
              change="+2.45%"
              positive={true}
              icon="🇹🇷"
            />
            <MarketCard
              title="USD/TRY"
              value="27.38"
              change="-0.12%"
              positive={false}
              icon="💱"
            />
            <MarketCard
              title="Bitcoin"
              value="$42,850"
              change="+5.67%"
              positive={true}
              icon="₿"
            />
          </div>
        </div>
        
        {/* AI Insights Panel */}
        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            🤖 AI Öneriler
          </h3>
          <div className="space-y-4">
            <div className="bg-black/20 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                <span className="text-green-400 text-sm font-semibold">SATIN AL</span>
              </div>
              <p className="text-white font-medium">THYAO</p>
              <p className="text-gray-400 text-sm">%95 güven seviyesi</p>
            </div>
            <div className="bg-black/20 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
                <span className="text-yellow-400 text-sm font-semibold">BEKLE</span>
              </div>
              <p className="text-white font-medium">GARAN</p>
              <p className="text-gray-400 text-sm">%78 güven seviyesi</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Toplam Portföy Değeri"
          amount="₺187,430.50"
          change="+12.3%"
          positive={true}
          icon="�"
          gradient="from-emerald-500 to-teal-500"
        />
        <SummaryCard
          title="Günlük Kazanç"
          amount="₺3,250.00"
          change="+5.2%"
          positive={true}
          icon="📈"
          gradient="from-blue-500 to-cyan-500"
        />
        <SummaryCard
          title="Toplam Yatırım"
          amount="₺165,000.00"
          change="Değişmez"
          positive={true}
          icon="🏦"
          gradient="from-purple-500 to-pink-500"
        />
        <SummaryCard
          title="Kar/Zarar"
          amount="₺22,430.50"
          change="+13.6%"
          positive={true}
          icon="⚡"
          gradient="from-orange-500 to-red-500"
        />
      </div>

      {/* Recent Transactions & Top Stocks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            💸 Son İşlemler
            <span className="ml-auto text-emerald-400 text-sm cursor-pointer hover:underline">Tümünü Gör</span>
          </h3>
          <div className="space-y-4">
            {[
              { desc: 'THYAO Hisse Alımı', amount: '-₺15,750.00', date: '8 Ağu 2025', type: 'buy', symbol: 'THYAO' },
              { desc: 'GARAN Temettü', amount: '+₺1,240.00', date: '7 Ağu 2025', type: 'dividend', symbol: 'GARAN' },
              { desc: 'Bitcoin Satışı', amount: '+₺8,320.50', date: '6 Ağu 2025', type: 'sell', symbol: 'BTC' },
              { desc: 'AKBNK Hisse Alımı', amount: '-₺5,600.00', date: '5 Ağu 2025', type: 'buy', symbol: 'AKBNK' },
            ].map((transaction, index) => (
              <div key={index} className="flex justify-between items-center py-3 border-b border-white/5 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    transaction.type === 'buy' ? 'bg-red-500/20 text-red-400' :
                    transaction.type === 'sell' ? 'bg-green-500/20 text-green-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {transaction.type === 'buy' ? '📉' : transaction.type === 'sell' ? '📈' : '💰'}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{transaction.desc}</p>
                    <p className="text-sm text-gray-400">{transaction.date} • {transaction.symbol}</p>
                  </div>
                </div>
                <span className={`font-bold ${
                  transaction.amount.startsWith('+') ? 'text-green-400' : 'text-red-400'
                }`}>
                  {transaction.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Stocks */}
        <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            🔥 En İyi Performans
          </h3>
          <div className="space-y-4">
            {[
              { symbol: 'THYAO', name: 'Türk Hava Yolları', price: '₺285.50', change: '+8.45%', positive: true },
              { symbol: 'BIMAS', name: 'BIM Mağazalar', price: '₺142.30', change: '+6.21%', positive: true },
              { symbol: 'KCHOL', name: 'Koç Holding', price: '₺98.75', change: '+4.67%', positive: true },
              { symbol: 'SISE', name: 'Şişe Cam', price: '₺67.20', change: '+3.89%', positive: true },
            ].map((stock, index) => (
              <div key={index} className="flex justify-between items-center py-3 border-b border-white/5 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{stock.symbol.slice(0, 2)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{stock.symbol}</p>
                    <p className="text-sm text-gray-400">{stock.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-white">{stock.price}</p>
                  <p className="text-sm text-green-400">{stock.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-4xl font-black text-white">💼 Portföy Yönetimi</h2>
        <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg">
          + Yeni Yatırım
        </button>
      </div>
      <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
        <p className="text-gray-300 text-lg">Portföy detayları burada görünecek...</p>
      </div>
    </div>
  );
}

function Trading() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-4xl font-black text-white">⚡ Hızlı İşlemler</h2>
        <div className="flex space-x-3">
          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold">
            📈 AL
          </button>
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold">
            📉 SAT
          </button>
        </div>
      </div>
      <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
        <p className="text-gray-300 text-lg">Trading arayüzü burada görünecek...</p>
      </div>
    </div>
  );
}

function Analysis() {
  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-black text-white">📊 Teknik Analiz</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-white mb-4">📈 Grafik Analizi</h3>
          <p className="text-gray-300">Grafik araçları burada görünecek...</p>
        </div>
        <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-white mb-4">🔍 İndikatörler</h3>
          <p className="text-gray-300">Teknik indikatörler burada görünecek...</p>
        </div>
      </div>
    </div>
  );
}

function AIAdvisor() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
        <h2 className="text-4xl font-black text-white mb-4">🤖 AI Finansal Danışman</h2>
        <p className="text-gray-300 text-lg">Yapay zeka destekli yatırım önerileri ve analizi</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            ✨ Günlük AI Önerileri
          </h3>
          <div className="space-y-4">
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                <span className="text-green-400 font-semibold">GÜÇLÜ SATIN AL</span>
              </div>
              <p className="text-white font-bold">THYAO - Türk Hava Yolları</p>
              <p className="text-gray-400 text-sm">AI Güven: %94 | Hedef: ₺320</p>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
                <span className="text-blue-400 font-semibold">TUT</span>
              </div>
              <p className="text-white font-bold">BIMAS - BIM Mağazaları</p>
              <p className="text-gray-400 text-sm">AI Güven: %87 | Hedef: ₺155</p>
            </div>
          </div>
        </div>
        
        <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            🧠 Piyasa Sentiment Analizi
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Genel Piyasa</span>
              <span className="text-green-400 font-semibold">%68 Pozitif</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{width: '68%'}}></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Kripto</span>
              <span className="text-yellow-400 font-semibold">%45 Nötr</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full" style={{width: '45%'}}></div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6">💬 AI Sohbet Asistanı</h3>
        <div className="bg-black/20 rounded-xl p-4 mb-4 min-h-[200px]">
          <p className="text-gray-400">AI asistanınızla sohbet edebilirsiniz...</p>
        </div>
        <div className="flex space-x-2">
          <input 
            type="text" 
            placeholder="AI'ya sorunuzu yazın..."
            className="flex-1 bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
          />
          <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold">
            Gönder
          </button>
        </div>
      </div>
    </div>
  );
}
