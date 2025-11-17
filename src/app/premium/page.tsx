'use client';

import { useState } from 'react';
import Navbar from '@/components/custom/navbar';
import { Crown, Check, Sparkles, Zap, Shield, Heart } from 'lucide-react';
import { KIRVANO_PLANS } from '@/lib/constants';

export default function PremiumPage() {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async (planType: 'free' | 'premium') => {
    if (planType === 'free') {
      alert('Você já tem acesso ao plano gratuito!');
      return;
    }

    setIsProcessing(true);

    // Simulação de integração com Kirvano
    // Em produção, você faria uma chamada para API do Kirvano
    setTimeout(() => {
      alert('Redirecionando para checkout Kirvano...\n\nEm produção, aqui seria integrado com a API do Kirvano para processar o pagamento via Pix, cartão ou assinatura automática.');
      setIsProcessing(false);
      
      // Exemplo de integração real:
      // window.location.href = `https://checkout.kirvano.com?plan=premium&amount=29.90`;
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-32 md:pb-8">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-amber-400 via-orange-400 to-pink-500 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Crown className="w-5 h-5 text-white" />
              <span className="text-sm font-bold text-white">Plano Premium</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Desbloqueie todo o potencial
              <span className="block mt-2">do Mamãe Tranquila</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Acesso ilimitado ao identificador de choro com IA, chat inteligente, vídeos exclusivos e muito mais
            </p>

            <div className="flex items-center justify-center space-x-2 text-white/90">
              <Shield className="w-5 h-5" />
              <span className="text-sm">Pagamento seguro via Kirvano • Cancele quando quiser</span>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </section>

        {/* Pricing Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-20 relative z-20">
          {/* Plan Toggle */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-white rounded-2xl p-2 shadow-xl">
              <button
                onClick={() => setSelectedPlan('monthly')}
                className={`px-8 py-3 rounded-xl font-bold transition-all ${
                  selectedPlan === 'monthly'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Mensal
              </button>
              <button
                onClick={() => setSelectedPlan('yearly')}
                className={`px-8 py-3 rounded-xl font-bold transition-all relative ${
                  selectedPlan === 'yearly'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Anual
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                  -20%
                </span>
              </button>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border-2 border-gray-200">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Plano Gratuito</h3>
                <div className="text-4xl font-bold text-gray-800 mb-2">
                  R$ 0
                  <span className="text-lg font-normal text-gray-500">/mês</span>
                </div>
                <p className="text-gray-600">Para começar sua jornada</p>
              </div>

              <ul className="space-y-4 mb-8">
                {KIRVANO_PLANS.free.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleCheckout('free')}
                className="w-full py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-all"
              >
                Plano Atual
              </button>
            </div>

            {/* Premium Plan */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 relative overflow-hidden transform hover:scale-105 transition-all">
              <div className="absolute top-4 right-4">
                <div className="bg-amber-400 text-amber-900 px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Mais Popular</span>
                </div>
              </div>

              <div className="text-center mb-6 relative z-10">
                <div className="inline-flex items-center space-x-2 mb-4">
                  <Crown className="w-8 h-8 text-amber-300" />
                  <h3 className="text-2xl font-bold text-white">Plano Premium</h3>
                </div>
                <div className="text-5xl font-bold text-white mb-2">
                  R$ {selectedPlan === 'monthly' ? '29,90' : '23,90'}
                  <span className="text-lg font-normal text-white/80">/mês</span>
                </div>
                {selectedPlan === 'yearly' && (
                  <p className="text-white/90 text-sm">R$ 286,80 cobrado anualmente</p>
                )}
                <p className="text-white/90 mt-2">Acesso completo e ilimitado</p>
              </div>

              <ul className="space-y-4 mb-8 relative z-10">
                {KIRVANO_PLANS.premium.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-amber-300 flex-shrink-0 mt-0.5" />
                    <span className="text-white font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleCheckout('premium')}
                disabled={isProcessing}
                className="w-full py-4 bg-white text-purple-600 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed relative z-10"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                    <span>Processando...</span>
                  </span>
                ) : (
                  <span className="flex items-center justify-center space-x-2">
                    <Zap className="w-5 h-5" />
                    <span>Assinar Premium</span>
                  </span>
                )}
              </button>

              <p className="text-center text-white/80 text-xs mt-4 relative z-10">
                Pagamento via Kirvano • Pix, Cartão ou Assinatura
              </p>

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
            </div>
          </div>
        </section>

        {/* Features Comparison */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
            Compare os planos
          </h2>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-purple-50 to-pink-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-gray-800 font-bold">Recursos</th>
                    <th className="px-6 py-4 text-center text-gray-800 font-bold">Gratuito</th>
                    <th className="px-6 py-4 text-center text-gray-800 font-bold">
                      <div className="flex items-center justify-center space-x-2">
                        <Crown className="w-5 h-5 text-amber-500" />
                        <span>Premium</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 text-gray-700">Identificador de Choro com IA</td>
                    <td className="px-6 py-4 text-center text-gray-400">—</td>
                    <td className="px-6 py-4 text-center">
                      <Check className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-gray-700">Chat com IA</td>
                    <td className="px-6 py-4 text-center text-gray-600">Básico</td>
                    <td className="px-6 py-4 text-center text-purple-600 font-semibold">Ilimitado</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-gray-700">Guia de Cuidados</td>
                    <td className="px-6 py-4 text-center text-gray-600">Básico</td>
                    <td className="px-6 py-4 text-center text-purple-600 font-semibold">Completo</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-gray-700">Vídeos Exclusivos</td>
                    <td className="px-6 py-4 text-center text-gray-400">—</td>
                    <td className="px-6 py-4 text-center">
                      <Check className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-gray-700">Relatórios de Rotina</td>
                    <td className="px-6 py-4 text-center text-gray-400">—</td>
                    <td className="px-6 py-4 text-center">
                      <Check className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-gray-700">Comunidade Exclusiva</td>
                    <td className="px-6 py-4 text-center text-gray-400">—</td>
                    <td className="px-6 py-4 text-center">
                      <Check className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-gray-700">Suporte Prioritário</td>
                    <td className="px-6 py-4 text-center text-gray-400">—</td>
                    <td className="px-6 py-4 text-center">
                      <Check className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
            O que dizem nossas assinantes Premium
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div>
                  <p className="font-bold text-gray-800">Ana Paula</p>
                  <div className="flex text-amber-400">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "O identificador de choro mudou minha vida! Agora sei exatamente o que meu bebê precisa."
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                  M
                </div>
                <div>
                  <p className="font-bold text-gray-800">Mariana Silva</p>
                  <div className="flex text-amber-400">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Os vídeos exclusivos são incríveis! Aprendi técnicas que nenhum livro me ensinou."
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                  J
                </div>
                <div>
                  <p className="font-bold text-gray-800">Juliana Costa</p>
                  <div className="flex text-amber-400">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Vale cada centavo! O suporte prioritário me ajudou em momentos críticos."
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
            Perguntas Frequentes
          </h2>

          <div className="space-y-4">
            <details className="bg-white rounded-2xl shadow-lg p-6 group">
              <summary className="font-bold text-gray-800 cursor-pointer flex items-center justify-between">
                Como funciona o pagamento?
                <span className="text-purple-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4">
                O pagamento é processado de forma segura pela Kirvano. Você pode pagar via Pix, cartão de crédito 
                ou configurar assinatura automática. Após a confirmação, o acesso Premium é liberado imediatamente.
              </p>
            </details>

            <details className="bg-white rounded-2xl shadow-lg p-6 group">
              <summary className="font-bold text-gray-800 cursor-pointer flex items-center justify-between">
                Posso cancelar a qualquer momento?
                <span className="text-purple-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4">
                Sim! Você pode cancelar sua assinatura a qualquer momento, sem multas ou taxas. 
                Seu acesso Premium continuará até o final do período pago.
              </p>
            </details>

            <details className="bg-white rounded-2xl shadow-lg p-6 group">
              <summary className="font-bold text-gray-800 cursor-pointer flex items-center justify-between">
                O que acontece se eu cancelar?
                <span className="text-purple-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4">
                Você voltará ao plano gratuito, mas manterá acesso aos recursos básicos. 
                Todos os seus dados e registros serão preservados.
              </p>
            </details>

            <details className="bg-white rounded-2xl shadow-lg p-6 group">
              <summary className="font-bold text-gray-800 cursor-pointer flex items-center justify-between">
                Há garantia de reembolso?
                <span className="text-purple-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4">
                Sim! Oferecemos garantia de 7 dias. Se não ficar satisfeita, devolvemos 100% do seu dinheiro.
              </p>
            </details>
          </div>
        </section>

        {/* Final CTA */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
            <Heart className="w-16 h-16 mx-auto mb-6 text-white" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pronta para ter mais tranquilidade?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Junte-se a milhares de mães que já confiam no Mamãe Tranquila Premium
            </p>
            <button
              onClick={() => handleCheckout('premium')}
              className="px-12 py-5 bg-white text-purple-600 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              Começar Agora
            </button>
            <p className="text-sm text-white/80 mt-4">
              Cancele quando quiser • Garantia de 7 dias
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
