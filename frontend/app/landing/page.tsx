'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const [showDemo, setShowDemo] = useState(false);
  const router = useRouter();

  const handleGetStarted = () => {
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="p-6">
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="text-2xl font-bold text-white">
            💰 FinobaAI
          </div>
          <div className="space-x-4">
            <button className="text-gray-300 hover:text-white transition-colors">
              Hakkında
            </button>
            <button className="text-gray-300 hover:text-white transition-colors">
              İletişim
            </button>
            <button 
              onClick={handleGetStarted}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Başla
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Finansal Geleceğinizi
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {' '}AI ile Yönetin
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            FinobaAI, yapay zeka destekli öneriler ve akıllı analitik ile 
            kişisel finansmanınızı optimize etmenize yardımcı olur.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all"
            >
              🚀 Hemen Başla
            </button>
            <button 
              onClick={() => setShowDemo(!showDemo)}
              className="border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all"
            >
              📹 Demo İzle
            </button>
          </div>

          {showDemo && (
            <div className="mt-8 p-6 bg-black/30 rounded-lg border border-purple-500/30">
              <p className="text-white text-lg">
                🎥 Demo videomuz yakında burada olacak!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            🌟 Özellikler
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🤖",
                title: "AI Destekli Öneriler",
                description: "Harcama alışkanlıklarınızı analiz ederek kişiselleştirilmiş finansal öneriler sunar."
              },
              {
                icon: "📊",
                title: "Akıllı Analitik",
                description: "Gelir ve giderlerinizi görselleştirerek finansal durumunuzu net bir şekilde görün."
              },
              {
                icon: "🎯",
                title: "Hedef Takibi",
                description: "Finansal hedeflerinizi belirleyin ve gerçekleştirme sürecinizi takip edin."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border border-white/10 hover:border-purple-500/30 transition-all">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Finansal Özgürlüğe Giden Yol
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Bugün başlayın ve AI'ın gücüyle finansal hedeflerinize ulaşın.
          </p>
          <button 
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-4 rounded-lg text-xl font-semibold transition-all"
          >
            💫 Şimdi Başla
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 FinobaAI. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  );
}
