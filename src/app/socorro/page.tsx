'use client';

import { useState } from 'react';
import Navbar from '@/components/custom/navbar';
import { AlertCircle, Phone, Video, FileText } from 'lucide-react';
import { EMERGENCY_TIPS } from '@/lib/constants';

export default function SocorroPage() {
  const [selectedTip, setSelectedTip] = useState<string | null>(null);

  const urgentTips = EMERGENCY_TIPS.filter(tip => tip.category === 'urgente');
  const commonTips = EMERGENCY_TIPS.filter(tip => tip.category === 'comum');
  const doubtTips = EMERGENCY_TIPS.filter(tip => tip.category === 'duvida');

  const tip = selectedTip ? EMERGENCY_TIPS.find(t => t.id === selectedTip) : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-32 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-red-100 px-4 py-2 rounded-full mb-4">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-red-600">Socorro Rápido</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Ajuda Emergencial
            </h1>
            <p className="text-lg text-gray-600">
              Dicas rápidas para momentos de dúvida e ansiedade
            </p>
          </div>

          {!selectedTip ? (
            <>
              {/* Emergency Contacts */}
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-6 md:p-8 shadow-lg border-2 border-red-200 mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Phone className="w-6 h-6 mr-2 text-red-600" />
                  Emergências Médicas
                </h2>
                <div className="space-y-3">
                  <div className="bg-white rounded-xl p-4 shadow-md">
                    <p className="text-sm text-gray-600 mb-1">SAMU - Emergência</p>
                    <a href="tel:192" className="text-2xl font-bold text-red-600 hover:text-red-700">
                      192
                    </a>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-md">
                    <p className="text-sm text-gray-600 mb-1">Bombeiros</p>
                    <a href="tel:193" className="text-2xl font-bold text-red-600 hover:text-red-700">
                      193
                    </a>
                  </div>
                  <p className="text-sm text-gray-700 mt-4 p-4 bg-white/80 rounded-xl">
                    ⚠️ <strong>Em caso de emergência real</strong>, não hesite em ligar para os serviços de emergência 
                    ou levar seu bebê ao hospital mais próximo.
                  </p>
                </div>
              </div>

              {/* Urgent Tips */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="text-red-500 mr-2">🚨</span>
                  Situações Urgentes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {urgentTips.map((tip) => (
                    <div
                      key={tip.id}
                      onClick={() => setSelectedTip(tip.id)}
                      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer group hover:scale-105 border-2 border-red-100"
                    >
                      <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors">
                        {tip.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {tip.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Tips */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="text-orange-500 mr-2">💡</span>
                  Situações Comuns
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {commonTips.map((tip) => (
                    <div
                      key={tip.id}
                      onClick={() => setSelectedTip(tip.id)}
                      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer group hover:scale-105"
                    >
                      <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                        {tip.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {tip.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Doubt Tips */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="text-blue-500 mr-2">❓</span>
                  Dúvidas Frequentes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {doubtTips.map((tip) => (
                    <div
                      key={tip.id}
                      onClick={() => setSelectedTip(tip.id)}
                      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer group hover:scale-105"
                    >
                      <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {tip.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {tip.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Tip Detail View */
            <div>
              <button
                onClick={() => setSelectedTip(null)}
                className="mb-6 flex items-center space-x-2 text-red-600 hover:text-red-700 font-semibold"
              >
                <span>←</span>
                <span>Voltar</span>
              </button>

              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
                <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full mb-6 ${
                  tip?.category === 'urgente' ? 'bg-red-100 text-red-600' :
                  tip?.category === 'comum' ? 'bg-orange-100 text-orange-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm font-semibold">
                    {tip?.category === 'urgente' ? 'Urgente' :
                     tip?.category === 'comum' ? 'Comum' : 'Dúvida'}
                  </span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  {tip?.title}
                </h1>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-6">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {tip?.description}
                  </p>
                </div>

                {tip?.videoUrl && (
                  <div className="mb-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 text-center">
                    <Video className="w-16 h-16 mx-auto mb-4 text-blue-600" />
                    <p className="text-gray-700 font-semibold mb-4">Vídeo explicativo disponível</p>
                    <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all">
                      Assistir Vídeo
                    </button>
                  </div>
                )}

                <div className="bg-purple-50 rounded-2xl p-6 border-2 border-purple-200">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-purple-600" />
                    Passos Detalhados
                  </h3>
                  <ol className="space-y-3 text-gray-700">
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        1
                      </span>
                      <span>Mantenha a calma e respire fundo</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        2
                      </span>
                      <span>Siga as orientações acima</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        3
                      </span>
                      <span>Se não melhorar em 15-20 minutos, consulte o pediatra</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        4
                      </span>
                      <span>Anote o que aconteceu para relatar ao médico</span>
                    </li>
                  </ol>
                </div>

                <div className="mt-6 p-4 bg-red-50 rounded-xl border-2 border-red-200">
                  <p className="text-sm text-red-800 text-center">
                    ⚠️ <strong>Importante:</strong> Estas são orientações gerais. Em caso de dúvida ou emergência, 
                    sempre consulte um profissional de saúde.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
