'use client';

import { useState } from 'react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Genel Bakış', icon: '📊' },
    { id: 'expenses', label: 'Giderler', icon: '💸' },
    { id: 'income', label: 'Gelirler', icon: '💰' },
    { id: 'savings', label: 'Tasarruf', icon: '🏦' },
    { id: 'goals', label: 'Hedefler', icon: '🎯' },
    { id: 'ai-insights', label: 'AI Öneriler', icon: '🤖' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Financial Cards */}
              <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-300 text-sm">Toplam Bakiye</h3>
                  <span className="text-2xl">💰</span>
                </div>
                <p className="text-2xl font-bold text-white">₺45,230</p>
                <p className="text-green-400 text-sm">+12% bu ay</p>
              </div>

              <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-300 text-sm">Bu Ay Harcama</h3>
                  <span className="text-2xl">💸</span>
                </div>
                <p className="text-2xl font-bold text-white">₺8,640</p>
                <p className="text-red-400 text-sm">+5% geçen aya göre</p>
              </div>

              <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-300 text-sm">Tasarruf</h3>
                  <span className="text-2xl">🏦</span>
                </div>
                <p className="text-2xl font-bold text-white">₺12,450</p>
                <p className="text-green-400 text-sm">Hedefin %75'i</p>
              </div>

              <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-300 text-sm">Aylık Gelir</h3>
                  <span className="text-2xl">📈</span>
                </div>
                <p className="text-2xl font-bold text-white">₺25,000</p>
                <p className="text-blue-400 text-sm">Sabit gelir</p>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white/5 p-6 rounded-lg border border-white/10">
              <h3 className="text-xl font-semibold text-white mb-4">Son İşlemler</h3>
              <div className="space-y-3">
                {[
                  { name: 'Market Alışverişi', amount: '-₺245', date: 'Bugün', icon: '🛒' },
                  { name: 'Elektrik Faturası', amount: '-₺320', date: 'Dün', icon: '⚡' },
                  { name: 'Maaş Ödemesi', amount: '+₺25,000', date: '2 gün önce', icon: '💰' },
                  { name: 'Netflix Abonelik', amount: '-₺54', date: '3 gün önce', icon: '📺' }
                ].map((transaction, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{transaction.icon}</span>
                      <div>
                        <p className="text-white font-medium">{transaction.name}</p>
                        <p className="text-gray-400 text-sm">{transaction.date}</p>
                      </div>
                    </div>
                    <span className={`font-semibold ${transaction.amount.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                      {transaction.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'ai-insights':
        return (
          <div className="space-y-6">
            <div className="bg-white/5 p-6 rounded-lg border border-white/10">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <span className="mr-3">🤖</span>
                AI Finansal Öneriler
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                  <h4 className="text-blue-400 font-medium mb-2">💡 Tasarruf Önerisi</h4>
                  <p className="text-gray-300">
                    Bu ay market harcamalarınız %15 arttı. Haftalık alışveriş planı yaparak ₺300 tasarruf edebilirsiniz.
                  </p>
                </div>
                <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                  <h4 className="text-green-400 font-medium mb-2">📈 Yatırım Fırsatı</h4>
                  <p className="text-gray-300">
                    Mevcut tasarruf oranınız ideal seviyede. ₺5,000'lik bir yatırım fonu değerlendirmelisiniz.
                  </p>
                </div>
                <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
                  <h4 className="text-purple-400 font-medium mb-2">🎯 Hedef Güncellemesi</h4>
                  <p className="text-gray-300">
                    Tatil hedefinize ulaşmak için aylık ₺500 daha tasarruf etmeniz yeterli!
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-white/5 p-12 rounded-lg border border-white/10 text-center">
            <h3 className="text-xl text-white mb-4">Bu bölüm yakında eklenecek!</h3>
            <p className="text-gray-400">🚧 Geliştirme devam ediyor...</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto p-6">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            💰 FinobaAI Dashboard
          </h1>
          <p className="text-gray-300">
            Hoş geldiniz! İşte finansal durumunuzun özeti.
          </p>
        </header>

        {/* Navigation Tabs */}
        <nav className="mb-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Main Content */}
        <main>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
