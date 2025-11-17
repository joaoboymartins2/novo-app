'use client';

import Link from 'next/link';
import { Mic, BookOpen, MessageCircle, AlertCircle, Calendar, Users, Crown, Heart, Baby, Sparkles } from 'lucide-react';
import Navbar from '@/components/custom/navbar';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-32 md:pb-8">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-purple-100 via-pink-50 to-white py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                <Sparkles className="w-4 h-4 text-purple-500" />
                <span className="text-sm font-medium text-purple-600">Powered by IA</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
                Mamãe Tranquila
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mt-2">
                  Você não está sozinha
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                Seu guia inteligente com dicas práticas, suporte emocional e IA para identificar o choro do bebê. 
                Tudo que você precisa em um só lugar.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  href="/identificador"
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 font-semibold"
                >
                  <Mic className="w-5 h-5" />
                  <span>Identificar Choro</span>
                </Link>
                <Link
                  href="/chat"
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-white text-purple-600 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105 font-semibold border-2 border-purple-200"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Conversar com IA</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-purple-200 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-50" />
        </section>

        {/* Features Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Tudo que você precisa
            </h2>
            <p className="text-gray-600 text-lg">
              Ferramentas práticas para o dia a dia com seu bebê
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Identificador de Choro */}
            <Link
              href="/identificador"
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-transparent hover:border-purple-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Mic className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Identificador de Choro</h3>
              <p className="text-gray-600">
                IA analisa o choro do bebê e indica possíveis causas: fome, sono, cólica e mais.
              </p>
              <div className="mt-4 inline-flex items-center text-purple-600 font-semibold group-hover:translate-x-2 transition-transform">
                <span>Experimentar</span>
                <Crown className="w-4 h-4 ml-2" />
              </div>
            </Link>

            {/* Guia de Cuidados */}
            <Link
              href="/guia"
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-transparent hover:border-purple-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Guia de Cuidados</h3>
              <p className="text-gray-600">
                Biblioteca completa sobre amamentação, sono, higiene e desenvolvimento do bebê.
              </p>
              <div className="mt-4 inline-flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                <span>Explorar</span>
              </div>
            </Link>

            {/* Chat com IA */}
            <Link
              href="/chat"
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-transparent hover:border-purple-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Chat com IA</h3>
              <p className="text-gray-600">
                Assistente empático disponível 24/7 para tirar suas dúvidas e te apoiar.
              </p>
              <div className="mt-4 inline-flex items-center text-green-600 font-semibold group-hover:translate-x-2 transition-transform">
                <span>Conversar</span>
              </div>
            </Link>

            {/* Socorro Rápido */}
            <Link
              href="/socorro"
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-transparent hover:border-purple-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-red-400 to-orange-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <AlertCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Socorro!</h3>
              <p className="text-gray-600">
                Dicas emergenciais rápidas para momentos de dúvida e ansiedade.
              </p>
              <div className="mt-4 inline-flex items-center text-red-600 font-semibold group-hover:translate-x-2 transition-transform">
                <span>Ajuda Rápida</span>
              </div>
            </Link>

            {/* Rotina do Bebê */}
            <Link
              href="/rotina"
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-transparent hover:border-purple-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Rotina Inteligente</h3>
              <p className="text-gray-600">
                Registre mamadas, trocas e sono. Receba lembretes e relatórios personalizados.
              </p>
              <div className="mt-4 inline-flex items-center text-indigo-600 font-semibold group-hover:translate-x-2 transition-transform">
                <span>Organizar</span>
              </div>
            </Link>

            {/* Comunidade */}
            <Link
              href="/comunidade"
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-transparent hover:border-purple-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-rose-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Comunidade</h3>
              <p className="text-gray-600">
                Conecte-se com outras mães, compartilhe experiências e receba apoio.
              </p>
              <div className="mt-4 inline-flex items-center text-pink-600 font-semibold group-hover:translate-x-2 transition-transform">
                <span>Participar</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Premium CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-gradient-to-br from-amber-400 via-orange-400 to-pink-500 rounded-3xl p-8 md:p-12 shadow-2xl text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-4">
                <Crown className="w-8 h-8" />
                <span className="text-2xl font-bold">Premium</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Desbloqueie todo o potencial
              </h2>
              <p className="text-lg mb-6 text-white/90 max-w-2xl">
                Acesso ilimitado ao identificador de choro com IA, chat inteligente, vídeos exclusivos e muito mais.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/premium"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-orange-600 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 font-bold"
                >
                  <span>Ver Planos</span>
                  <Crown className="w-5 h-5" />
                </Link>
                <div className="flex items-center space-x-2 text-white/90">
                  <Heart className="w-5 h-5" />
                  <span className="text-sm">A partir de R$ 29,90/mês</span>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Mães que confiam
            </h2>
            <p className="text-gray-600 text-lg">
              Depoimentos de quem já usa o Mamãe Tranquila
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-2 mb-4">
                <Baby className="w-5 h-5 text-purple-500" />
                <span className="font-semibold text-gray-800">Ana Paula</span>
              </div>
              <p className="text-gray-600 italic">
                "O identificador de choro me salvou nas primeiras semanas! Agora entendo melhor o que meu bebê precisa."
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-2 mb-4">
                <Baby className="w-5 h-5 text-purple-500" />
                <span className="font-semibold text-gray-800">Mariana Silva</span>
              </div>
              <p className="text-gray-600 italic">
                "O chat com IA é incrível! Sempre que tenho dúvida, recebo respostas empáticas e práticas."
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-2 mb-4">
                <Baby className="w-5 h-5 text-purple-500" />
                <span className="font-semibold text-gray-800">Juliana Costa</span>
              </div>
              <p className="text-gray-600 italic">
                "A comunidade me fez sentir acolhida. Não estou mais sozinha nessa jornada!"
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
