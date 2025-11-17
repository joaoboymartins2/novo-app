'use client';

import { useState } from 'react';
import Navbar from '@/components/custom/navbar';
import { BookOpen, Search, Play, Lock } from 'lucide-react';
import { GUIDE_ARTICLES } from '@/lib/constants';
import type { GuideCategory, AgeRange } from '@/lib/types';

const categories = [
  { id: 'todos', label: 'Todos', icon: '📚' },
  { id: 'amamentacao', label: 'Amamentação', icon: '🍼' },
  { id: 'sono', label: 'Sono', icon: '😴' },
  { id: 'higiene', label: 'Higiene', icon: '🛁' },
  { id: 'colicas', label: 'Cólicas', icon: '😢' },
  { id: 'desenvolvimento', label: 'Desenvolvimento', icon: '👶' },
];

const ageRanges = [
  { id: 'todos', label: 'Todas as idades' },
  { id: '0-3meses', label: '0-3 meses' },
  { id: '3-6meses', label: '3-6 meses' },
  { id: '6-12meses', label: '6-12 meses' },
  { id: '12+meses', label: '12+ meses' },
];

export default function GuiaPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [selectedAge, setSelectedAge] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

  const filteredArticles = GUIDE_ARTICLES.filter(article => {
    const matchesCategory = selectedCategory === 'todos' || article.category === selectedCategory;
    const matchesAge = selectedAge === 'todos' || article.ageRange === selectedAge;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesAge && matchesSearch;
  });

  const article = selectedArticle ? GUIDE_ARTICLES.find(a => a.id === selectedArticle) : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-32 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Guia de Cuidados</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Biblioteca de Conhecimento
            </h1>
            <p className="text-lg text-gray-600">
              Tudo sobre amamentação, sono, higiene e desenvolvimento do bebê
            </p>
          </div>

          {!selectedArticle ? (
            <>
              {/* Search Bar */}
              <div className="mb-6">
                <div className="relative max-w-2xl mx-auto">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar artigos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-lg border-2 border-transparent focus:border-blue-300 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6 overflow-x-auto">
                <div className="flex space-x-3 pb-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`flex-shrink-0 px-6 py-3 rounded-xl font-semibold transition-all ${
                        selectedCategory === cat.id
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                          : 'bg-white text-gray-700 hover:bg-blue-50'
                      }`}
                    >
                      <span className="mr-2">{cat.icon}</span>
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Age Range Filter */}
              <div className="mb-8">
                <div className="flex flex-wrap gap-2 justify-center">
                  {ageRanges.map((age) => (
                    <button
                      key={age.id}
                      onClick={() => setSelectedAge(age.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedAge === age.id
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-white text-gray-600 hover:bg-blue-50'
                      }`}
                    >
                      {age.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <div
                    key={article.id}
                    onClick={() => setSelectedArticle(article.id)}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer group hover:scale-105"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-xs font-semibold px-3 py-1 bg-blue-100 text-blue-600 rounded-full">
                            {article.ageRange}
                          </span>
                          {article.isPremium && (
                            <span className="flex items-center space-x-1 text-xs font-semibold px-3 py-1 bg-amber-100 text-amber-600 rounded-full">
                              <Lock className="w-3 h-3" />
                              <span>Premium</span>
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                          {article.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                      {article.content}
                    </p>
                    {article.videoUrl && (
                      <div className="flex items-center space-x-2 text-blue-600 text-sm font-semibold">
                        <Play className="w-4 h-4" />
                        <span>Inclui vídeo</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {filteredArticles.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">
                    Nenhum artigo encontrado com os filtros selecionados
                  </p>
                </div>
              )}
            </>
          ) : (
            /* Article Detail View */
            <div className="max-w-4xl mx-auto">
              <button
                onClick={() => setSelectedArticle(null)}
                className="mb-6 flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold"
              >
                <span>←</span>
                <span>Voltar</span>
              </button>

              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-xs font-semibold px-3 py-1 bg-blue-100 text-blue-600 rounded-full">
                    {article?.ageRange}
                  </span>
                  {article?.isPremium && (
                    <span className="flex items-center space-x-1 text-xs font-semibold px-3 py-1 bg-amber-100 text-amber-600 rounded-full">
                      <Lock className="w-3 h-3" />
                      <span>Premium</span>
                    </span>
                  )}
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  {article?.title}
                </h1>

                {article?.videoUrl && (
                  <div className="mb-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 text-center">
                    <Play className="w-16 h-16 mx-auto mb-4 text-blue-600" />
                    <p className="text-gray-700 font-semibold">Vídeo exclusivo disponível</p>
                    {article.isPremium && (
                      <button className="mt-4 px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-400 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all">
                        Assinar Premium para assistir
                      </button>
                    )}
                  </div>
                )}

                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {article?.content}
                  </p>
                </div>

                {article?.isPremium && (
                  <div className="mt-8 p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      Conteúdo Premium Completo
                    </h3>
                    <p className="text-gray-700 mb-4">
                      Este é apenas um preview. Assine o Premium para acessar o conteúdo completo com vídeos exclusivos e dicas avançadas.
                    </p>
                    <button
                      onClick={() => window.location.href = '/premium'}
                      className="px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-400 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                    >
                      Ver Planos Premium
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
