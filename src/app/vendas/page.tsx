'use client';

import Link from 'next/link';
import { Check, Crown, Heart, Sparkles, Star, Baby, Shield, Clock, Zap, ArrowRight, Users, Award } from 'lucide-react';

export default function VendasPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">Mais de 10.000 mães já confiam</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Você não precisa passar
              <span className="block mt-2">por isso sozinha</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              O único app com <strong>Inteligência Artificial</strong> que identifica o choro do seu bebê 
              e te dá suporte emocional 24/7
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/premium"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-5 bg-white text-purple-600 rounded-2xl shadow-2xl hover:shadow-3xl transition-all hover:scale-105 font-bold text-lg"
              >
                <Crown className="w-6 h-6" />
                <span>Começar Agora</span>
              </Link>
              <Link
                href="#beneficios"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-5 bg-white/10 backdrop-blur-sm text-white rounded-2xl border-2 border-white/30 hover:bg-white/20 transition-all font-semibold text-lg"
              >
                <span>Ver Benefícios</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Social Proof */}
            <div className="flex items-center justify-center space-x-1 pt-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-300 text-yellow-300" />
              ))}
              <span className="ml-2 text-white/90 font-medium">4.9/5 • 2.847 avaliações</span>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
            Sabemos como é difícil...
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ser mãe de primeira viagem é uma montanha-russa de emoções. 
            E quando o bebê chora sem parar, a ansiedade toma conta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-red-50 rounded-3xl p-8 border-2 border-red-100">
            <div className="text-4xl mb-4">😰</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Ansiedade Constante</h3>
            <p className="text-gray-600">
              "Por que ele está chorando? Será que é algo grave? Estou fazendo algo errado?"
            </p>
          </div>

          <div className="bg-blue-50 rounded-3xl p-8 border-2 border-blue-100">
            <div className="text-4xl mb-4">😴</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Noites Sem Dormir</h3>
            <p className="text-gray-600">
              "Já tentei de tudo e nada funciona. Estou exausta e não sei mais o que fazer."
            </p>
          </div>

          <div className="bg-purple-50 rounded-3xl p-8 border-2 border-purple-100">
            <div className="text-4xl mb-4">🤔</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Dúvidas Infinitas</h3>
            <p className="text-gray-600">
              "Amamentação, cólicas, sono... São tantas informações que não sei por onde começar."
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-purple-100 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <span className="text-purple-600 font-semibold">A Solução</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              Apresentamos o Mamãe Tranquila
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              O primeiro app brasileiro com <strong>IA que identifica o choro do bebê</strong> 
              e te dá todo o suporte que você precisa
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Features List */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Identificador de Choro com IA</h3>
                  <p className="text-gray-600">
                    Grave o choro do bebê e nossa IA indica se é fome, sono, cólica ou desconforto em segundos
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Chat Empático 24/7</h3>
                  <p className="text-gray-600">
                    Assistente com IA sempre disponível para tirar dúvidas e te apoiar com linguagem acolhedora
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Guia Completo de Cuidados</h3>
                  <p className="text-gray-600">
                    Biblioteca com artigos, vídeos e dicas sobre amamentação, sono, cólicas e desenvolvimento
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Rotina Inteligente</h3>
                  <p className="text-gray-600">
                    Registre mamadas, trocas e sono. Receba lembretes e relatórios personalizados
                  </p>
                </div>
              </div>
            </div>

            {/* Mockup/Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                      <Baby className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">Análise de Choro</div>
                      <div className="text-sm text-gray-500">Resultado em 3 segundos</div>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
                    <div className="text-2xl mb-2">🍼</div>
                    <div className="font-bold text-purple-600 mb-1">Detectado: Fome</div>
                    <div className="text-sm text-gray-600">O bebê está com fome. Ofereça o peito ou mamadeira.</div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-gray-700">Dicas Personalizadas:</div>
                    <div className="flex items-start space-x-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Observe os sinais de pega correta</span>
                    </div>
                    <div className="flex items-start space-x-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Bebês mamam a cada 2-3 horas</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border-2 border-purple-200">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-gray-800">4.9/5</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 border-2 border-green-200">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-green-500" />
                  <span className="font-bold text-gray-800">10k+ mães</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
            Por que escolher o Mamãe Tranquila?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mais do que um app, é ter uma amiga especialista sempre ao seu lado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Respostas Instantâneas</h3>
            <p className="text-gray-600">
              Identifique o choro em 3 segundos e saiba exatamente o que fazer
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Suporte Emocional</h3>
            <p className="text-gray-600">
              Chat com linguagem empática que te acolhe nos momentos difíceis
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Informação Confiável</h3>
            <p className="text-gray-600">
              Conteúdo validado por especialistas em maternidade e pediatria
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Disponível 24/7</h3>
            <p className="text-gray-600">
              Acesso ilimitado a qualquer hora do dia ou da noite
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Comunidade Ativa</h3>
            <p className="text-gray-600">
              Conecte-se com outras mães e compartilhe experiências
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Tecnologia Exclusiva</h3>
            <p className="text-gray-600">
              Primeira IA brasileira especializada em identificar choro de bebê
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              O que as mães estão dizendo
            </h2>
            <p className="text-xl text-gray-600">
              Histórias reais de mães que transformaram sua maternidade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "O identificador de choro mudou minha vida! Agora sei exatamente o que meu bebê precisa 
                e me sinto muito mais confiante como mãe."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">AP</span>
                </div>
                <div>
                  <div className="font-bold text-gray-800">Ana Paula Silva</div>
                  <div className="text-sm text-gray-500">Mãe do Miguel, 2 meses</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "O chat com IA é incrível! Sempre que tenho dúvida às 3h da manhã, recebo respostas 
                empáticas e práticas. Me sinto acolhida."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">MS</span>
                </div>
                <div>
                  <div className="font-bold text-gray-800">Mariana Santos</div>
                  <div className="text-sm text-gray-500">Mãe da Sofia, 1 mês</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "A comunidade me fez sentir que não estou sozinha. Compartilhar experiências com outras 
                mães foi essencial para minha saúde mental."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">JC</span>
                </div>
                <div>
                  <div className="font-bold text-gray-800">Juliana Costa</div>
                  <div className="text-sm text-gray-500">Mãe do Lucas, 4 meses</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
            Escolha seu plano
          </h2>
          <p className="text-xl text-gray-600">
            Comece grátis e desbloqueie recursos premium quando quiser
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-gray-200">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Plano Gratuito</h3>
              <div className="text-4xl font-bold text-gray-800 mb-2">R$ 0</div>
              <p className="text-gray-600">Para começar sua jornada</p>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Acesso básico às dicas</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Chat simples com IA</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Guia de cuidados básico</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Registro de rotina limitado</span>
              </li>
            </ul>

            <Link
              href="/"
              className="block w-full text-center px-8 py-4 bg-gray-100 text-gray-800 rounded-2xl font-bold hover:bg-gray-200 transition-all"
            >
              Começar Grátis
            </Link>
          </div>

          {/* Premium Plan */}
          <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full">
              <span className="text-white text-sm font-bold">MAIS POPULAR</span>
            </div>

            <div className="relative z-10 text-white">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Crown className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">Plano Premium</h3>
                </div>
                <div className="text-5xl font-bold mb-2">R$ 29,90</div>
                <p className="text-white/90">por mês • cancele quando quiser</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start space-x-3">
                  <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Identificador de choro com IA ilimitado</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Chat inteligente 24/7 sem limites</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Vídeos exclusivos e tutoriais</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Relatórios personalizados semanais</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Acesso total ao guia completo</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Comunidade exclusiva premium</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Suporte prioritário</span>
                </li>
              </ul>

              <Link
                href="/premium"
                className="block w-full text-center px-8 py-4 bg-white text-purple-600 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Assinar Premium
              </Link>

              <p className="text-center text-white/80 text-sm mt-4">
                💳 Pagamento seguro via Kirvano • Pix, Cartão ou Boleto
              </p>
            </div>

            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-3 bg-green-50 px-6 py-4 rounded-2xl border-2 border-green-200">
            <Shield className="w-8 h-8 text-green-600" />
            <div className="text-left">
              <div className="font-bold text-gray-800">Garantia de 7 dias</div>
              <div className="text-sm text-gray-600">Não gostou? Devolvemos seu dinheiro</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-gray-600">
              Tudo que você precisa saber sobre o Mamãe Tranquila
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Como funciona o identificador de choro?
              </h3>
              <p className="text-gray-600">
                Nossa IA foi treinada com milhares de áudios de bebês chorando. Você grava o choro 
                por alguns segundos e o sistema analisa padrões sonoros para identificar a causa mais 
                provável: fome, sono, cólica, desconforto, fralda suja ou necessidade de aconchego.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                O app substitui o pediatra?
              </h3>
              <p className="text-gray-600">
                Não! O Mamãe Tranquila é uma ferramenta de apoio e orientação, mas nunca substitui 
                a consulta com um profissional de saúde. Em caso de dúvidas médicas, sempre consulte 
                seu pediatra.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Posso cancelar a assinatura a qualquer momento?
              </h3>
              <p className="text-gray-600">
                Sim! Você pode cancelar sua assinatura premium a qualquer momento, sem multas ou 
                taxas adicionais. Seu acesso continuará até o fim do período já pago.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Como funciona a garantia de 7 dias?
              </h3>
              <p className="text-gray-600">
                Se você não ficar satisfeita com o plano premium nos primeiros 7 dias, basta entrar 
                em contato conosco e devolveremos 100% do seu dinheiro, sem perguntas.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                O app funciona offline?
              </h3>
              <p className="text-gray-600">
                O identificador de choro e o chat com IA precisam de conexão com internet. Porém, 
                você pode salvar artigos favoritos para ler offline quando quiser.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Pronta para uma maternidade mais tranquila?
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              Junte-se a mais de 10.000 mães que já transformaram sua experiência com o bebê
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/premium"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-10 py-5 bg-white text-purple-600 rounded-2xl shadow-2xl hover:shadow-3xl transition-all hover:scale-105 font-bold text-lg"
              >
                <Crown className="w-6 h-6" />
                <span>Começar Agora</span>
              </Link>
              <Link
                href="/"
                className="w-full sm:w-auto px-10 py-5 bg-white/10 backdrop-blur-sm text-white rounded-2xl border-2 border-white/30 hover:bg-white/20 transition-all font-semibold text-lg"
              >
                Explorar Grátis
              </Link>
            </div>
            <p className="mt-6 text-white/80">
              ✨ Sem compromisso • Cancele quando quiser • Garantia de 7 dias
            </p>
          </div>

          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">M</span>
              </div>
              <span className="text-2xl font-bold">Mamãe Tranquila</span>
            </div>
            <p className="text-gray-400 mb-6">
              Guia Inteligente para Mães de Primeira Viagem
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">Início</Link>
              <Link href="/premium" className="hover:text-white transition-colors">Premium</Link>
              <Link href="/chat" className="hover:text-white transition-colors">Suporte</Link>
            </div>
            <p className="text-gray-500 text-sm mt-8">
              © 2024 Mamãe Tranquila. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
